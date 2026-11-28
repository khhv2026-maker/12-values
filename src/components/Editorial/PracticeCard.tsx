import React from 'react';
import { Situation } from '../../types';
import { SafeImage } from '../Common/SafeImage';
import { ArrowRight, Sparkles } from 'lucide-react';

interface PracticeCardProps {
  situation: Situation;
  photoUrl: string;
  hasReflection?: boolean;
  onClick: () => void;
}

export const PracticeCard: React.FC<PracticeCardProps> = ({
  situation,
  photoUrl,
  hasReflection = false,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className="bg-[#FFFFFF] rounded-2xl p-5 sm:p-6 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] cursor-pointer group flex flex-col justify-between hover:border-[#E8AAB7] hover:shadow-[0_6px_24px_rgba(41,37,39,0.04)] transition-all duration-300 font-sans"
    >
      <div>
        <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 border border-[#F0E6E8] relative bg-[#FFFDFD]">
          <SafeImage
            src={photoUrl}
            alt={situation.title}
            className="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300"
            fallbackTitle={situation.title}
            fallbackCategory="Tình huống thực tế"
            useLocalFallback={true}
          />
          {hasReflection && (
            <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs text-[#292527] px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 shadow-xs border border-[#F0E6E8]">
              <Sparkles size={12} className="text-[#E8AAB7]" />
              <span>Đã phản tư</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#777174] mb-2 font-medium">
          <span className="text-[#292527] uppercase tracking-wider text-[11px]">
            {situation.category || 'Tâm lý học đường'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{situation.possibleValues?.length || 2} giá trị liên quan</span>
        </div>

        <h3 className="text-[18px] font-semibold text-[#292527] leading-[1.3] group-hover:text-[#292527] line-clamp-2">
          {situation.title}
        </h3>

        <p className="text-[14px] text-[#777174] line-clamp-3 mt-2 leading-[1.6]">
          {situation.context}
        </p>
      </div>

      <div className="pt-4 mt-4 border-t border-[#F0E6E8] flex items-center justify-between text-xs text-[#777174]">
        <span>Phân tích góc nhìn</span>
        <span className="font-medium text-[#292527] flex items-center gap-1 group-hover:text-[#E8AAB7] group-hover:translate-x-1 transition-all">
          <span>Khám phá</span>
          <ArrowRight size={13} />
        </span>
      </div>
    </div>
  );
};
