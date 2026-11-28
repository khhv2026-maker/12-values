import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SITUATIONS_DATA } from '../data/situations';
import { VALUES_DATA } from '../data/values';
import { APP_PHOTOS } from '../data/photos';
import { LivingValue } from '../types';
import { SafeImage } from '../components/Common/SafeImage';
import { SectionHeader } from '../components/Editorial/SectionHeader';
import { ValueCard } from '../components/Editorial/ValueCard';
import { LessonDetailModal } from './LessonDetailModal';
import {
  Flame,
  Puzzle,
  Headphones,
  ArrowRight,
  MessageCircle,
  Quote
} from 'lucide-react';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { streak, pieces, openMentor, user } = useApp();
  const [activeValue, setActiveValue] = useState<LivingValue | null>(null);

  const todaySituation = SITUATIONS_DATA[0];
  const puzzlePercent = Math.round((pieces.length / 12) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-14 space-y-16 sm:space-y-20 lg:space-y-24 animate-in fade-in duration-300 font-sans">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION: CLEAN WHITE CANVAS + EDITORIAL CONTRAST */}
      {/* ========================================================================= */}
      <section className="relative pt-4 sm:pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
          {/* Left: Editorial Headline & Actions */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#777174]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
              <span className="uppercase tracking-widest text-[11px]">
                Khoa học Hành vi & Giá trị sống
              </span>
            </div>

            {/* Typography Scale: Playfair Display 500 normal & 400 italic */}
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] xl:text-[64px] text-[#292527] leading-[1.12] tracking-[-0.025em]">
              <span className="font-serif font-medium block">
                Hiểu mình,
              </span>
              <span className="font-serif font-medium block">
                Hiểu người,
              </span>
              <span className="font-serif font-normal italic text-[#E8AAB7] block mt-1">
                Chọn cách sống.
              </span>
            </h1>

            {/* Body: DM Sans 400 */}
            <p className="text-[#777174] text-[16px] sm:text-[17px] font-normal leading-[1.65] max-w-lg">
              Một không gian giáo dục nhân bản và rèn luyện nhận thức không phán xét. Cùng người trẻ đối thoại, lắng nghe và thấu hiểu 12 giá trị sống qua những tình huống thực tế và thanh âm chiêm nghiệm.
            </p>

            {/* Button System: Clean Charcoal + White Outline */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate('/practice')}
                className="py-3.5 px-6 bg-[#292527] hover:bg-black text-white font-medium rounded-xl text-sm transition-all flex items-center gap-2 cursor-pointer active:scale-95 shadow-xs"
              >
                <span>Bắt đầu thực hành hôm nay</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('/media')}
                className="py-3.5 px-5 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] font-medium rounded-xl text-sm transition-all flex items-center gap-2 cursor-pointer"
              >
                <Headphones size={16} className="text-[#777174]" />
                <span>Media & Podcast</span>
              </button>
            </div>

            {/* Stat Rhythm: Pure White Surfaces with hairline borders */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#F0E6E8]">
              {/* Thói quen / Streak */}
              <div
                onClick={() => onNavigate('/profile')}
                className="flex items-center gap-3.5 p-4 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] hover:border-[#E8AAB7] transition-all cursor-pointer group shadow-[0_2px_14px_rgba(41,37,39,0.02)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] flex items-center justify-center text-[#E8AAB7]">
                  <Flame size={18} className="fill-[#E8AAB7]" />
                </div>
                <div>
                  <span className="text-[12px] font-medium text-[#777174] block">Thói quen</span>
                  <span className="text-base font-semibold text-[#292527] tabular-nums">
                    {streak} ngày liên tiếp
                  </span>
                </div>
              </div>

              {/* Bức tranh lớn */}
              <div
                onClick={() => onNavigate('/collection')}
                className="flex items-center gap-3.5 p-4 bg-[#FFFFFF] rounded-2xl border border-[#F0E6E8] hover:border-[#E8AAB7] transition-all cursor-pointer group shadow-[0_2px_14px_rgba(41,37,39,0.02)]"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] flex items-center justify-center text-[#292527]">
                  <Puzzle size={18} />
                </div>
                <div>
                  <span className="text-[12px] font-medium text-[#777174] block">Hành trình</span>
                  <span className="text-base font-semibold text-[#292527] tabular-nums">
                    {pieces.length} / 12 mảnh ghép
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Asymmetric Collage of Authentic Editorial & Documentary Photography */}
          <div className="lg:col-span-6 relative">
            <div className="relative w-full max-w-md mx-auto aspect-[4/3] sm:aspect-square">
              {/* Main Center Photo */}
              <div className="absolute inset-x-6 inset-y-4 rounded-2xl overflow-hidden shadow-[0_4px_24px_rgba(41,37,39,0.06)] border-4 border-[#FFFFFF] bg-[#FFFDFD] z-10 editorial-card">
                <SafeImage
                  src={APP_PHOTOS.editorial.gardenCourtyard}
                  alt="Không gian vườn yên tĩnh và ánh sáng tự nhiên"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Không gian thiên nhiên tĩnh tại"
                  fallbackCategory="Thiên nhiên"
                  useLocalFallback={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#292527]/80 via-transparent to-transparent flex items-end p-5">
                  <p className="text-white text-xs font-normal leading-relaxed font-serif italic">
                    Không gian mở để người trẻ tự do suy ngẫm và phát triển
                  </p>
                </div>
              </div>

              {/* Overlapping Photo 1 */}
              <div className="absolute -top-3 -left-2 w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden shadow-md border-4 border-[#FFFFFF] bg-[#FFFDFD] z-20 editorial-card">
                <SafeImage
                  src={APP_PHOTOS.editorial.readingReflection}
                  alt="Khoảnh khắc lắng đọng cùng cuốn sách và trà ấm"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Lắng đọng suy ngẫm"
                  fallbackCategory="Chiêm nghiệm"
                  useLocalFallback={true}
                />
              </div>

              {/* Overlapping Photo 2 */}
              <div className="absolute -bottom-4 -right-2 w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden shadow-md border-4 border-[#FFFFFF] bg-[#FFFDFD] z-20 editorial-card">
                <SafeImage
                  src={APP_PHOTOS.editorial.natureDialogue}
                  alt="Nhóm bạn trò chuyện chân thành dưới tán cây"
                  className="w-full h-full object-cover object-center"
                  fallbackTitle="Trò chuyện chân thành"
                  fallbackCategory="Đối thoại"
                  useLocalFallback={true}
                />
              </div>

              {/* Floating Journey badge */}
              <div className="absolute -bottom-2 left-4 z-30 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl px-3.5 py-2 shadow-sm flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
                <span className="text-[11px] font-medium text-[#292527] tabular-nums">
                  {puzzlePercent}% bức tranh lớn
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SECTION: "HÔM NAY" */}
      {/* ========================================================================= */}
      <section className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-10 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-6">
        <SectionHeader
          kicker="Góc nhìn hôm nay"
          title="Khoảng dừng trước khi phản ứng"
          description="Tình huống thực tế dành cho ngày hôm nay để bạn thực hành nhận diện cảm xúc."
          action={
            <button
              onClick={() => onNavigate('/practice')}
              className="px-4 py-2 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-xl text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Xem tất cả tình huống</span>
              <ArrowRight size={13} />
            </button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
          {/* Left: Documentary Situation Photo */}
          <div className="lg:col-span-5 aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden border border-[#F0E6E8] relative bg-[#FFFDFD]">
            <SafeImage
              src={APP_PHOTOS.situations[todaySituation.id] || APP_PHOTOS.editorial.natureDialogue}
              alt={todaySituation.title}
              className="w-full h-full object-cover object-center"
              fallbackTitle={todaySituation.title}
              fallbackCategory="Tình huống"
              useLocalFallback={true}
            />
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs px-2.5 py-1 rounded-full text-[11px] font-medium text-[#292527] border border-[#F0E6E8] shadow-xs">
              Tình huống thực tế #01
            </div>
          </div>

          {/* Right: Situation context and quick reflection prompt */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#777174]">
              <span className="font-medium text-[#292527] uppercase tracking-wider text-[11px]">
                {todaySituation.category || 'Tâm lý học đường'}
              </span>
              <span aria-hidden="true">·</span>
              <span>Thời gian phản tư: ~3 phút</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-[#292527] leading-snug">
              {todaySituation.title}
            </h3>

            <p className="text-[14px] sm:text-[15px] text-[#777174] font-normal leading-[1.6]">
              {todaySituation.context}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('/practice')}
                className="py-2.5 px-5 bg-[#E8AAB7] hover:opacity-90 text-[#292527] font-medium rounded-xl text-xs transition-opacity flex items-center gap-2 cursor-pointer shadow-xs active:scale-95"
              >
                <span>Bắt đầu phản tư tình huống này</span>
                <ArrowRight size={14} />
              </button>

              <button
                onClick={() => openMentor(todaySituation.title)}
                className="py-2.5 px-4 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] font-medium rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <MessageCircle size={14} className="text-[#E8AAB7]" />
                <span>Hỏi Mây về tình huống này</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. SECTION: 12 LIVING VALUES PREVIEW */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <SectionHeader
          kicker="Khoa học nhân bản"
          title="12 Giá Trị Sống"
          description="Nền tảng giúp bạn hiểu sâu về những giá trị cốt lõi điều hướng nhận thức và hành vi hàng ngày."
          action={
            <button
              onClick={() => onNavigate('/lessons')}
              className="px-4 py-2 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-xl text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>Khám phá trọn bộ 12 giá trị</span>
              <ArrowRight size={13} />
            </button>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES_DATA.map((val, idx) => {
            const photoUrl = APP_PHOTOS.values[val.id] || APP_PHOTOS.editorial.readingReflection;
            const isCompleted = user?.completedLessons.includes(val.id);

            return (
              <ValueCard
                key={val.id}
                value={val}
                orderNumber={idx + 1}
                photoUrl={photoUrl}
                isCompleted={isCompleted}
                onClick={() => setActiveValue(val)}
              />
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. SECTION: EDITORIAL DAILY PERSPECTIVE / QUOTE BANNER */}
      {/* ========================================================================= */}
      <section className="bg-[#FFFFFF] rounded-2xl p-8 sm:p-12 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] relative overflow-hidden">
        <div className="max-w-3xl mx-auto text-center space-y-5 relative z-10">
          <div className="w-10 h-10 rounded-full bg-[#FFFDFD] border border-[#F0E6E8] text-[#E8AAB7] mx-auto flex items-center justify-center shadow-xs">
            <Quote size={17} />
          </div>

          <blockquote className="font-serif font-normal italic text-xl sm:text-2xl lg:text-[25px] text-[#292527] leading-relaxed tracking-tight">
            "Giữa kích thích và phản ứng luôn có một khoảng trống. Trong khoảng trống đó chính là sự tự do và năng lực chọn lựa của bạn."
          </blockquote>

          <cite className="block text-xs font-medium text-[#777174] uppercase tracking-widest not-italic">
            Viktor Frankl · Tâm lý học nhân văn
          </cite>
        </div>
      </section>

      {/* Lesson Detail Modal */}
      {activeValue && (
        <LessonDetailModal
          value={activeValue}
          onClose={() => setActiveValue(null)}
          onNavigateToPractice={(sitId) => {
            setActiveValue(null);
            onNavigate('/practice');
          }}
        />
      )}
    </div>
  );
};
