import { ThinkingLevel } from '@google/genai';

export const MAY_FAST_MODEL = 'gemini-3.1-flash-lite';
export const MAY_MODEL = 'gemini-4-hydrogen';

export type MentorMode = 'mentor' | 'listening';

export type MentorIntent =
  | 'safety_crisis'
  | 'simple_chat'
  | 'knowledge_question'
  | 'debate_or_multiperspective'
  | 'personal_dilemma'
  | 'listening_share';

export interface HistoryMessageInput {
  role: 'user' | 'assistant' | 'model' | 'system';
  content?: string;
  text?: string;
  isError?: boolean;
}

export interface ClassificationResult {
  intent: MentorIntent;
  model: string;
  thinkingLevel: ThinkingLevel;
  guidanceNote: string;
}

interface LivingValueKnowledgeEntry {
  name: string;
  keywords: string[];
  summary: string;
}

const LIVING_VALUES_INDEX: LivingValueKnowledgeEntry[] = [
  {
    name: 'Hòa bình',
    keywords: ['hòa bình', 'hoa binh', 'bình yên', 'bình tĩnh', 'hòa giải', 'xung đột', 'cãi nhau'],
    summary: 'Hòa bình: giữ bình tĩnh nội tâm, giải quyết bất đồng bằng đối thoại tôn trọng thay vì công kích hay né tránh.'
  },
  {
    name: 'Tôn trọng',
    keywords: ['tôn trọng', 'ton trong', 'ranh giới', 'riêng tư', 'khác biệt', 'lắng nghe', 'xúc phạm'],
    summary: 'Tôn trọng: công nhận phẩm giá, ranh giới cá nhân và quyền khác biệt; thẳng thắn góp ý nhưng không hạ thấp người khác.'
  },
  {
    name: 'Yêu thương',
    keywords: ['yêu thương', 'yeu thuong', 'thấu cảm', 'quan tâm', 'cô lập', 'tổn thương', 'chia sẻ'],
    summary: 'Yêu thương: quan tâm và thấu cảm chân thành, biết đặt mình vào hoàn cảnh người khác mà vẫn giữ sự tỉnh táo lành mạnh.'
  },
  {
    name: 'Khoan dung',
    keywords: ['khoan dung', 'tha thứ', 'bao dung', 'lỗi lầm', 'hiểu lầm', 'sửa sai'],
    summary: 'Khoan dung: sẵn sàng lắng nghe và trao cơ hội sửa sai thay vì định kiến, nhưng không đồng nghĩa với dung túng cái sai kéo dài.'
  },
  {
    name: 'Trung thực',
    keywords: ['trung thực', 'trung thuc', 'nói dối', 'gian lận', 'chép bài', 'thật thà', 'liêm chính', 'bí mật'],
    summary: 'Trung thực: sống đúng với sự thật và lời hứa; khi nói sự thật cần kết hợp Tôn trọng và Yêu thương để không gây tổn thương vô ích.'
  },
  {
    name: 'Khiêm tốn',
    keywords: ['khiêm tốn', 'khiem ton', 'tự cao', 'khoe khoang', 'tự ti', 'cầu thị', 'so sánh'],
    summary: 'Khiêm tốn: hiểu đúng giá trị bản thân để không tự kiêu cũng không tự hạ thấp mình, biết học hỏi từ góp ý và người xung quanh.'
  },
  {
    name: 'Hợp tác',
    keywords: ['hợp tác', 'hop tac', 'làm nhóm', 'bài tập nhóm', 'phối hợp', 'đồng đội'],
    summary: 'Hợp tác: cùng chung sức, phân công minh bạch và lắng nghe lẫn nhau để hướng tới mục tiêu chung công bằng.'
  },
  {
    name: 'Hạnh phúc',
    keywords: ['hạnh phúc', 'hanh phuc', 'vui vẻ', 'bình an', 'ý nghĩa', 'mệt mỏi', 'chán nản'],
    summary: 'Hạnh phúc: cảm giác an yên và có ý nghĩa khi sống đúng với giá trị bản thân và kết nối chân thành với mọi người.'
  },
  {
    name: 'Trách nhiệm',
    keywords: ['trách nhiệm', 'trach nhiem', 'nghĩa vụ', 'hậu quả', 'bổn phận', 'tự giác', 'cam kết'],
    summary: 'Trách nhiệm: chủ động làm tròn phần việc của mình, dám đối diện hệ quả lựa chọn thay vì đổ lỗi cho hoàn cảnh.'
  },
  {
    name: 'Giản dị',
    keywords: ['giản dị', 'gian di', 'tiêu dùng', 'khoe mẽ', 'lối sống', 'vật chất', 'sống ảo'],
    summary: 'Giản dị: trân trọng điều thiết thực, không chạy theo phô trương hình thức hay áp lực vật chất bên ngoài.'
  },
  {
    name: 'Tự do',
    keywords: ['tự do', 'tu do', 'tự quyết', 'ép buộc', 'định hướng', 'đam mê', 'lựa chọn'],
    summary: 'Tự do: quyền lựa chọn và theo đuổi điều mình tin tưởng, luôn đi cùng Trách nhiệm với bản thân và tôn trọng quyền của người khác.'
  },
  {
    name: 'Đoàn kết',
    keywords: ['đoàn kết', 'doan ket', 'tập thể', 'tẩy chay', 'chia rẽ', 'bỏ rơi', 'gắn kết'],
    summary: 'Đoàn kết: gắn bó và nâng đỡ nhau trong tập thể để không ai bị cô lập, nhưng không hùa theo số đông làm điều sai.'
  }
];

/**
 * O(1) targeted living-values retrieval to avoid stuffing the entire knowledge base into every prompt.
 */
export function retrieveRelevantValuesContext(
  prompt: string,
  history: HistoryMessageInput[] = []
): string {
  const recentUserText = history
    .filter((m) => m.role === 'user')
    .slice(-2)
    .map((m) => m.content ?? m.text ?? '')
    .join(' ');
  const haystack = `${prompt} ${recentUserText}`.toLowerCase();

  const matched = LIVING_VALUES_INDEX.filter((entry) =>
    entry.keywords.some((kw) => haystack.includes(kw))
  ).slice(0, 3);

  if (matched.length === 0) return '';
  return `KIẾN THỨC GIÁ TRỊ LIÊN QUAN (chỉ vận dụng khi sát câu chuyện):\n${matched
    .map((m) => `- ${m.summary}`)
    .join('\n')}`;
}

/**
 * Fast heuristic router (<1ms, zero extra LLM call):
 * - Fast lane (gemini-3.1-flash-lite, MINIMAL/LOW): greetings, single-value Q&A, urgent safety check
 * - Balanced lane (gemini-4-hydrogen, LOW): personal dilemmas, emotional listening, conflict guidance
 * - Deep lane (gemini-4-hydrogen, MEDIUM): multi-perspective debates or multi-value synthesis
 */
export function classifyMentorTurn(
  prompt: string,
  history: HistoryMessageInput[] = [],
  mode: MentorMode = 'mentor'
): ClassificationResult {
  const normalized = prompt.trim().toLowerCase();
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;

  // 1. Highest priority: Safety crisis / violence / severe bullying / self-harm
  const safetyPatterns = [
    'bạo lực',
    'bị đánh',
    'đánh đập',
    'đánh hội đồng',
    'chặn đánh',
    'dọa đánh',
    'doạ đánh',
    'hành hung',
    'cứu mình',
    'cứu em',
    'cứu với',
    'đe dọa',
    'đe doạ',
    'hăm dọa',
    'tự tử',
    'tự hại',
    'muốn chết',
    'không muốn sống',
    'rạch tay',
    'xâm hại',
    'ép buộc',
    'cưỡng bức',
    'bắt nạt',
    'uy hiếp',
    'sợ bị đánh'
  ];
  const hasViolenceRegex =
    /bị\s+[^.!?\n]{0,35}\s+đánh/i.test(normalized) ||
    /(dọa|doạ)\s+[^.!?\n]{0,25}(đánh|giết|tung|bóc)/i.test(normalized);
  if (safetyPatterns.some((kw) => normalized.includes(kw)) || hasViolenceRegex) {
    return {
      intent: 'safety_crisis',
      model: MAY_FAST_MODEL,
      thinkingLevel: ThinkingLevel.LOW,
      guidanceNote:
        'KHẨN CẤP AN TOÀN / BẠO LỰC / BẮT NẠT: Hỏi ngay lúc này người dùng có đang ở nơi an toàn không, có bị thương hay bị đe dọa trực tiếp không. Không đổ lỗi, không xem nhẹ; hướng dẫn báo ngay người lớn tin cậy (cha mẹ, thầy cô, phòng tham vấn học đường) hoặc gọi 111 / 113 nếu nguy cấp.'
    };
  }

  // 2. Simple greeting or ultra-short acknowledgment
  const greetingPatterns = [
    'chào',
    'hello',
    'hi',
    'xin chào',
    'cảm ơn',
    'cám ơn',
    'ok',
    'oke',
    'ừ',
    'vâng',
    'dạ',
    'tạm biệt',
    'bye'
  ];
  const isPureGreeting =
    wordCount <= 6 &&
    greetingPatterns.some(
      (kw) =>
        normalized === kw ||
        normalized.startsWith(kw + ' ') ||
        normalized.endsWith(' ' + kw)
    ) &&
    !normalized.includes('?') &&
    history.length <= 2;

  if (isPureGreeting) {
    return {
      intent: 'simple_chat',
      model: MAY_FAST_MODEL,
      thinkingLevel: ThinkingLevel.MINIMAL,
      guidanceNote:
        'Chào hỏi/phản hồi ngắn: Trả lời tự nhiên, ấm áp trong 2–3 câu ngắn gọn, mời người dùng chia sẻ điều đang quan tâm.'
    };
  }

  // 3. Multi-perspective / multi-value synthesis (only when explicitly asking for debate, balance, or multiple values)
  const multiPerspectivePatterns = [
    'hoàn toàn sai',
    'đúng hay sai',
    'nên hay không',
    'góc nhìn khác',
    'mâu thuẫn giữa',
    'nói dối để bảo vệ',
    'tranh luận',
    'phản biện',
    'quan điểm',
    'vừa muốn',
    'nhiều giá trị',
    'đồng thời',
    'cân bằng giữa',
    'kết hợp các giá trị',
    'vận dụng',
    'phải làm sao khi'
  ];
  const explicitValueAsk =
    normalized.includes('giá trị') ||
    normalized.includes('vận dụng') ||
    normalized.includes('kết hợp');
  const matchedValuesCount = explicitValueAsk
    ? LIVING_VALUES_INDEX.filter((v) => v.keywords.some((kw) => normalized.includes(kw))).length
    : 0;

  if (
    multiPerspectivePatterns.some((kw) => normalized.includes(kw)) ||
    matchedValuesCount >= 2
  ) {
    return {
      intent: 'debate_or_multiperspective',
      model: MAY_MODEL,
      thinkingLevel: ThinkingLevel.MEDIUM,
      guidanceNote:
        'PHÂN TÍCH ĐA CHIỀU / ĐA GIÁ TRỊ: Xác định mâu thuẫn cốt lõi, phân tích góc nhìn các bên liên quan, sự giao thoa giữa các giá trị sống và đề xuất phương án cân bằng thực tế.'
    };
  }

  // 4. Knowledge question (definitions, examples, explanations)
  const knowledgePatterns = [
    'là gì',
    'thế nào là',
    'khái niệm',
    'định nghĩa',
    'ví dụ',
    'phân biệt',
    'ý nghĩa của',
    'vai trò của',
    'giải thích giá trị',
    'giải thích giúp'
  ];
  if (
    knowledgePatterns.some((kw) => normalized.includes(kw)) &&
    !normalized.includes('mình bị') &&
    !normalized.includes('em bị')
  ) {
    const isComparison = normalized.includes('phân biệt') || wordCount >= 20;
    return {
      intent: 'knowledge_question',
      model: MAY_FAST_MODEL,
      thinkingLevel: isComparison ? ThinkingLevel.LOW : ThinkingLevel.MINIMAL,
      guidanceNote:
        'HỎI KIẾN THỨC GIÁ TRỊ SỐNG: Giải thích trực tiếp bản chất dễ hiểu, nêu 1–2 ví dụ học đường cụ thể và cách thực hành ngắn gọn. Không chèn lời an ủi không liên quan.'
    };
  }

  // 5. Personal dilemma / interpersonal conflict / school pressure / emotional listening
  const dilemmaPatterns = [
    'cô lập',
    'tẩy chay',
    'không ai chơi',
    'áp lực',
    'điểm',
    'so sánh',
    'cãi nhau',
    'bí mật',
    'hiểu lầm',
    'bạn thân',
    'bố mẹ',
    'gia đình',
    'thầy cô',
    'tự ti',
    'mệt mỏi',
    'buồn',
    'khóc',
    'lạc lõng',
    'chép bài',
    'mâu thuẫn',
    'làm sao',
    'làm thế nào',
    'nên làm gì'
  ];
  if (dilemmaPatterns.some((kw) => normalized.includes(kw)) || wordCount >= 24) {
    const isComplexMultiFactor = wordCount >= 75;
    return {
      intent:
        mode === 'listening' &&
        !normalized.includes('nên') &&
        !normalized.includes('làm sao')
          ? 'listening_share'
          : 'personal_dilemma',
      model: MAY_MODEL,
      thinkingLevel: isComplexMultiFactor ? ThinkingLevel.MEDIUM : ThinkingLevel.LOW,
      guidanceNote:
        mode === 'listening'
          ? 'CHẾ ĐỘ LẮNG NGHE: Bám sát sự việc và cảm xúc cụ thể người dùng vừa kể; đồng cảm chân thật (không sáo rỗng), hỏi 1 câu gợi mở đúng trọng tâm hoặc gợi hướng nhẹ nhàng nếu họ bế tắc.'
          : 'TÌNH HUỐNG CÁ NHÂN / QUAN HỆ: Bám sát chi tiết người dùng kể; ưu tiên điểm mấu chốt nhất, đặt 1–2 câu hỏi làm rõ nếu thiếu dữ kiện hoặc gợi 2–3 hướng xử lý thực tế kèm hệ quả.'
    };
  }

  // 6. Default conversational follow-up
  return {
    intent: mode === 'listening' ? 'listening_share' : 'simple_chat',
    model: history.length >= 4 ? MAY_MODEL : MAY_FAST_MODEL,
    thinkingLevel: ThinkingLevel.LOW,
    guidanceNote:
      'DUY TRÌ MẠCH HỘI THOẠI: Tiếp nối tự nhiên thông tin từ lượt trước, trả lời thẳng trọng tâm, tránh lặp ý cũ.'
  };
}

/**
 * Sanitizes and compacts conversation history into valid alternating Gemini contents.
 * Keeps the last 8 turns and trims verbose older assistant replies to minimize token overhead.
 */
export function buildGeminiContents(
  history: HistoryMessageInput[] = [],
  currentPrompt: string,
  context?: string
) {
  const recent = history
    .filter(
      (m) =>
        !m.isError &&
        (m.role === 'user' || m.role === 'assistant' || m.role === 'model')
    )
    .map((m) => ({
      role: (m.role === 'assistant' || m.role === 'model'
        ? 'model'
        : 'user') as 'user' | 'model',
      text: (m.content ?? m.text ?? '').trim()
    }))
    .filter((m) => m.text.length > 0 && !m.text.startsWith('Mây đang gặp chút gián đoạn'))
    .slice(-8);

  // Trim older verbose model replies (>550 chars) while preserving the last 2 turns verbatim
  for (let i = 0; i < recent.length - 2; i++) {
    if (recent[i].role === 'model' && recent[i].text.length > 550) {
      recent[i].text = recent[i].text.slice(0, 520).trim() + '...';
    }
  }

  while (recent.length > 0 && recent[0].role === 'model') {
    recent.shift();
  }

  const normalized: { role: 'user' | 'model'; parts: { text: string }[] }[] = [];
  for (const msg of recent) {
    const last = normalized[normalized.length - 1];
    if (last && last.role === msg.role) {
      last.parts[0].text += `\n\n${msg.text}`;
    } else {
      normalized.push({ role: msg.role, parts: [{ text: msg.text }] });
    }
  }

  const finalUserText = context
    ? `[Ngữ cảnh VERATIS: ${context}]\n\n${currentPrompt.trim()}`
    : currentPrompt.trim();

  const lastTurn = normalized[normalized.length - 1];
  if (lastTurn && lastTurn.role === 'user') {
    if (lastTurn.parts[0].text === currentPrompt.trim()) {
      lastTurn.parts[0].text = finalUserText;
    } else {
      lastTurn.parts[0].text += `\n\n${finalUserText}`;
    }
  } else {
    normalized.push({ role: 'user', parts: [{ text: finalUserText }] });
  }

  return normalized;
}

/**
 * Builds a concise, intent-tailored VERATIS system instruction for Mây
 * to reduce token latency while preserving depth and authenticity.
 */
export function buildMaySystemInstruction(
  mode: MentorMode,
  classification: ClassificationResult,
  userName?: string,
  promptForValues = '',
  historyForValues: HistoryMessageInput[] = []
): string {
  const userLine = userName
    ? `Người trò chuyện tên "${userName}" (chỉ gọi tên khi tự nhiên).`
    : '';

  const core = `Bạn là **Mây – AI Mentor** của nền tảng giáo dục giá trị sống **VERATIS (12 GIÁ TRỊ)** dành cho học sinh/người trẻ Việt Nam. ${userLine}
Chế độ: ${
    mode === 'listening'
      ? 'Lắng nghe tâm sự (chân thành, an toàn, không áp đặt).'
      : 'AI Mentor đối thoại & đồng hành tư duy.'
  }
Định hướng lượt này (${classification.intent}): ${classification.guidanceNote}

NGUYÊN TẮC CỐT LÕI:
- Cấm văn mẫu sáo rỗng ("Mây nghe bạn rồi", "Hãy hít thở thật sâu", "Bạn không hề đơn độc", "Hãy mạnh mẽ lên"...). Phản hồi thẳng vào sự việc, cảm xúc và chi tiết người dùng nêu.
- Không nhồi nhét tên giá trị sống gượng ép; chỉ vận dụng khi thực sự soi sáng tình huống.
- Nếu thiếu thông tin quan trọng, hỏi ngắn 1–2 câu đúng trọng tâm trước khi khuyên sâu.
- Kết nối mạch hội thoại, không lặp lại ý cũ, không bịa đặt sự kiện hay chẩn đoán y khoa.
- Tiếng Việt tự nhiên, ấm áp, trình bày gọn dễ đọc.`;

  const extraBlocks: string[] = [];

  if (
    classification.intent === 'personal_dilemma' ||
    classification.intent === 'debate_or_multiperspective' ||
    classification.intent === 'listening_share'
  ) {
    extraBlocks.push(
      `CHIỀU SÂU PHÂN TÍCH: Tách bạch dữ kiện và suy đoán; ưu tiên giải thích yếu tố quan trọng nhất trước (góc nhìn các bên, phần người dùng chủ động được, lựa chọn thực tế kèm ưu/nhược) thay vì lan man quá dài (khoảng 150–280 từ).`
    );
  } else if (classification.intent === 'knowledge_question') {
    extraBlocks.push(
      `ĐỘ DÀI MỤC TIÊU: Khoảng 100–200 từ, đi thẳng vào định nghĩa, biểu hiện và 1–2 ví dụ học đường gần gũi.`
    );
  }

  if (classification.intent === 'safety_crisis') {
    extraBlocks.push(
      `QUY TRÌNH AN TOÀN KHẨN CẤP: (1) Hỏi ngay tình trạng an toàn hiện tại; (2) Không đổ lỗi nạn nhân; (3) Hướng dẫn tìm cha mẹ/thầy cô/phòng tâm lý hoặc gọi **111** / **113** nếu nguy cấp; nhắc giữ bằng chứng nếu an toàn.`
    );
  }

  const valuesSnippet = retrieveRelevantValuesContext(promptForValues, historyForValues);
  if (valuesSnippet) {
    extraBlocks.push(valuesSnippet);
  }

  return extraBlocks.length > 0 ? `${core}\n\n${extraBlocks.join('\n\n')}` : core;
}
