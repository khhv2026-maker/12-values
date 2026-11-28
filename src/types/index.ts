export type ValueId = 
  | 'yeu-thuong'
  | 'trach-nhiem'
  | 'ton-trong'
  | 'doan-ket'
  | 'trung-thuc'
  | 'khiem-ton'
  | 'hoa-binh'
  | 'hop-tac'
  | 'khoan-dung'
  | 'tu-do'
  | 'gian-di'
  | 'hanh-phuc';

export interface ValueCaseStory {
  title: string;
  characters?: string;
  context?: string;
  conflict?: string;
  action?: string;
  story: string;
  lesson: string;
}

export interface ValueRealSituation {
  domain: 'Trường học' | 'Gia đình' | 'Bạn bè' | 'Cộng đồng' | 'Đời sống hằng ngày';
  title: string;
  scenario: string;
  reflectionPrompt: string;
}

export interface ValueResponsibility {
  awareness: string[];
  selfResponsibility: string[];
  othersResponsibility: string[];
  dailyActions: string[];
}

export interface LivingValue {
  id: ValueId;
  name: string;
  englishName: string;
  iconName: string;
  color: string;
  gradient: string;
  shortDescription: string;
  definition: string;
  meaning: string;
  studentImportance?: string;
  manifestations: string[];
  studentExamples: string[];
  caseIllustration: ValueCaseStory;
  detailedStory?: ValueCaseStory;
  situations?: ValueRealSituation[];
  responsibility?: ValueResponsibility;
  practicalExample?: {
    title: string;
    description: string;
    keyTakeaway: string;
  };
  reflectionQuestions: string[];
  quiz: {
    question: string;
    options: {
      id: string;
      text: string;
      isHighlighted?: boolean;
      explanation: string;
    }[];
    multiSelect: boolean;
    note: string;
  };
}

export interface SituationOption {
  id: string;
  text: string;
  description?: string;
  perspectiveAngle?: string;
}

export interface Situation {
  id: string;
  title: string;
  context: string;
  story: string;
  coreQuestion: string;
  suggestedOptions?: SituationOption[];
  allowCustomSolution: boolean;
  possibleValues: ValueId[];
  difficulty: 'Cơ bản' | 'Nâng cao' | 'Chuyên sâu';
  category:
    | 'Trường học'
    | 'Gia đình'
    | 'Tình bạn'
    | 'Mạng xã hội'
    | 'Cộng đồng'
    | 'Bản thân và phát triển cá nhân'
    | 'Môi trường và thiên nhiên'
    | 'Công nghệ, AI và đạo đức số'
    | 'Tiêu dùng, tiền bạc và giá trị vật chất';
}

export interface AIAnalysisResult {
  acknowledgement: string;
  relatedValues: {
    valueName: string;
    connection: string;
  }[];
  potentialImpacts: string[];
  positiveAspects: string[];
  thingsToConsider: string[];
  otherPerspectives: string;
  alternativeApproaches: string[];
  reflectionQuestion: string;
}

export interface UserReflection {
  id: string;
  situationId: string;
  situationTitle: string;
  userChoice: string;
  reasoning: string;
  aiAnalysis: AIAnalysisResult;
  completedAt: string;
  pieceEarned: number;
}

export interface PuzzlePiece {
  id: number;
  title: string;
  associatedValue: string;
  unlocked: boolean;
  unlockedAt?: string;
  quote: string;
  illustrationSeed: string;
}

export interface UserProfile {
  id: string;
  name: string;
  bio?: string;
  joinedAt: string;
  streak: number;
  lastActiveDate: string;
  completedDates: string[]; // YYYY-MM-DD
  completedLessons: ValueId[];
  completedSituations: string[];
  earnedPieces: number[];
  debateCount: number;
  reflections: UserReflection[];
}

export type DebateTeam = 'team1' | 'team2';

export interface DebatePlayer {
  id: string;
  name: string;
  team: DebateTeam;
  isHost?: boolean;
}

export interface DebateMessage {
  id: string;
  senderId: string;
  senderName: string;
  team: DebateTeam;
  text: string;
  timestamp: string;
  isTeamOnly: boolean;
  round: number;
  channel?: 'public' | 'team1' | 'team2';
  createdAt?: number;
}

export interface DebateRoundInfo {
  round: 1 | 2 | 3;
  name: string;
  description: string;
  durationSeconds: number;
}

export interface DebateTeamEvaluation {
  strengths: string;
  weaknesses: string;
  suggestion: string;
}

export interface DebateJudgement {
  team1Evaluation?: DebateTeamEvaluation;
  team2Evaluation?: DebateTeamEvaluation;
  refereeConclusion?: string;
  summaryTeam1?: string;
  summaryTeam2?: string;
  valuesIdentified?: {
    team: 'Đội 1' | 'Đội 2';
    values: string[];
    explanation: string;
  }[];
  strengthsTeam1?: string[];
  strengthsTeam2?: string[];
  improvementsTeam1?: string[];
  improvementsTeam2?: string[];
  perspectiveSynthesis: string;
  gameScore: {
    team1: number;
    team2: number;
    explanation: string;
  };
  refereeMessage?: string;
}

export interface DebateRoom {
  id: string;
  code: string;
  scenarioId?: string;
  scenarioCategory?: string;
  title: string;
  situation: string;
  currentRound: 1 | 2 | 3 | 4; // 4 is finished/judged
  timeRemaining: number;
  isRunning: boolean;
  players: DebatePlayer[];
  messages: DebateMessage[];
  team1Stance: string;
  team2Stance: string;
  judgement?: DebateJudgement;
  currentPlayerTeam?: DebateTeam;
}

export interface MediaContent {
  summary: string;
  editorialPoints?: string[];
  fullContent?: string[];
  readingSections?: {
    heading?: string;
    paragraphs: string[];
  }[];
  valueAnalysis: string;
  reflectionQuestions: string[];
  practicalExercise: string;
}

export interface MediaEpisode {
  id: string;
  title: string;
  description?: string;
  duration?: string;
  sourceUrl?: string;
  embedUrl?: string;
  embedId?: string;
  audioUrl?: string;
  playbackType: 'spotify' | 'audio' | 'youtube' | 'ted' | 'external';
  coverUrl?: string;
  releaseDate?: string;
  statusBadge?: string;
  transcriptUrl?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  type: 'video' | 'podcast' | 'article' | 'story' | 'collection';
  category?: 'inspirational-story' | 'podcast-thoughts' | 'role-models' | 'general';
  categoryLabel?: string;
  badgeLabel?: 'Bài đọc' | 'Podcast' | 'Tuyển tập' | 'Video' | 'Truyện kể' | string;
  actionText?: 'Đọc câu chuyện' | 'Nghe podcast' | 'Khám phá tuyển tập' | 'Xem video' | 'Đọc bài gốc' | 'Nghe tại nguồn' | 'Khám phá nguồn' | string;
  url: string;
  sourceUrl?: string;
  embedUrl?: string;
  embedId?: string;
  topic: string;
  valueId: ValueId;
  valueName: string;
  relatedValues?: string[];
  valueTags?: string[];
  author: string;
  sourceName?: string;
  sourceTitle?: string;
  provider?: 'spotify' | 'youtube' | 'tuoitre' | 'vnexpress' | 'ted' | 'vtv' | 'htv' | 'vov' | 'vietnamplus' | 'other';
  contentType?: 'episode' | 'show' | 'video' | 'article' | 'story' | 'collection';
  duration?: string;
  description: string;
  isCustom?: boolean;
  photoUrl?: string;
  imageUrl?: string;
  thumbnail?: string;
  transcriptUrl?: string;
  date?: string;
  audioUrl?: string;
  verificationStatus?: 'verified' | 'discovery_hub' | 'needs_check';
  sourceVerified?: boolean;
  isCollection?: boolean;
  collectionNote?: string;
  episodes?: MediaEpisode[];
  content?: MediaContent;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  current: number;
  target: number;
}

export interface SupportTicket {
  id: string;
  type: 'thac-mac' | 'yeu-cau' | 'bao-loi' | 'gop-y' | 'de-xuat-tinh-huong';
  typeName: string;
  content: string;
  userEmail?: string;
  createdAt: string;
  status: 'Đã tiếp nhận' | 'Đang xử lý';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  isListeningMode?: boolean;
  isError?: boolean;
  retryPrompt?: string;
}
