import React from 'react';
import { LivingValue } from '../../types';
import { SafeImage } from '../Common/SafeImage';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface ValueCardProps {
  value: LivingValue;
  photoUrl: string;
  orderNumber?: string | number;
  isCompleted?: boolean;
  accentColor?: string;
  onClick: () => void;
}

export const ValueCard: React.FC<ValueCardProps> = ({
  value,
  photoUrl,
  orderNumber = '01',
  isCompleted = false,
  onClick
}) => {
  const formattedOrder = typeof orderNumber === 'number'
    ? String(orderNumber).padStart(2, '0')
    : orderNumber;

  return (
    <div
      onClick={onClick}
      className="bg-[#FFFFFF] rounded-2xl p-5 sm:p-6 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] cursor-pointer group flex flex-col justify-between transition-all duration-300 hover:border-[#E8AAB7] hover:shadow-[0_6px_24px_rgba(41,37,39,0.04)] font-sans"
    >
      <div>
        {/* Card Visual with 16:10 aspect ratio */}
        <div className="w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 border border-[#F0E6E8] relative bg-[#FFFDFD]">
          <SafeImage
            src={photoUrl}
            alt={value.name}
            className="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300"
            fallbackTitle={value.name}
            fallbackCategory="Giá trị sống"
            useLocalFallback={true}
          />
          {isCompleted && (
            <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs text-[#292527] px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 shadow-xs border border-[#F0E6E8]">
              <CheckCircle2 size={13} className="text-[#E8AAB7]" />
              <span>Đã hoàn thành</span>
            </div>
          )}
        </div>

        {/* Unboxed Metadata: Number & Category */}
        <div className="flex items-center gap-2 text-xs text-[#777174] mb-2 font-medium">
          <span className="text-[#292527]">
            #{formattedOrder}
          </span>
          <span aria-hidden="true">·</span>
          <span>12 Giá trị sống</span>
        </div>

        {/* Heading: Playfair Display 500 normal */}
        <h3 className="font-serif font-medium text-[22px] text-[#292527] tracking-tight leading-[1.25]">
          {value.name}
        </h3>

        {/* Short description: DM Sans 400 */}
        <p className="text-[14px] text-[#777174] font-normal mt-2 leading-[1.6]">
          {value.shortDescription}
        </p>
      </div>

      {/* Footer */}
      <div className="pt-4 mt-4 border-t border-[#F0E6E8] flex items-center justify-between text-xs text-[#777174]">
        <span>{value.studentExamples?.length || 2} góc nhìn thực tiễn</span>
        <span className="font-medium text-[#292527] flex items-center gap-1 group-hover:text-[#E8AAB7] group-hover:translate-x-1 transition-all">
          <span>Chiêm nghiệm</span>
          <ArrowRight size={13} />
        </span>
      </div>
    </div>
  );
};
