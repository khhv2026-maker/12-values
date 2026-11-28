import { Situation, AIAnalysisResult, DebateJudgement, ChatMessage } from '../types';

export class MentorApiError extends Error {
  code: string;
  status: number;
  retryable: boolean;

  constructor(message: string, code = 'API_ERROR', status = 500, retryable = true) {
    super(message);
    this.name = 'MentorApiError';
    this.code = code;
    this.status = status;
    this.retryable = retryable;
  }
}

export const MENTOR_TIMEOUT_MS = 90_000;

export interface StreamMentorOptions {
  prompt: string;
  history?: ChatMessage[];
  context?: string;
  mode?: 'mentor' | 'listening';
  userName?: string;
  signal?: AbortSignal;
  timeoutMs?: number;
  onMeta?: (meta: { model?: string; intent?: string; mode?: string }) => void;
  onChunk: (deltaText: string, fullText: string) => void;
  onTimeoutPartial?: (notice: string, fullText: string) => void;
}

export const aiService = {
  /**
   * Trò chuyện streaming thời gian thực cùng AI Mentor "Mây" (SSE)
   * Giới hạn tối đa 90 giây ở cả client & server, giữ lại nội dung đã stream nếu chạm ngưỡng thời gian.
   */
  async streamMentor({
    prompt,
    history = [],
    context,
    mode = 'mentor',
    userName,
    signal,
    timeoutMs = MENTOR_TIMEOUT_MS,
    onMeta,
    onChunk,
    onTimeoutPartial
  }: StreamMentorOptions): Promise<string> {
    const controller = new AbortController();
    let clientTimedOut = false;
    const timer = setTimeout(() => {
      clientTimedOut = true;
      controller.abort();
    }, timeoutMs);

    const onExternalAbort = () => controller.abort();
    if (signal) {
      if (signal.aborted) {
        clearTimeout(timer);
        throw new MentorApiError('Yêu cầu đã bị hủy.', 'ABORTED', 499, true);
      }
      signal.addEventListener('abort', onExternalAbort, { once: true });
    }

    const compactHistory = history
      .filter((m) => !m.isError && (m.role === 'user' || m.role === 'assistant'))
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    let fullText = '';
    let handledTimeoutPartial = false;

    const handleEvent = (evt: any) => {
      if (evt.type === 'meta') {
        onMeta?.(evt);
      } else if (evt.type === 'chunk' && typeof evt.text === 'string') {
        fullText += evt.text;
        onChunk(evt.text, fullText);
      } else if (evt.type === 'timeout_partial') {
        handledTimeoutPartial = true;
        const notice =
          evt.message ||
          'Mây đã chạm giới hạn 90 giây nên tạm dừng tại đây. Bạn có thể hỏi tiếp nếu muốn đào sâu thêm nhé.';
        onTimeoutPartial?.(notice, fullText);
      } else if (evt.type === 'error') {
        throw new MentorApiError(
          evt.message || 'Quá trình phản hồi bị gián đoạn.',
          evt.code || 'STREAM_ERROR',
          evt.status || 500,
          evt.retryable ?? true
        );
      }
    };

    try {
      const response = await fetch('/api/ai/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          prompt,
          context,
          history: compactHistory,
          mode,
          userName
        })
      });

      if (!response.ok) {
        let errPayload: any = {};
        try {
          errPayload = await response.json();
        } catch {
          // ignore non-json error body
        }
        throw new MentorApiError(
          errPayload.message || 'Không thể kết nối với AI Mentor Mây lúc này.',
          errPayload.code || 'HTTP_ERROR',
          response.status,
          errPayload.retryable ?? response.status >= 500
        );
      }

      if (!response.body) {
        throw new MentorApiError(
          'Trình duyệt không hỗ trợ luồng phản hồi trực tiếp.',
          'NO_STREAM',
          500,
          true
        );
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let sseBuffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          sseBuffer += decoder.decode();
          if (sseBuffer.trim()) {
            const trailingEvents = sseBuffer.split('\n\n');
            for (const rawEvent of trailingEvents) {
              for (const line of rawEvent.split('\n')) {
                if (!line.startsWith('data: ')) continue;
                const jsonStr = line.slice(6).trim();
                if (!jsonStr) continue;
                try {
                  handleEvent(JSON.parse(jsonStr));
                } catch (parseErr) {
                  if (parseErr instanceof MentorApiError) throw parseErr;
                }
              }
            }
          }
          break;
        }

        sseBuffer += decoder.decode(value, { stream: true });
        const events = sseBuffer.split('\n\n');
        sseBuffer = events.pop() || '';

        for (const rawEvent of events) {
          const lines = rawEvent.split('\n');
          for (const line of lines) {
            if (!line.startsWith('data: ')) continue;
            const jsonStr = line.slice(6).trim();
            if (!jsonStr) continue;

            let evt: any;
            try {
              evt = JSON.parse(jsonStr);
            } catch {
              continue;
            }
            handleEvent(evt);
          }
        }
      }

      if (!fullText.trim() && !handledTimeoutPartial) {
        throw new MentorApiError(
          'Mây chưa nhận được nội dung phản hồi từ máy chủ. Bạn hãy thử gửi lại nhé.',
          'EMPTY_RESPONSE',
          502,
          true
        );
      }

      return fullText;
    } catch (err: any) {
      if (err instanceof MentorApiError) {
        throw err;
      }
      if (err?.name === 'AbortError') {
        if (clientTimedOut && fullText.trim()) {
          const notice =
            'Mây đã chạm giới hạn 90 giây nên tạm dừng tại đây để bạn không phải chờ lâu. Bạn có thể hỏi tiếp nếu muốn đào sâu thêm nhé.';
          onTimeoutPartial?.(notice, fullText);
          return fullText;
        }
        throw new MentorApiError(
          clientTimedOut
            ? 'Mây chưa xử lý xong trong giới hạn 90 giây. Bạn hãy thử thu gọn hoặc nêu cụ thể hơn câu hỏi rồi gửi lại nhé.'
            : 'Yêu cầu phản hồi đã được dừng.',
          'TIMEOUT',
          504,
          true
        );
      }
      throw new MentorApiError(
        'Không thể kết nối mạng tới máy chủ VERATIS. Vui lòng kiểm tra kết nối và thử lại.',
        'NETWORK_ERROR',
        503,
        true
      );
    } finally {
      clearTimeout(timer);
      if (signal) {
        signal.removeEventListener('abort', onExternalAbort);
      }
    }
  },

  /**
   * Trò chuyện cùng AI Mentor "Mây" (non-streaming API, hỗ trợ đa lượt, timeout 90 giây)
   */
  async askMentor(userPrompt: string, context?: string, history: ChatMessage[] = [], userName?: string): Promise<string> {
    const compactHistory = history
      .filter((m) => !m.isError && (m.role === 'user' || m.role === 'assistant'))
      .slice(-8)
      .map((m) => ({ role: m.role, content: m.content }));

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), MENTOR_TIMEOUT_MS);
    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({ prompt: userPrompt, context, history: compactHistory, userName })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.text) {
        throw new MentorApiError(
          data.message || 'Không thể kết nối với AI Mentor Mây.',
          data.code || 'API_ERROR',
          response.status,
          data.retryable ?? true
        );
      }
      return data.text;
    } catch (err: any) {
      if (err instanceof MentorApiError) throw err;
      if (err?.name === 'AbortError') {
        throw new MentorApiError(
          'Mây chưa xử lý xong trong giới hạn 90 giây. Bạn vui lòng thử lại với câu hỏi cụ thể hơn nhé.',
          'TIMEOUT',
          504,
          true
        );
      }
      throw new MentorApiError('Không thể kết nối với AI Mentor Mây.', 'NETWORK_ERROR', 503, true);
    } finally {
      clearTimeout(timer);
    }
  },

  /**
   * Phân tích phản tư tình huống thực hành theo quy trình 6 bước
   * TUYỆT ĐỐI KHÔNG CHẤM ĐIỂM ĐẠO ĐỨC – KHÔNG ÁP ĐẶT ĐÁP ÁN ĐÚNG DUY NHẤT
   */
  async analyzeSituation(
    situation: Situation,
    userChoice: string,
    reasoning: string
  ): Promise<AIAnalysisResult> {
    const response = await fetch('/api/ai/analyze-situation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        situationTitle: situation.title,
        situationStory: situation.story,
        userChoice,
        reasoning
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.analysis) {
      throw new MentorApiError(
        data.message || 'Không thể phân tích tình huống lúc này.',
        data.code || 'API_ERROR',
        response.status,
        data.retryable ?? true
      );
    }
    return data.analysis;
  },

  /**
   * Trọng tài AI phân tích trận tranh biện đồng đội
   * ĐIỂM GAME CHỈ PHẢN ÁNH KỸ NĂNG TRANH LUẬN – KHÔNG ĐÁNH GIÁ GIÁ TRỊ CON NGƯỜI
   */
  async judgeDebate(
    situationTitle: string,
    situationStory: string,
    team1Arguments: string[],
    team2Arguments: string[]
  ): Promise<DebateJudgement> {
    const response = await fetch('/api/ai/judge-debate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        situationTitle,
        situationStory,
        team1Arguments,
        team2Arguments
      })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.judgement) {
      throw new MentorApiError(
        data.message || 'Không thể tổng hợp nhận xét tranh biện lúc này.',
        data.code || 'API_ERROR',
        response.status,
        data.retryable ?? true
      );
    }
    return data.judgement;
  },

  /**
   * Giải thích sâu về giá trị sống cho học sinh
   */
  async explainValue(valueName: string, query: string): Promise<string> {
    const response = await fetch('/api/ai/explain-value', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ valueName, query })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.text) {
      throw new MentorApiError(
        data.message || 'Không thể tải giải thích giá trị lúc này.',
        data.code || 'API_ERROR',
        response.status,
        data.retryable ?? true
      );
    }
    return data.text;
  },

  /**
   * Khu vực Lắng Nghe - hỗ trợ đa lượt không sáo rỗng
   */
  async listenToUser(userShare: string, history: ChatMessage[] = [], userName?: string): Promise<string> {
    const compactHistory = history
      .filter((m) => !m.isError && (m.role === 'user' || m.role === 'assistant'))
      .slice(-12)
      .map((m) => ({ role: m.role, content: m.content }));

    const response = await fetch('/api/ai/listen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ share: userShare, history: compactHistory, userName })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.text) {
      throw new MentorApiError(
        data.message || 'Không thể kết nối tới Mây lúc này.',
        data.code || 'API_ERROR',
        response.status,
        data.retryable ?? true
      );
    }
    return data.text;
  }
};
