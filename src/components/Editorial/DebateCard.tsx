import React from 'react';
import { SafeImage } from '../Common/SafeImage';
import { MessageSquare, Users, ArrowRight } from 'lucide-react';

interface DebateCardProps {
  title: string;
  topic: string;
  perspectives: string[];
  photoUrl: string;
  participantsCount?: number;
  onClick: () => void;
}

export const DebateCard: React.FC<DebateCardProps> = ({
  title,
  topic,
  perspectives,
  photoUrl,
  participantsCount = 4,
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
            fallbackCategory="Tranh biện phản biện"
            useLocalFallback={true}
          />
          <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs text-[#292527] px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 shadow-xs border border-[#F0E6E8]">
            <Users size={12} className="text-[#E8AAB7]" />
            <span>{participantsCount} góc nhìn</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#777174] mb-2 font-medium">
          <span className="text-[#292527] uppercase tracking-wider text-[11px]">
            {topic}
          </span>
          <span aria-hidden="true">·</span>
          <span>Đối thoại đa chiều</span>
        </div>

        <h3 className="text-[18px] font-semibold text-[#292527] leading-[1.3] group-hover:text-[#292527] line-clamp-2">
          {title}
        </h3>

        {/* Perspectives list */}
        <div className="mt-3 space-y-1.5 pt-1">
          {perspectives.slice(0, 2).map((p, idx) => (
            <div key={idx} className="flex items-center gap-2 text-xs text-[#777174]">
              <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? 'bg-[#E8AAB7]' : 'bg-[#292527]/30'}`} />
              <span className="line-clamp-1">{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 mt-4 border-t border-[#F0E6E8] flex items-center justify-between text-xs text-[#777174]">
        <span className="flex items-center gap-1">
          <MessageSquare size={13} className="text-[#777174]" />
          <span>Vào phòng đối thoại</span>
        </span>
        <span className="font-medium text-[#292527] flex items-center gap-1 group-hover:text-[#E8AAB7] group-hover:translate-x-1 transition-all">
          <span>Tham gia</span>
          <ArrowRight size={13} />
        </span>
      </div>
    </div>
  );
};
