import React from 'react';
import { UserReflection } from '../../types';
import { SafeImage } from '../Common/SafeImage';
import { Calendar, Quote, CheckCircle2, ArrowRight } from 'lucide-react';
import { APP_PHOTOS } from '../../data/photos';

interface JourneyTimelineProps {
  reflections: UserReflection[];
  completedCount: number;
  onNavigateToPractice?: () => void;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({
  reflections,
  completedCount,
  onNavigateToPractice
}) => {
  return (
    <div className="space-y-8 font-sans">
      {/* Featured Journey Highlight Banner with Authentic Photograph */}
      <div className="bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] p-6 sm:p-8 shadow-[0_2px_14px_rgba(41,37,39,0.02)] grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
        <div className="md:col-span-5 aspect-[4/3] rounded-xl overflow-hidden border border-[#F0E6E8] bg-[#FFFDFD] relative">
          <SafeImage
            src={APP_PHOTOS.journey.banner}
            alt="Con đường phản tư và bước chân chiêm nghiệm"
            className="w-full h-full object-cover object-center"
            fallbackTitle="Con đường chiêm nghiệm"
            fallbackCategory="Hành trình"
            useLocalFallback={true}
          />
          <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#292527]/80 via-black/20 to-transparent">
            <span className="text-white text-xs font-normal block font-serif italic">
              Mỗi bước đi là một cơ hội hiểu mình sâu sắc hơn
            </span>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#777174]">
            <span className="font-medium text-[#292527] uppercase tracking-wider text-[11px]">
              Dấu mốc hành trình
            </span>
            <span aria-hidden="true">·</span>
            <span>{completedCount} / 12 mảnh ghép đã thu thập</span>
          </div>

          <h3 className="font-serif font-medium text-2xl sm:text-3xl text-[#292527] tracking-tight leading-[1.25]">
            Dấu ấn chuyển hóa nhận thức
          </h3>

          <p className="text-[14px] sm:text-[15px] text-[#777174] font-normal leading-[1.6]">
            Hành trình này không đánh giá đúng hay sai, mà ghi lại từng khoảnh khắc bạn dừng lại, quan sát cảm xúc và chủ động chọn cách hành xử nhân ái, có trách nhiệm.
          </p>

          <div className="pt-2 flex items-center gap-4">
            <div className="px-3.5 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#F0E6E8] flex items-center gap-2">
              <CheckCircle2 size={15} className="text-[#E8AAB7]" />
              <span className="text-xs font-medium text-[#292527]">{reflections.length} lần phản tư</span>
            </div>
            {onNavigateToPractice && (
              <button
                onClick={onNavigateToPractice}
                className="text-xs font-medium text-[#292527] hover:text-[#E8AAB7] flex items-center gap-1 cursor-pointer transition-colors"
              >
                <span>Tiếp tục thực hành</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Timeline Steps */}
      <div className="relative pl-6 sm:pl-8 border-l border-[#F0E6E8] space-y-8">
        {reflections.length === 0 ? (
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#F0E6E8] text-center space-y-3">
            <p className="text-sm text-[#777174]">
              Bạn chưa có ghi chép phản tư nào. Hãy bắt đầu một tình huống thực hành đầu tiên để mở lối hành trình.
            </p>
            {onNavigateToPractice && (
              <button
                onClick={onNavigateToPractice}
                className="py-2.5 px-5 bg-[#292527] text-white rounded-xl text-xs font-medium hover:bg-black transition-colors cursor-pointer"
              >
                Bắt đầu tình huống hôm nay
              </button>
            )}
          </div>
        ) : (
          reflections.map((ref, idx) => (
            <div key={ref.id || idx} className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#FFFFFF] border-2 border-[#E8AAB7] group-hover:scale-125 transition-transform" />

              <div className="bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] p-5 sm:p-6 shadow-[0_2px_14px_rgba(41,37,39,0.02)] hover:border-[#E8AAB7] transition-all space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#777174]">
                  <div className="flex items-center gap-2">
                    <Calendar size={13} className="text-[#777174]" />
                    <span>{new Date(ref.completedAt).toLocaleDateString('vi-VN')}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#292527]">{ref.situationTitle}</span>
                  </div>
                  {ref.userChoice && (
                    <span className="px-2 py-0.5 rounded text-[#292527] bg-[#FFFDFD] border border-[#F0E6E8] text-[11px] font-medium">
                      {ref.userChoice}
                    </span>
                  )}
                </div>

                {ref.reasoning && (
                  <div className="p-3.5 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] flex items-start gap-2.5 text-xs text-[#292527] leading-relaxed italic font-serif">
                    <Quote size={14} className="text-[#E8AAB7] shrink-0 mt-0.5" />
                    <span>"{ref.reasoning}"</span>
                  </div>
                )}

                {ref.aiAnalysis && (
                  <div className="text-xs text-[#777174] leading-relaxed pt-1">
                    <span className="font-medium text-[#292527]">Góc nhìn từ Mây: </span>
                    {ref.aiAnalysis.otherPerspectives}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
