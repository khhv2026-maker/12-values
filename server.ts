import express from 'express';
import http from 'node:http';
import { randomUUID } from 'node:crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  MAY_FAST_MODEL,
  MAY_MODEL,
  MentorMode,
  HistoryMessageInput,
  classifyMentorTurn,
  buildGeminiContents,
  buildMaySystemInstruction
} from './server/mayBrain';
import { DebateStore, DebateStoreError } from './server/debateStore';
import { DebateRealtimeHub } from './server/debateRealtime';
import type { DebateScenario, DebateScenarioCategory } from './server/debateScenarios';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '1mb' }));

const debateStore = new DebateStore();
const debateRealtime = new DebateRealtimeHub(debateStore);

// Dynamic server-side GoogleGenAI factory (protects GEMINI_API_KEY on server)
function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

interface ParsedApiError {
  status: number;
  code: string;
  message: string;
  retryable: boolean;
}

function classifyApiError(error: any): ParsedApiError {
  const rawMsg = String(error?.message || error || '');
  const status = Number(error?.status || error?.statusCode || 0);

  if (error?.name === 'AbortError' || rawMsg.includes('aborted') || rawMsg.includes('timeout')) {
    return {
      status: 504,
      code: 'TIMEOUT',
      message: 'Mây đang mất nhiều thời gian hơn bình thường để phản hồi. Bạn vui lòng bấm thử lại nhé.',
      retryable: true
    };
  }

  if (status === 400 || rawMsg.includes('API_KEY_INVALID') || rawMsg.includes('API key not valid')) {
    return {
      status: 400,
      code: 'API_KEY_INVALID',
      message: 'GEMINI_API_KEY chưa hợp lệ. Vui lòng kiểm tra khóa API trong mục Settings > Secrets.',
      retryable: false
    };
  }

  if (status === 403 || rawMsg.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      code: 'PERMISSION_DENIED',
      message: 'Không có quyền truy cập dịch vụ AI với API key hiện tại. Vui lòng kiểm tra trong Settings > Secrets.',
      retryable: false
    };
  }

  if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED') || rawMsg.includes('429')) {
    return {
      status: 429,
      code: 'RESOURCE_EXHAUSTED',
      message: 'Hệ thống AI đang có nhiều lượt truy cập cùng lúc. Bạn chờ vài giây rồi thử lại nhé.',
      retryable: true
    };
  }

  if (status === 404 || rawMsg.includes('NOT_FOUND')) {
    return {
      status: 404,
      code: 'MODEL_NOT_FOUND',
      message: 'Không tìm thấy mô hình AI được yêu cầu. Vui lòng kiểm tra cấu hình mô hình.',
      retryable: false
    };
  }

  return {
    status: 502,
    code: 'UPSTREAM_ERROR',
    message: 'Kết nối tới hệ thống AI đang tạm gián đoạn. Bạn có thể bấm thử lại ngay.',
    retryable: true
  };
}

const MAY_TIMEOUT_MS = 90_000;

async function withTimeoutAndRetry<T>(
  operation: (signal: AbortSignal) => Promise<T>,
  timeoutMs = MAY_TIMEOUT_MS,
  maxRetries = 1
): Promise<T> {
  const deadline = Date.now() + timeoutMs;
  let lastError: any;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const remainingMs = deadline - Date.now();
    if (remainingMs <= 1000) {
      throw lastError || new Error('timeout');
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), remainingMs);
    try {
      const result = await operation(controller.signal);
      clearTimeout(timer);
      return result;
    } catch (err: any) {
      clearTimeout(timer);
      lastError = err;
      const parsed = classifyApiError(err);
      if (!parsed.retryable || attempt === maxRetries || deadline - Date.now() < 8000) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 350 * (attempt + 1)));
    }
  }
  throw lastError;
}

// 1A. Streaming AI Chat & Listening endpoint (SSE)
app.post('/api/ai/chat/stream', async (req, res) => {
  const {
    prompt,
    context,
    history = [],
    mode = 'mentor',
    userName
  }: {
    prompt?: string;
    context?: string;
    history?: HistoryMessageInput[];
    mode?: MentorMode;
    userName?: string;
  } = req.body || {};

  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'Nội dung tin nhắn không được để trống.' });
  }

  const ai = getAiClient();
  if (!ai) {
    return res.status(503).json({
      code: 'MISSING_API_KEY',
      message: 'Hệ thống chưa được cấu hình GEMINI_API_KEY trong phần Settings > Secrets.',
      retryable: false
    });
  }

  const resolvedMode: MentorMode = mode === 'listening' ? 'listening' : 'mentor';
  const classification = classifyMentorTurn(prompt, history, resolvedMode);
  const systemInstruction = buildMaySystemInstruction(
    resolvedMode,
    classification,
    userName,
    prompt,
    history
  );
  const contents = buildGeminiContents(history, prompt, context);

  // Set SSE headers
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders?.();

  const sendEvent = (payload: Record<string, unknown>) => {
    if (!res.writableEnded) {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    }
  };

  const controller = new AbortController();
  const deadline = Date.now() + MAY_TIMEOUT_MS;
  let timedOut = false;
  let clientClosed = false;
  let emittedFirstChunk = false;

  const timeoutTimer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, MAY_TIMEOUT_MS);

  // Use res.on('close') rather than req.on('close') because req emits 'close' once body is read
  res.on('close', () => {
    clearTimeout(timeoutTimer);
    if (!res.writableEnded) {
      clientClosed = true;
      controller.abort();
    }
  });

  try {
    sendEvent({
      type: 'meta',
      model: classification.model,
      intent: classification.intent,
      mode: resolvedMode,
      timeoutMs: MAY_TIMEOUT_MS
    });

    const runStream = async (modelName: string, level: ThinkingLevel) => {
      const stream = await ai.models.generateContentStream({
        model: modelName,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: level },
          abortSignal: controller.signal
        }
      });

      for await (const chunk of stream) {
        if (controller.signal.aborted) break;
        const text = chunk.text;
        if (text) {
          emittedFirstChunk = true;
          sendEvent({ type: 'chunk', text });
        }
      }
    };

    try {
      await runStream(classification.model, classification.thinkingLevel);
    } catch (firstErr: any) {
      const parsed = classifyApiError(firstErr);
      const remainingMs = deadline - Date.now();
      if (
        !emittedFirstChunk &&
        !timedOut &&
        !clientClosed &&
        parsed.retryable &&
        remainingMs > 15_000
      ) {
        await new Promise((r) => setTimeout(r, 300));
        await runStream(MAY_FAST_MODEL, ThinkingLevel.LOW);
      } else {
        throw firstErr;
      }
    }

    clearTimeout(timeoutTimer);
    if (timedOut && emittedFirstChunk && !res.writableEnded) {
      sendEvent({
        type: 'timeout_partial',
        message:
          'Mây đã chạm giới hạn 90 giây nên tạm dừng tại đây để bạn không phải chờ lâu. Bạn có thể hỏi tiếp nếu muốn đào sâu thêm nhé.'
      });
    }
    sendEvent({ type: 'done' });
    res.end();
  } catch (error: any) {
    clearTimeout(timeoutTimer);
    if (res.writableEnded || res.destroyed || clientClosed) return;

    if (timedOut && emittedFirstChunk) {
      sendEvent({
        type: 'timeout_partial',
        message:
          'Mây đã chạm giới hạn 90 giây nên tạm dừng tại đây để bạn không phải chờ lâu. Bạn có thể hỏi tiếp nếu muốn đào sâu thêm nhé.'
      });
      sendEvent({ type: 'done' });
      res.end();
      return;
    }

    if (timedOut) {
      sendEvent({
        type: 'error',
        code: 'TIMEOUT',
        status: 504,
        message:
          'Mây chưa xử lý xong trong giới hạn 90 giây. Bạn hãy thử thu gọn hoặc nêu cụ thể hơn câu hỏi để Mây phản hồi ngay nhé.',
        retryable: true
      });
      res.end();
      return;
    }

    const parsed = classifyApiError(error);
    console.error('Error in /api/ai/chat/stream:', parsed.code, error?.status || '', error?.message);
    sendEvent({
      type: 'error',
      code: parsed.code,
      status: parsed.status,
      message: parsed.message,
      retryable: parsed.retryable
    });
    res.end();
  }
});

// 1B. Non-streaming AI Chat with Mây (supports full multi-turn history)
app.post('/api/ai/chat', async (req, res) => {
  try {
    const {
      prompt,
      context,
      history = [],
      mode = 'mentor',
      userName
    }: {
      prompt?: string;
      context?: string;
      history?: HistoryMessageInput[];
      mode?: MentorMode;
      userName?: string;
    } = req.body || {};

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return res.status(400).json({ error: 'Nội dung tin nhắn không được để trống.' });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        code: 'MISSING_API_KEY',
        message: 'Hệ thống chưa được cấu hình GEMINI_API_KEY trong phần Settings > Secrets.',
        retryable: false
      });
    }

    const resolvedMode: MentorMode = mode === 'listening' ? 'listening' : 'mentor';
    const classification = classifyMentorTurn(prompt, history, resolvedMode);
    const systemInstruction = buildMaySystemInstruction(
      resolvedMode,
      classification,
      userName,
      prompt,
      history
    );
    const contents = buildGeminiContents(history, prompt, context);

    const response = await withTimeoutAndRetry(
      (signal) =>
        ai.models.generateContent({
          model: classification.model,
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: classification.thinkingLevel },
            abortSignal: signal
          }
        }),
      MAY_TIMEOUT_MS,
      1
    );

    res.json({
      text: response.text || '',
      model: classification.model,
      intent: classification.intent
    });
  } catch (error: any) {
    const parsed = classifyApiError(error);
    console.error('Error in /api/ai/chat:', parsed.code, error?.message);
    res.status(parsed.status).json(parsed);
  }
});

// 2. AI Situation Analysis (6-step non-judgmental philosophy with strict JSON schema)
app.post('/api/ai/analyze-situation', async (req, res) => {
  try {
    const { situationTitle, situationStory, userChoice, reasoning } = req.body || {};
    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        code: 'MISSING_API_KEY',
        message: 'Hệ thống chưa được cấu hình GEMINI_API_KEY trong phần Settings > Secrets.',
        retryable: false
      });
    }

    const prompt = `Bạn là Mây, AI Mentor đồng hành của VERATIS.
Tình huống: ${situationTitle} - ${situationStory}
Lựa chọn của người học: "${userChoice}"
Lý do người học chọn cách này: "${reasoning}"

Hãy phân tích theo đúng quy trình phản tư nhân văn, sâu sắc, bám sát chi tiết tình huống (không sáo rỗng):
1. Ghi nhận thấu cảm: Phản ánh lại cách họ đang nhìn nhận vấn đề một cách tôn trọng.
2. Xác định 2-3 giá trị sống có thể liên quan và giải thích mối liên hệ cụ thể trong tình huống.
3. Hệ quả tiềm năng nếu lựa chọn này được thực hiện.
4. Điểm tích cực trong lựa chọn của họ.
5. Điều cần cân nhắc hoặc lưu ý thêm.
6. Góc nhìn của người còn lại trong tình huống.
7. Một vài cách tiếp cận khác mang tính tham khảo.
8. Một câu hỏi phản tư sâu sắc để kết thúc.

TUYỆT ĐỐI KHÔNG chấm điểm, KHÔNG gọi đây là đáp án đúng/sai, KHÔNG áp đặt một lựa chọn duy nhất.`;

    const response = await withTimeoutAndRetry(
      (signal) =>
        ai.models.generateContent({
          model: MAY_MODEL,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                acknowledgement: { type: Type.STRING },
                relatedValues: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      valueName: { type: Type.STRING },
                      connection: { type: Type.STRING }
                    },
                    required: ['valueName', 'connection']
                  }
                },
                potentialImpacts: { type: Type.ARRAY, items: { type: Type.STRING } },
                positiveAspects: { type: Type.ARRAY, items: { type: Type.STRING } },
                thingsToConsider: { type: Type.ARRAY, items: { type: Type.STRING } },
                otherPerspectives: { type: Type.STRING },
                alternativeApproaches: { type: Type.ARRAY, items: { type: Type.STRING } },
                reflectionQuestion: { type: Type.STRING }
              },
              required: [
                'acknowledgement',
                'relatedValues',
                'potentialImpacts',
                'positiveAspects',
                'thingsToConsider',
                'otherPerspectives',
                'alternativeApproaches',
                'reflectionQuestion'
              ]
            },
            abortSignal: signal
          }
        }),
      32000
    );

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json({ analysis: parsed, model: MAY_MODEL });
  } catch (error: any) {
    const parsed = classifyApiError(error);
    console.error('Error in /api/ai/analyze-situation:', parsed.code, error?.message);
    res.status(parsed.status).json(parsed);
  }
});

interface DebateTranscriptEntry {
  round: number;
  team: 'team1' | 'team2';
  speaker: string;
  text: string;
}

function clampScore(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.max(0, Math.min(100, Math.round(num)));
}

async function runDebateJudgement(
  ai: GoogleGenAI,
  params: {
    situationTitle: string;
    situationStory: string;
    team1Stance?: string;
    team2Stance?: string;
    team1Arguments: string[];
    team2Arguments: string[];
    transcript?: DebateTranscriptEntry[];
  }
) {
  const {
    situationTitle,
    situationStory,
    team1Stance = 'Bảo vệ tính Trung thực & Trách nhiệm nguyên tắc',
    team2Stance = 'Ưu tiên sự Thấu cảm & Cứu trợ bạn bè',
    team1Arguments,
    team2Arguments,
    transcript
  } = params;

  const formattedTranscript =
    transcript && transcript.length > 0
      ? transcript
          .map(
            (entry, idx) =>
              `${idx + 1}. [Hiệp ${entry.round}] ${
                entry.team === 'team1' ? 'Đội 1' : 'Đội 2'
              } (${entry.speaker}): ${entry.text}`
          )
          .join('\n')
      : [
          ...team1Arguments.map((t, i) => `Đội 1 (Lượt ${i + 1}): ${t}`),
          ...team2Arguments.map((t, i) => `Đội 2 (Lượt ${i + 1}): ${t}`)
        ].join('\n');

  const systemInstruction = `Bạn là Trọng tài AI học thuật của sân chơi giáo dục tranh biện "12 GIÁ TRỊ - 1 TÌNH HUỐNG".
Nhiệm vụ của bạn là phân tích công tâm, sắc sảo và mang tính giáo dục đối với phần tranh biện thực tế của Đội 1 và Đội 2.

NGUYÊN TẮC BẮT BUỘC:
1. KHÔNG nhận xét chung chung sáo rỗng (cấm các câu như "cả hai đội đều có tư duy phản biện tốt", "mỗi đội đều có góc nhìn hay", "hai đội đã thể hiện xuất sắc").
2. BÁM SÁT NGUYÊN VĂN nội dung từng đội đã phát biểu. Phải nhắc cụ thể ý tưởng, dẫn chứng hoặc điểm phản biện thực tế mà đội đó đưa ra.
3. TUYỆT ĐỐI KHÔNG tự bịa dẫn chứng, không suy diễn hay gán cho đội những ý kiến mà họ chưa từng nói. Nếu một đội chưa có phát ngôn công khai nào hoặc chỉ nói 1 câu rất sơ sài, phải nêu đúng thực tế đó và chấm điểm tương xứng (điểm thấp nếu không có lập luận).
4. KHÔNG thiên vị quan điểm đạo đức nào mà AI đồng tình hơn; đánh giá dựa trên chất lượng lập luận, bằng chứng, phản biện và cách vận dụng giá trị sống.
5. Phân tích sâu nhưng SÚC TÍCH: mỗi đội tổng cộng khoảng 3–5 câu ngắn gọn, chia đều vào 3 mục (Điểm mạnh, Điểm cần cải thiện, Gợi ý). Không chép lại dài dòng toàn bộ lời thoại của thí sinh.
6. Ngôn ngữ tự nhiên, khách quan, tôn trọng, mang tính xây dựng, không công kích cá nhân.
7. Về Kết luận và Chấm điểm (thang 0–100):
   - Đánh giá theo 4 tiêu chí: (a) Chất lượng và logic của luận điểm; (b) Khả năng phản biện trực tiếp ý đối phương; (c) Mức độ vận dụng giá trị sống vào tình huống; (d) Khả năng thuyết phục và xử lý tình huống.
   - Nếu hai đội ngang tài ngang sức hoặc chất lượng tương đương, phải thừa nhận thẳng thắn là ngang nhau và cho điểm bằng nhau hoặc sát nhau — KHÔNG cố tạo chênh lệch giả tạo.
   - Mọi điểm số phải có lý do cụ thể gắn với lập luận thực tế và 4 tiêu chí trên.`;

  const prompt = `TÌNH HUỐNG TRANH BIỆN: "${situationTitle}"
Mô tả tình huống: ${situationStory}

LẬP TRƯỜNG MỖI ĐỘI:
- Đội 1: ${team1Stance} (Số phát ngôn công khai: ${team1Arguments.length})
- Đội 2: ${team2Arguments.length > 0 ? team2Stance : team2Stance} (Số phát ngôn công khai: ${team2Arguments.length})

DIỄN BIẾN KÊNH TRANH LUẬN CHUNG (THEO THỨ TỰ THỜI GIAN):
${formattedTranscript || '(Chưa có phát ngôn công khai nào từ cả hai đội)'}

Hãy phân tích và trả về JSON theo đúng cấu trúc yêu cầu:
- team1Evaluation:
  - strengths: (1–2 câu) Chỉ rõ luận điểm thuyết phục nhất, cách vận dụng giá trị sống, dẫn chứng hoặc điểm phản biện cụ thể mà Đội 1 đã thể hiện.
  - weaknesses: (1–2 câu) Chỉ rõ điểm còn thiếu căn cứ, vấn đề bỏ ngỏ chưa trả lời đối phương hoặc ý phản biện chưa sắc.
  - suggestion: (1 câu) Gợi ý một hướng lập luận cụ thể để Đội 1 nâng cao chất lượng tranh biện.
- team2Evaluation:
  - strengths: (1–2 câu) Phân tích điểm mạnh thực tế trong lập luận, góc nhìn, tính thực tiễn hoặc cách phản biện của Đội 2.
  - weaknesses: (1–2 câu) Chỉ ra chỗ còn mâu thuẫn, thiếu dẫn chứng hoặc luận điểm của Đội 1 mà Đội 2 chưa xử lý được.
  - suggestion: (1 câu) Đề xuất một hướng phản biện hoặc bổ sung luận điểm cụ thể cho Đội 2.
- refereeConclusion: (2–3 câu) Xác định đội nào thuyết phục hơn ở lượt này và giải thích rõ dựa trên nội dung thực tế hai bên đã trình bày; nếu ngang nhau phải nêu rõ là tương đương.
- gameScore:
  - team1: số nguyên 0–100.
  - team2: số nguyên 0–100.
  - explanation: (2–3 câu) Lý do chấm điểm cụ thể cho cả hai đội gắn với 4 tiêu chí (logic luận điểm, phản biện trực tiếp, vận dụng giá trị sống, xử lý tình huống).
- perspectiveSynthesis: Tóm tắt 1–2 câu giá trị cốt lõi rút ra từ cuộc đối thoại giữa hai góc nhìn.`;

  const response = await withTimeoutAndRetry(
    (signal) =>
      ai.models.generateContent({
        model: MAY_MODEL,
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              team1Evaluation: {
                type: Type.OBJECT,
                properties: {
                  strengths: { type: Type.STRING },
                  weaknesses: { type: Type.STRING },
                  suggestion: { type: Type.STRING }
                },
                required: ['strengths', 'weaknesses', 'suggestion']
              },
              team2Evaluation: {
                type: Type.OBJECT,
                properties: {
                  strengths: { type: Type.STRING },
                  weaknesses: { type: Type.STRING },
                  suggestion: { type: Type.STRING }
                },
                required: ['strengths', 'weaknesses', 'suggestion']
              },
              refereeConclusion: { type: Type.STRING },
              perspectiveSynthesis: { type: Type.STRING },
              gameScore: {
                type: Type.OBJECT,
                properties: {
                  team1: { type: Type.INTEGER },
                  team2: { type: Type.INTEGER },
                  explanation: { type: Type.STRING }
                },
                required: ['team1', 'team2', 'explanation']
              }
            },
            required: [
              'team1Evaluation',
              'team2Evaluation',
              'refereeConclusion',
              'perspectiveSynthesis',
              'gameScore'
            ]
          },
          abortSignal: signal
        }
      }),
    32000
  );

  const raw = JSON.parse((response.text ?? '{}').trim());
  const team1Score = clampScore(raw?.gameScore?.team1);
  const team2Score = clampScore(raw?.gameScore?.team2);

  return {
    team1Evaluation: {
      strengths: String(raw?.team1Evaluation?.strengths || '').trim(),
      weaknesses: String(raw?.team1Evaluation?.weaknesses || '').trim(),
      suggestion: String(raw?.team1Evaluation?.suggestion || '').trim()
    },
    team2Evaluation: {
      strengths: String(raw?.team2Evaluation?.strengths || '').trim(),
      weaknesses: String(raw?.team2Evaluation?.weaknesses || '').trim(),
      suggestion: String(raw?.team2Evaluation?.suggestion || '').trim()
    },
    refereeConclusion: String(raw?.refereeConclusion || raw?.perspectiveSynthesis || '').trim(),
    perspectiveSynthesis: String(raw?.perspectiveSynthesis || raw?.refereeConclusion || '').trim(),
    gameScore: {
      team1: team1Score,
      team2: team2Score,
      explanation: String(raw?.gameScore?.explanation || '').trim()
    }
  };
}

// 3. AI Debate Referee
app.post('/api/ai/judge-debate', async (req, res) => {
  try {
    const {
      situationTitle,
      situationStory,
      team1Stance,
      team2Stance,
      team1Arguments,
      team2Arguments,
      transcript
    } = req.body || {};
    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        code: 'MISSING_API_KEY',
        message: 'Hệ thống chưa được cấu hình GEMINI_API_KEY trong phần Settings > Secrets.',
        retryable: false
      });
    }

    const parsed = await runDebateJudgement(ai, {
      situationTitle: String(situationTitle || ''),
      situationStory: String(situationStory || ''),
      team1Stance: team1Stance ? String(team1Stance) : undefined,
      team2Stance: team2Stance ? String(team2Stance) : undefined,
      team1Arguments: Array.isArray(team1Arguments) ? team1Arguments : [],
      team2Arguments: Array.isArray(team2Arguments) ? team2Arguments : [],
      transcript: Array.isArray(transcript) ? transcript : undefined
    });
    res.json({ judgement: parsed, model: MAY_MODEL });
  } catch (error: any) {
    const parsed = classifyApiError(error);
    console.error('Error in /api/ai/judge-debate:', parsed.code, error?.message);
    res.status(parsed.status).json(parsed);
  }
});

// 3B. Multi-user Debate Rooms & Channel-Isolated Team Chat API
function handleDebateRouteError(res: express.Response, error: any) {
  if (error instanceof DebateStoreError) {
    return res.status(error.status).json({
      code: error.code,
      message: error.message
    });
  }
  console.error('Debate route error:', error);
  return res.status(500).json({
    code: 'INTERNAL_ERROR',
    message: 'Không thể xử lý dữ liệu phòng tranh biện lúc này.'
  });
}

const VALID_SCENARIO_CATEGORIES: DebateScenarioCategory[] = [
  'Trường học',
  'Tình bạn',
  'Gia đình',
  'Mạng xã hội',
  'Cộng đồng',
  'Đạo đức & Lựa chọn cá nhân'
];

async function generateNewDebateScenario(
  ai: GoogleGenAI,
  usedTitles: string[]
): Promise<DebateScenario | null> {
  const prompt = `Hãy sáng tạo 1 tình huống tranh biện mới hoàn toàn dành cho học sinh Việt Nam trong chương trình giáo dục "12 Giá trị sống".

DANH SÁCH CHỦ ĐỀ ĐÃ SỬ DỤNG (TUYỆT ĐỐI KHÔNG TRÙNG Ý TƯỞNG, BỐI CẢNH HOẶC NHÂN VẬT):
${usedTitles.map((t, i) => `${i + 1}. ${t}`).join('\n')}

YÊU CẦU CHẤT LƯỢNG:
- Chọn 1 trong 6 nhóm chủ đề: Trường học | Tình bạn | Gia đình | Mạng xã hội | Cộng đồng | Đạo đức & Lựa chọn cá nhân.
- Bối cảnh cụ thể, có tên nhân vật Việt Nam, tình tiết rõ ràng và mâu thuẫn đạo đức/thực tế cân bằng.
- Hai lập trường đối lập (team1Stance và team2Stance) phải đều có cơ sở giá trị sống hợp lý để cả hai đội cùng có cơ hội bảo vệ vững chắc — KHÔNG được để 1 bên hiển nhiên đúng và bên kia hiển nhiên sai.
- Ngôn ngữ tự nhiên, ngắn gọn (tình huống 2–4 câu).`;

  const response = await withTimeoutAndRetry(
    (signal) =>
      ai.models.generateContent({
        model: MAY_MODEL,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              title: { type: Type.STRING },
              situation: { type: Type.STRING },
              team1Stance: { type: Type.STRING },
              team2Stance: { type: Type.STRING },
              values: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ['category', 'title', 'situation', 'team1Stance', 'team2Stance', 'values']
          },
          abortSignal: signal
        }
      }),
    15000,
    0
  );

  const raw = JSON.parse((response.text ?? '{}').trim());
  const title = String(raw?.title || '').trim();
  const situation = String(raw?.situation || '').trim();
  const team1Stance = String(raw?.team1Stance || '').trim();
  const team2Stance = String(raw?.team2Stance || '').trim();
  if (!title || !situation || !team1Stance || !team2Stance) {
    return null;
  }

  const matchedCategory =
    VALID_SCENARIO_CATEGORIES.find((c) => c === raw?.category) ||
    'Đạo đức & Lựa chọn cá nhân';

  return {
    id: 'deb_gen_' + randomUUID().slice(0, 8),
    category: matchedCategory,
    title,
    situation,
    team1Stance,
    team2Stance,
    values: Array.isArray(raw?.values)
      ? raw.values.map((v: unknown) => String(v)).slice(0, 5)
      : []
  };
}

app.get('/api/debate/scenarios/history', (req, res) => {
  try {
    const playerId = String(req.query.playerId || '').trim();
    if (!playerId) {
      return res.status(400).json({ code: 'INVALID_PLAYER', message: 'Thiếu mã người dùng.' });
    }
    const history = debateStore.getScenarioHistoryForPlayer(playerId);
    const totalAvailable = debateStore.getAllScenarios().length;
    res.json({ history, totalAvailable });
  } catch (err) {
    handleDebateRouteError(res, err);
  }
});

app.post('/api/debate/rooms', async (req, res) => {
  try {
    const {
      playerId,
      playerName,
      team,
      title,
      situation,
      team1Stance,
      team2Stance
    } = req.body || {};

    if (!playerId || typeof playerId !== 'string') {
      return res.status(400).json({ code: 'INVALID_PLAYER', message: 'Thiếu mã người dùng.' });
    }

    let selectedScenario: DebateScenario | undefined;

    if (!title || !situation) {
      const picked = debateStore.pickNextScenarioForPlayer(playerId);
      if (picked.scenario) {
        selectedScenario = picked.scenario;
      } else {
        // Curated bank exhausted for this player: try generating a brand-new scenario via AI
        const ai = getAiClient();
        if (ai) {
          try {
            const generated = await generateNewDebateScenario(ai, picked.usedTitles);
            if (generated) {
              debateStore.saveGeneratedScenario(generated);
              selectedScenario = generated;
            }
          } catch (genErr: any) {
            console.warn('Debate scenario generation fallback:', genErr?.message || genErr);
          }
        }

        if (!selectedScenario) {
          selectedScenario = debateStore.pickLeastRecentlyUsedScenario(playerId);
        }
      }
    }

    const room = debateStore.createRoom({
      playerId,
      playerName: typeof playerName === 'string' ? playerName : 'Bạn',
      team: team === 'team2' ? 'team2' : 'team1',
      scenario: selectedScenario,
      title: typeof title === 'string' && title.trim() ? title : undefined,
      situation: typeof situation === 'string' && situation.trim() ? situation : undefined,
      team1Stance:
        typeof team1Stance === 'string' && team1Stance.trim() ? team1Stance : undefined,
      team2Stance:
        typeof team2Stance === 'string' && team2Stance.trim() ? team2Stance : undefined
    });

    res.status(201).json({ room });
  } catch (err) {
    handleDebateRouteError(res, err);
  }
});

app.post('/api/debate/rooms/join', (req, res) => {
  try {
    const { code, playerId, playerName, preferredTeam } = req.body || {};
    if (!code || typeof code !== 'string') {
      return res.status(400).json({ code: 'EMPTY_CODE', message: 'Vui lòng nhập mã phòng.' });
    }
    if (!playerId || typeof playerId !== 'string') {
      return res.status(400).json({ code: 'INVALID_PLAYER', message: 'Thiếu mã người dùng.' });
    }

    const result = debateStore.joinRoomByCode({
      code,
      playerId,
      playerName: typeof playerName === 'string' ? playerName : 'Thành viên',
      preferredTeam:
        preferredTeam === 'team1' || preferredTeam === 'team2' ? preferredTeam : undefined
    });

    debateRealtime.broadcastRoomSnapshot(result.room.id);
    res.json({ room: result.room, newlyJoined: result.newlyJoined });
  } catch (err) {
    handleDebateRouteError(res, err);
  }
});

app.get('/api/debate/rooms/:roomId', (req, res) => {
  try {
    const { roomId } = req.params;
    const playerId = String(req.query.playerId || '').trim();
    if (!playerId) {
      return res.status(400).json({ code: 'INVALID_PLAYER', message: 'Thiếu định danh thành viên.' });
    }

    const room = debateStore.getRoomSnapshotForPlayer(roomId, playerId);
    res.json({ room });
  } catch (err) {
    handleDebateRouteError(res, err);
  }
});

app.post('/api/debate/rooms/:roomId/messages', (req, res) => {
  try {
    const { roomId } = req.params;
    const { playerId, text, isTeamOnly } = req.body || {};
    if (!playerId || typeof playerId !== 'string') {
      return res.status(400).json({ code: 'INVALID_PLAYER', message: 'Thiếu định danh thành viên.' });
    }

    const message = debateStore.addMessage({
      roomId,
      playerId,
      text: typeof text === 'string' ? text : '',
      isTeamOnly: Boolean(isTeamOnly)
    });

    debateRealtime.broadcastMessage(roomId, message);
    res.status(201).json({ message });
  } catch (err) {
    handleDebateRouteError(res, err);
  }
});

app.post('/api/debate/rooms/:roomId/switch-team', (req, res) => {
  try {
    const { roomId } = req.params;
    const { playerId, targetTeam } = req.body || {};
    if (!playerId || typeof playerId !== 'string') {
      return res.status(400).json({ code: 'INVALID_PLAYER', message: 'Thiếu định danh thành viên.' });
    }
    if (targetTeam !== 'team1' && targetTeam !== 'team2') {
      return res.status(400).json({ code: 'INVALID_TEAM', message: 'Đội không hợp lệ.' });
    }

    const room = debateStore.switchTeam({ roomId, playerId, targetTeam });
    debateRealtime.broadcastRoomSnapshot(roomId);
    res.json({ room });
  } catch (err) {
    handleDebateRouteError(res, err);
  }
});

app.post('/api/debate/rooms/:roomId/judge', async (req, res) => {
  try {
    const { roomId } = req.params;
    const { playerId } = req.body || {};
    if (!playerId || typeof playerId !== 'string') {
      return res.status(400).json({ code: 'INVALID_PLAYER', message: 'Thiếu định danh thành viên.' });
    }

    const args = debateStore.getPublicArgumentsForJudgement(roomId, playerId);
    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        code: 'MISSING_API_KEY',
        message: 'Hệ thống chưa được cấu hình GEMINI_API_KEY trong phần Settings > Secrets.',
        retryable: false
      });
    }

    const judgement = await runDebateJudgement(ai, {
      situationTitle: args.title,
      situationStory: args.situation,
      team1Stance: args.team1Stance,
      team2Stance: args.team2Stance,
      team1Arguments: args.team1Arguments,
      team2Arguments: args.team2Arguments,
      transcript: args.transcript
    });

    debateStore.saveJudgement(roomId, judgement);
    debateRealtime.broadcastRoomSnapshot(roomId);
    const room = debateStore.getRoomSnapshotForPlayer(roomId, playerId);
    res.json({ judgement, room });
  } catch (error: any) {
    if (error instanceof DebateStoreError) {
      return handleDebateRouteError(res, error);
    }
    const parsed = classifyApiError(error);
    console.error('Error in /api/debate/rooms/:roomId/judge:', parsed.code, error?.message);
    res.status(parsed.status).json(parsed);
  }
});

// 4. Explain Living Value endpoint
app.post('/api/ai/explain-value', async (req, res) => {
  try {
    const { valueName, query } = req.body || {};
    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        code: 'MISSING_API_KEY',
        message: 'Hệ thống chưa được cấu hình GEMINI_API_KEY trong phần Settings > Secrets.',
        retryable: false
      });
    }

    const prompt = `Người học đang tìm hiểu về giá trị sống "${valueName}" và hỏi: "${query}". Hãy giải thích rõ bản chất, biểu hiện thực tế trong đời sống học đường và mối liên hệ với các giá trị khác khi phù hợp.`;
    const classification = classifyMentorTurn(prompt, [], 'mentor');
    const systemInstruction = buildMaySystemInstruction(
      'mentor',
      classification,
      undefined,
      prompt
    );

    const response = await withTimeoutAndRetry(
      (signal) =>
        ai.models.generateContent({
          model: classification.model,
          contents: prompt,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: classification.thinkingLevel },
            abortSignal: signal
          }
        }),
      MAY_TIMEOUT_MS,
      1
    );

    res.json({ text: response.text || '', model: classification.model });
  } catch (error: any) {
    const parsed = classifyApiError(error);
    console.error('Error in /api/ai/explain-value:', parsed.code, error?.message);
    res.status(parsed.status).json(parsed);
  }
});

// 5. AI Listening mode (non-streaming fallback / direct endpoint with history)
app.post('/api/ai/listen', async (req, res) => {
  try {
    const {
      share,
      history = [],
      userName
    }: {
      share?: string;
      history?: HistoryMessageInput[];
      userName?: string;
    } = req.body || {};

    if (!share || typeof share !== 'string' || !share.trim()) {
      return res.status(400).json({ error: 'Nội dung chia sẻ không được để trống.' });
    }

    const ai = getAiClient();
    if (!ai) {
      return res.status(503).json({
        code: 'MISSING_API_KEY',
        message: 'Hệ thống chưa được cấu hình GEMINI_API_KEY trong phần Settings > Secrets.',
        retryable: false
      });
    }

    const classification = classifyMentorTurn(share, history, 'listening');
    const systemInstruction = buildMaySystemInstruction(
      'listening',
      classification,
      userName,
      share,
      history
    );
    const contents = buildGeminiContents(history, share);

    const response = await withTimeoutAndRetry(
      (signal) =>
        ai.models.generateContent({
          model: classification.model,
          contents,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: classification.thinkingLevel },
            abortSignal: signal
          }
        }),
      MAY_TIMEOUT_MS,
      1
    );

    res.json({
      text: response.text || '',
      model: classification.model,
      intent: classification.intent
    });
  } catch (error: any) {
    const parsed = classifyApiError(error);
    console.error('Error in /api/ai/listen:', parsed.code, error?.message);
    res.status(parsed.status).json(parsed);
  }
});

// Vite Middleware for Development / Static serving for Production
async function setupServer() {
  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get(['/images/*', '/assets/*'], (_req, res) => {
      res.status(404).end();
    });
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  const httpServer = http.createServer(app);
  debateRealtime.attachToHttpServer(httpServer);

  httpServer.listen(PORT, () => {
    console.log(`12 GIÁ TRỊ Server running on http://localhost:${PORT}`);
  });
}

setupServer();
