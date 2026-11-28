import React from 'react';
import { SafeImage } from '../Common/SafeImage';
import { Headphones, Quote } from 'lucide-react';

interface ListeningCardProps {
  title: string;
  quote?: string;
  author?: string;
  duration?: string;
  photoUrl: string;
  onClick: () => void;
}

export const ListeningCard: React.FC<ListeningCardProps> = ({
  title,
  quote,
  author,
  duration,
  photoUrl,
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
            alt={title}
            className="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300"
            fallbackTitle={title}
            fallbackCategory="Khoảng lặng lắng nghe"
            useLocalFallback={true}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#292527]/60 via-transparent to-transparent flex items-end p-3.5">
            {/* Subtle waveform representation */}
            <div className="flex items-center gap-1">
              <span className="w-1 h-3 bg-white/80 rounded-full" />
              <span className="w-1 h-5 bg-white rounded-full animate-pulse" />
              <span className="w-1 h-2 bg-white/70 rounded-full" />
              <span className="w-1 h-4 bg-white/90 rounded-full" />
              <span className="w-1 h-2.5 bg-white/60 rounded-full" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#777174] mb-2 font-medium">
          <span className="text-[#292527] uppercase tracking-wider text-[11px]">
            Lắng nghe sâu
          </span>
          {duration && (
            <>
              <span aria-hidden="true">·</span>
              <span>{duration}</span>
            </>
          )}
        </div>

        <h3 className="text-[18px] font-semibold text-[#292527] leading-[1.3] group-hover:text-[#292527] line-clamp-2">
          {title}
        </h3>

        {quote && (
          <div className="p-3 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] mt-3 flex items-start gap-2 text-xs text-[#292527] leading-relaxed italic font-serif">
            <Quote size={13} className="text-[#E8AAB7] shrink-0 mt-0.5" />
            <span className="line-clamp-2">"{quote}"</span>
          </div>
        )}
      </div>

      <div className="pt-4 mt-4 border-t border-[#F0E6E8] flex items-center justify-between text-xs text-[#777174]">
        <span>{author || 'Khoảnh khắc tĩnh lặng'}</span>
        <span className="font-medium text-[#292527] flex items-center gap-1 group-hover:text-[#E8AAB7] group-hover:translate-x-1 transition-all">
          <Headphones size={13} />
          <span>Lắng nghe</span>
        </span>
      </div>
    </div>
  );
};
