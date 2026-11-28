import React, { useState } from 'react';
import { SITUATIONS_DATA } from '../data/situations';
import { Situation, AIAnalysisResult, UserReflection } from '../types';
import { useApp } from '../context/AppContext';
import { aiService } from '../services/aiService';
import { AIAvatar } from '../components/AI/AIAvatar';
import { PieceRewardModal } from '../components/Practice/PieceRewardModal';
import { APP_PHOTOS } from '../data/photos';
import { SafeImage } from '../components/Common/SafeImage';
import { SectionHeader } from '../components/Editorial/SectionHeader';
import {
  Sparkles,
  Flame,
  Puzzle,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  Compass
} from 'lucide-react';

interface PracticeProps {
  onNavigateToCollection: () => void;
  initialSituationId?: string;
}

const CATEGORIES = [
  'Tất cả',
  'Tình bạn',
  'Trường học',
  'Gia đình',
  'Mạng xã hội',
  'Cộng đồng',
  'Bản thân và phát triển cá nhân',
  'Môi trường và thiên nhiên',
  'Công nghệ, AI và đạo đức số',
  'Tiêu dùng, tiền bạc và giá trị vật chất'
] as const;

export const Practice: React.FC<PracticeProps> = ({
  onNavigateToCollection,
  initialSituationId
}) => {
  const { user, streak, pieces, saveSituationReflection } = useApp();

  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');

  // Selected situation
  const [currentSituation, setCurrentSituation] = useState<Situation>(() => {
    if (initialSituationId) {
      const found = SITUATIONS_DATA.find((s) => s.id === initialSituationId);
      if (found) return found;
    }
    return SITUATIONS_DATA[0];
  });

  // Steps in the reflection flow:
  // step 2: User provides choice (select preset option or write custom)
  // step 3: AI asks "Vì sao bạn chọn cách này?" -> user writes reasoning
  // step 4: AI analyzes -> displays multi-perspective response
  const [step, setStep] = useState<2 | 3 | 4>(2);
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  const [customChoice, setCustomChoice] = useState<string>('');
  const [reasoning, setReasoning] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<AIAnalysisResult | null>(null);

  const completedSituations = user?.completedSituations || [];

  // Switch situation
  const handleSelectSituation = (sit: Situation) => {
    setCurrentSituation(sit);
    setStep(2);
    setSelectedOptionId('');
    setCustomChoice('');
    setReasoning('');
    setAiAnalysis(null);
  };

  const getEffectiveChoice = () => {
    if (customChoice.trim()) return customChoice.trim();
    const opt = currentSituation.suggestedOptions?.find((o) => o.id === selectedOptionId);
    return opt?.text || '';
  };

  // Move from Step 2 to Step 3
  const handleProceedToReasoning = () => {
    const finalChoice = getEffectiveChoice();
    if (!finalChoice.trim()) return;
    setStep(3);
  };

  // Move from Step 3 to Step 4 (AI Analysis)
  const handleSubmitReasoning = async () => {
    if (!reasoning.trim()) return;
    setIsAnalyzing(true);
    setStep(4);

    const userChoiceText = getEffectiveChoice();

    try {
      const analysis = await aiService.analyzeSituation(
        currentSituation,
        userChoiceText,
        reasoning
      );
      setAiAnalysis(analysis);

      // Determine piece ID to reward (1 to 12)
      const sitIndex = SITUATIONS_DATA.findIndex((s) => s.id === currentSituation.id);
      const pieceId = (sitIndex % 12) + 1;

      const userReflection: UserReflection = {
        id: 'ref_' + Date.now(),
        situationId: currentSituation.id,
        situationTitle: currentSituation.title,
        userChoice: userChoiceText,
        reasoning,
        aiAnalysis: analysis,
        completedAt: new Date().toISOString(),
        pieceEarned: pieceId
      };

      saveSituationReflection(userReflection, pieceId);
    } catch (e) {
      console.error(e);
      const fallbackAnalysis: AIAnalysisResult = {
        acknowledgement: 'Cảm ơn bạn đã chân thành chia sẻ góc nhìn và động lực nội tâm.',
        relatedValues: currentSituation.possibleValues.slice(0, 2).map((vId) => ({
          valueName: vId === 'yeu-thuong' ? 'Yêu thương' : 'Trách nhiệm',
          connection: 'Thể hiện sự quan tâm và trách nhiệm trong ứng xử.'
        })),
        potentialImpacts: ['Giữ gìn được mối quan hệ và tạo cơ hội để cả hai cùng lắng nghe.'],
        positiveAspects: ['Tôn trọng ranh giới cảm xúc', 'Chủ động tìm kiếm giải pháp bình an'],
        thingsToConsider: ['Cần kiên nhẫn đối thoại thêm để hiểu sâu hơn nguyên cớ của bạn bè'],
        otherPerspectives: 'Mỗi tình huống đều có nhiều lăng kính tiếp cận. Cách bạn cân nhắc cảm xúc của đôi bên là một bước quan trọng trong việc nuôi dưỡng trí tuệ cảm xúc.',
        alternativeApproaches: ['Có thể chọn một thời điểm yên tĩnh khác để trò chuyện sâu hơn.'],
        reflectionQuestion: 'Nếu đối phương có một nỗi niềm khó nói mà bạn chưa biết, điều đó có làm thay đổi góc nhìn của bạn không?'
      };
      setAiAnalysis(fallbackAnalysis);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const currentPhoto =
    APP_PHOTOS.situations[currentSituation.id] || APP_PHOTOS.editorial.readingReflection;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 animate-in fade-in duration-300 font-sans">
      {/* Top Editorial Header */}
      <SectionHeader
        kicker="Phòng thực nghiệm hành vi"
        title="Thực Hành Phản Tư"
        description="Không có câu trả lời đúng tuyệt đối. Mỗi lựa chọn là một dịp để bạn lắng nghe động lực bên trong và rèn luyện năng lực đưa ra quyết định nhân bản."
        action={
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#777174] font-medium">
              Đã phản tư: <strong className="text-[#292527]">{completedSituations.length}</strong> tình huống
            </span>
          </div>
        }
      />

      {/* Main Grid: Situation Browser (Left 4 cols) + Active Reflection Space (Right 8 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT: Situation List (Desk 4 cols) */}
        <div className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] p-5 shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-[#F0E6E8]">
            <span className="text-xs font-semibold text-[#292527] uppercase tracking-wider">
              Danh sách tình huống ({SITUATIONS_DATA.length})
            </span>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 text-xs no-scrollbar">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#E8AAB7] text-[#292527]'
                      : 'bg-[#FFFDFD] border border-[#F0E6E8] text-[#777174] hover:text-[#292527] hover:border-[#E8AAB7]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="space-y-2 max-h-[580px] overflow-y-auto pr-1">
            {SITUATIONS_DATA.map((sit, idx) => {
              if (selectedCategory !== 'Tất cả' && sit.category !== selectedCategory) {
                return null;
              }
              const isSelected = sit.id === currentSituation.id;
              const isCompleted = completedSituations.includes(sit.id);

              return (
                <button
                  key={sit.id}
                  onClick={() => handleSelectSituation(sit)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#FFFDFD] border-[#E8AAB7] shadow-xs'
                      : 'bg-[#FFFFFF] border-[#F0E6E8] hover:border-[#E8AAB7]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold text-[#777174]">
                      Tình huống #{sit.id.startsWith('sit-') ? sit.id.replace('sit-', '') : String(idx + 1).padStart(2, '0')}
                    </span>
                    {isCompleted && (
                      <span className="flex items-center gap-1 text-[#292527] font-medium">
                        <CheckCircle2 size={12} className="text-[#E8AAB7]" />
                        <span>Đã làm</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-xs sm:text-sm font-semibold text-[#292527] line-clamp-1">
                    {sit.title}
                  </h4>
                  <p className="text-[11px] text-[#777174] line-clamp-1 mt-0.5">
                    {sit.category || 'Tâm lý học đường'}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Interactive Behavioral Reflection Workspace (Desk 8 cols) */}
        <div className="lg:col-span-8 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] p-6 sm:p-8 shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-6">
          {/* Situation Scenario Header Card */}
          <div className="space-y-4 pb-6 border-b border-[#F0E6E8]">
            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden border border-[#F0E6E8] bg-[#FFFDFD] relative">
              <SafeImage
                src={currentPhoto}
                alt={currentSituation.title}
                className="w-full h-full object-cover object-center"
                fallbackTitle={currentSituation.title}
                fallbackCategory="Tình huống thực tế"
                useLocalFallback={true}
              />
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full text-xs font-medium text-[#292527] shadow-xs border border-[#F0E6E8]">
                {currentSituation.category || 'Tâm lý học đường'}
              </div>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#292527] leading-snug">
                {currentSituation.title}
              </h2>
              <p className="text-[15px] sm:text-[16px] text-[#777174] leading-relaxed mt-2 font-normal">
                {currentSituation.context}
              </p>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          <div className="flex items-center justify-between text-xs text-[#777174] px-1 font-medium">
            <span className={`${step >= 2 ? 'text-[#292527] font-semibold' : ''}`}>
              1. Lựa chọn phản ứng
            </span>
            <span aria-hidden="true">→</span>
            <span className={`${step >= 3 ? 'text-[#292527] font-semibold' : ''}`}>
              2. Động lực nội tâm
            </span>
            <span aria-hidden="true">→</span>
            <span className={`${step >= 4 ? 'text-[#292527] font-semibold' : ''}`}>
              3. Đa góc nhìn từ Mây
            </span>
          </div>

          {/* ================= STEP 2: CHOICE SELECTION ================= */}
          {step === 2 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#292527] uppercase tracking-wider">
                  Bước 1: Bạn sẽ làm gì?
                </span>
                <p className="text-sm text-[#777174]">
                  Chọn một hướng ứng xử phản ánh suy nghĩ tự nhiên nhất của bạn lúc này:
                </p>
              </div>

              <div className="space-y-2.5">
                {currentSituation.suggestedOptions?.map((opt) => {
                  const isSelected = selectedOptionId === opt.id && !customChoice;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => {
                        setSelectedOptionId(opt.id);
                        setCustomChoice('');
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFFDFD] border-[#E8AAB7] shadow-xs'
                          : 'bg-[#FFFFFF] border-[#F0E6E8] hover:border-[#E8AAB7]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm text-[#292527] leading-relaxed block font-medium">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Custom Alternative Choice */}
              <div className="pt-2">
                <label className="block text-xs font-semibold text-[#292527] mb-1.5">
                  Hoặc bạn có một cách ứng xử khác?
                </label>
                <textarea
                  rows={2}
                  value={customChoice}
                  onChange={(e) => {
                    setCustomChoice(e.target.value);
                    if (e.target.value) setSelectedOptionId('');
                  }}
                  placeholder="Mô tả cách ứng xử riêng của bạn..."
                  className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs sm:text-sm text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] transition-all resize-none"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={handleProceedToReasoning}
                  disabled={!getEffectiveChoice()}
                  className="py-3 px-6 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-all disabled:opacity-40 flex items-center gap-2 cursor-pointer shadow-xs active:scale-95"
                >
                  <span>Tiếp tục: Phản tư lý do</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 3: REASONING REFLECTION ================= */}
          {step === 3 && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="space-y-1">
                <span className="text-xs font-semibold text-[#292527] uppercase tracking-wider">
                  Bước 2: Vì sao bạn chọn cách này?
                </span>
                <p className="text-sm text-[#777174]">
                  Lựa chọn của bạn: <strong className="text-[#292527]">"{getEffectiveChoice()}"</strong>
                </p>
              </div>

              <div className="p-4 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] text-xs sm:text-sm text-[#292527] space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#292527]">
                  <Lightbulb size={16} className="text-[#E8AAB7]" />
                  <span>Câu hỏi gợi mở phản tư:</span>
                </div>
                <p className="text-[#777174] italic font-serif">
                  Điều gì là quan trọng nhất đối với bạn khi đưa ra quyết định này? Cảm xúc tức thì, nguyên tắc cá nhân, hay sự hòa thuận của mối quan hệ?
                </p>
              </div>

              <textarea
                rows={4}
                required
                value={reasoning}
                onChange={(e) => setReasoning(e.target.value)}
                placeholder="Chia sẻ lý do chân thực nhất của bạn... (Không có phán xét đúng sai)"
                className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs sm:text-sm text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] transition-all resize-none"
              />

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="text-xs font-medium text-[#777174] hover:text-[#292527] cursor-pointer"
                >
                  ← Chọn lại cách ứng xử
                </button>

                <button
                  onClick={handleSubmitReasoning}
                  disabled={!reasoning.trim() || isAnalyzing}
                  className="py-3 px-6 bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-xl text-xs font-medium transition-opacity disabled:opacity-40 flex items-center gap-2 cursor-pointer shadow-xs active:scale-95"
                >
                  <span>{isAnalyzing ? 'Mây đang chiêm nghiệm...' : 'Nhận phân tích đa góc nhìn'}</span>
                  <Sparkles size={14} />
                </button>
              </div>
            </div>
          )}

          {/* ================= STEP 4: AI MULTI-PERSPECTIVE ANALYSIS ================= */}
          {step === 4 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div className="flex items-center justify-between pb-3 border-b border-[#F0E6E8]">
                <div className="flex items-center gap-2">
                  <AIAvatar size="sm" />
                  <span className="text-xs font-semibold text-[#292527]">
                    Phản hồi phân tích từ Mây
                  </span>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="text-xs font-medium text-[#777174] hover:text-[#292527] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Thực hành lại</span>
                </button>
              </div>

              {isAnalyzing ? (
                <div className="py-12 text-center space-y-3">
                  <AIAvatar size="lg" isThinking={true} />
                  <p className="text-xs text-[#777174]">
                    Mây đang đọc và đối chiếu các lăng kính giá trị nhân văn...
                  </p>
                </div>
              ) : (
                aiAnalysis && (
                  <div className="space-y-5 text-xs sm:text-sm text-[#292527] leading-relaxed">
                    {/* Acknowledgment */}
                    <div className="p-4 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8]">
                      <p className="font-medium text-[#292527]">
                        {aiAnalysis.acknowledgement}
                      </p>
                    </div>

                    {/* Related Values */}
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-[#292527] uppercase tracking-wider block">
                        Các giá trị đang hiện diện:
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {aiAnalysis.relatedValues?.map((rv, i) => (
                          <div key={i} className="p-3 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8]">
                            <span className="font-semibold text-[#292527] block mb-0.5">
                              {rv.valueName}
                            </span>
                            <span className="text-xs text-[#777174]">{rv.connection}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Other perspectives */}
                    <div className="space-y-1.5 p-4 bg-[#FFFFFF] rounded-xl border border-[#F0E6E8]">
                      <span className="text-xs font-semibold text-[#292527] block">
                        Góc nhìn mở rộng:
                      </span>
                      <p className="text-[#777174] leading-relaxed font-normal">
                        {aiAnalysis.otherPerspectives}
                      </p>
                    </div>

                    {/* Deep Reflection Question */}
                    <div className="p-4 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] space-y-1">
                      <span className="text-xs font-semibold text-[#292527] block">
                        Câu hỏi để bạn tiếp tục suy ngẫm:
                      </span>
                      <p className="italic font-serif text-[#292527]">
                        &ldquo;{aiAnalysis.reflectionQuestion}&rdquo;
                      </p>
                    </div>

                    {/* Reward Prompt */}
                    <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F0E6E8]">
                      <span className="text-xs text-[#777174] font-medium flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
                        <span>Bạn vừa thắp sáng một mảnh ghép mới trên Bức tranh giá trị!</span>
                      </span>
                      <button
                        onClick={onNavigateToCollection}
                        className="py-2.5 px-5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors cursor-pointer active:scale-95"
                      >
                        Xem mảnh ghép trên Hành trình
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
