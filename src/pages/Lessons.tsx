import React, { useState } from 'react';
import { VALUES_DATA } from '../data/values';
import { LivingValue } from '../types';
import { useApp } from '../context/AppContext';
import { APP_PHOTOS } from '../data/photos';
import { SafeImage } from '../components/Common/SafeImage';
import {
  Search,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { LessonDetailModal } from './LessonDetailModal';

interface LessonsProps {
  onNavigateToPractice?: (situationId?: string) => void;
}

export const Lessons: React.FC<LessonsProps> = ({ onNavigateToPractice }) => {
  const { user } = useApp();
  const [search, setSearch] = useState('');
  const [activeValue, setActiveValue] = useState<LivingValue | null>(null);

  const completedList = user?.completedLessons || [];

  const filteredValues = VALUES_DATA.filter((val) => {
    const matchesSearch =
      val.name.toLowerCase().includes(search.toLowerCase()) ||
      val.shortDescription.toLowerCase().includes(search.toLowerCase()) ||
      val.englishName.toLowerCase().includes(search.toLowerCase());
    return matchesSearch;
  });

  // Editorial grid layout spans based on index (varied visual rhythm)
  const getGridSpan = (index: number) => {
    switch (index % 12) {
      case 0:
        return 'md:col-span-8'; // Large featured
      case 1:
        return 'md:col-span-4';
      case 2:
        return 'md:col-span-4';
      case 3:
        return 'md:col-span-4';
      case 4:
        return 'md:col-span-4';
      case 5:
        return 'md:col-span-6';
      case 6:
        return 'md:col-span-6';
      case 7:
        return 'md:col-span-4';
      case 8:
        return 'md:col-span-8'; // Second featured highlight
      case 9:
        return 'md:col-span-4';
      case 10:
        return 'md:col-span-4';
      case 11:
        return 'md:col-span-4';
      default:
        return 'md:col-span-4';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 animate-in fade-in duration-300 font-sans">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
          <span className="text-xs uppercase tracking-widest text-[#777174] font-medium">
            Kho tàng nhận thức
          </span>
        </div>
        <h1 className="font-serif font-medium text-3xl sm:text-4xl md:text-5xl text-[#292527] tracking-tight leading-[1.1]">
          12 Giá trị sống
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#777174] font-normal leading-relaxed">
          Mỗi giá trị là một chiếc la bàn soi chiếu hành vi. Khám phá định nghĩa, biểu hiện thực tế trong đời sống và các câu hỏi phản tư không phán xét.
        </p>

        {/* Search bar */}
        <div className="pt-4 relative max-w-md mx-auto">
          <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#777174]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm giá trị sống (Yêu thương, Trung thực...)..."
            className="w-full pl-11 pr-4 py-3 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-sm text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] shadow-xs transition-all"
          />
        </div>
      </div>

      {/* Editorial Grid: Asymmetric sizes, pure white surfaces, subtle borders */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {filteredValues.map((val) => {
          const originalIndex = VALUES_DATA.findIndex((v) => v.id === val.id);
          const orderNumber = String(originalIndex + 1).padStart(2, '0');
          const isDone = completedList.includes(val.id as any);
          const photoUrl = APP_PHOTOS.values[val.id] || APP_PHOTOS.editorial.readingReflection;
          const spanClass = getGridSpan(originalIndex);
          const isLarge = spanClass === 'md:col-span-8';

          return (
            <div
              key={val.id}
              onClick={() => setActiveValue(val)}
              className={`${spanClass} bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] p-6 sm:p-7 shadow-[0_2px_14px_rgba(41,37,39,0.02)] cursor-pointer group flex flex-col justify-between hover:border-[#E8AAB7] hover:shadow-[0_6px_24px_rgba(41,37,39,0.04)] transition-all duration-300`}
            >
              <div>
                {/* Visual Image container with 16:10 ratio */}
                <div
                  className={`w-full rounded-xl overflow-hidden mb-5 border border-[#F0E6E8] relative bg-[#FFFDFD] ${
                    isLarge ? 'aspect-[16/9]' : 'aspect-[16/10]'
                  }`}
                >
                  <SafeImage
                    src={photoUrl}
                    alt={val.name}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.025] transition-transform duration-300"
                    fallbackTitle={val.name}
                    fallbackCategory="Giá trị sống"
                    useLocalFallback={true}
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#FFFFFF]/95 text-[#292527] border border-[#F0E6E8] shadow-xs">
                      #{orderNumber}
                    </span>
                    <span className="text-[11px] font-medium text-[#292527] bg-[#FFFFFF]/95 px-2.5 py-0.5 rounded-md border border-[#F0E6E8]">
                      {val.englishName}
                    </span>
                  </div>

                  {isDone && (
                    <div className="absolute top-3 right-3 bg-[#FFFFFF]/95 text-[#292527] px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-xs border border-[#F0E6E8]">
                      <CheckCircle2 size={13} className="text-[#E8AAB7]" />
                      <span>Đã phản tư</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-[#777174]">
                    <span>{val.studentExamples?.length || 2} tình huống thực tiễn</span>
                    <span aria-hidden="true">·</span>
                    <span>12 câu hỏi tự vấn</span>
                  </div>

                  <h3
                    className={`font-serif font-medium text-[#292527] leading-[1.25] ${
                      isLarge ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                    }`}
                  >
                    {val.name}
                  </h3>

                  <p className="text-[14px] text-[#777174] font-normal leading-[1.6]">
                    {val.shortDescription}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="pt-4 mt-5 border-t border-[#F0E6E8] flex items-center justify-between text-xs text-[#777174]">
                <span className="font-normal">Bấm để xem chi tiết</span>
                <span className="font-medium text-[#292527] flex items-center gap-1 group-hover:text-[#E8AAB7] group-hover:translate-x-1 transition-all">
                  <span>Khám phá</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal chi tiết bài học */}
      {activeValue && (
        <LessonDetailModal
          value={activeValue}
          isExpandedView={true}
          onClose={() => setActiveValue(null)}
          onNavigateToPractice={(sitId) => {
            setActiveValue(null);
            if (onNavigateToPractice) onNavigateToPractice(sitId);
          }}
        />
      )}
    </div>
  );
};
