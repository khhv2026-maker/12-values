import React from 'react';
import { useApp } from '../context/AppContext';
import { PUZZLE_PIECES_DATA } from '../data/achievements';
import { VALUES_DATA } from '../data/values';
import { APP_PHOTOS } from '../data/photos';
import { SafeImage } from '../components/Common/SafeImage';
import { SectionHeader } from '../components/Editorial/SectionHeader';
import { JourneyTimeline } from '../components/Editorial/JourneyTimeline';
import {
  Sparkles,
  Lock,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface CollectionProps {
  onNavigateToPractice: () => void;
}

export const Collection: React.FC<CollectionProps> = ({ onNavigateToPractice }) => {
  const { pieces, user } = useApp();

  const totalPieces = PUZZLE_PIECES_DATA.length;
  const earnedCount = pieces.length;
  const isGrandCompleted = earnedCount >= 12;
  const reflections = user?.reflections || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-16 animate-in fade-in duration-300 font-sans">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase tracking-widest text-[#777174] font-medium">
          Hành trình & Bức tranh lớn
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-medium text-[#292527] tracking-tight leading-[1.1]">
          Bức tranh giá trị sống
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#777174] leading-relaxed font-normal">
          Không phải là bảng xếp hạng điểm số khô khan. Mỗi tình huống bạn phản tư sâu sắc sẽ thắp sáng một mảnh ghép tự nhiên, cùng hoàn thiện bức tranh nhân bản về cuộc sống.
        </p>
      </div>

      {/* Progress Canvas Card */}
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-medium text-[#777174] uppercase tracking-wider block mb-1">
              Tiến trình ghép tranh
            </span>
            <h3 className="text-2xl font-semibold text-[#292527]">
              {earnedCount} / {totalPieces} Mảnh Ghép
            </h3>
          </div>

          {earnedCount < 12 ? (
            <button
              onClick={onNavigateToPractice}
              className="py-2.5 px-5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium shadow-xs transition-all flex items-center gap-1.5 cursor-pointer self-start sm:self-center active:scale-95"
            >
              <span>Thực hành để nhận thêm mảnh ghép</span>
              <ArrowRight size={14} />
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FFFDFD] text-[#292527] border border-[#F0E6E8] rounded-full text-xs font-medium">
              <CheckCircle2 size={14} className="text-[#E8AAB7]" /> Toàn bộ bức tranh đã tỏa sáng!
            </span>
          )}
        </div>

        <div className="w-full bg-[#FFFDFD] border border-[#F0E6E8] h-2 rounded-full overflow-hidden">
          <div
            className="bg-[#E8AAB7] h-full rounded-full transition-all duration-700"
            style={{ width: `${(earnedCount / totalPieces) * 100}%` }}
          />
        </div>

        <p className="text-[12px] text-[#777174] font-medium">
          {isGrandCompleted
            ? '🎉 Chúc mừng bạn! Bạn đã hoàn thành hành trình phản tư trọn vẹn 12 giá trị.'
            : `Còn ${totalPieces - earnedCount} mảnh ghép nữa để hoàn thiện bức tranh lớn.`}
        </p>
      </div>

      {/* Visual Journey Timeline */}
      <section className="space-y-6 pt-4">
        <SectionHeader
          kicker="Nhật ký chuyển hóa"
          title="Dòng Thời Gian Phản Tư"
          description="Lưu lại từng mốc quan sát hành vi và những chuyển biến tâm lý chân thực của bạn qua thời gian."
        />

        <JourneyTimeline
          reflections={reflections}
          completedCount={earnedCount}
          onNavigateToPractice={onNavigateToPractice}
        />
      </section>

      {/* Grand Visual Mosaic: 12-Piece Photo-Mosaic Canvas */}
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-10 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#F0E6E8]">
          <div>
            <h3 className="text-lg font-semibold text-[#292527] flex items-center gap-2">
              <Sparkles size={16} className="text-[#E8AAB7]" />
              <span>12 Mảnh ghép thiên nhiên & con người</span>
            </h3>
            <p className="text-xs text-[#777174] font-normal">
              Mỗi mảnh ghép đại diện cho một nhận thức nhân văn được gieo mầm
            </p>
          </div>

          <span className="text-xs font-semibold text-[#292527] tabular-nums">
            {Math.round((earnedCount / totalPieces) * 100)}%
          </span>
        </div>

        {/* 12-Piece Mosaic Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {PUZZLE_PIECES_DATA.map((piece, idx) => {
            const isUnlocked = pieces.includes(piece.id);
            const valObj = VALUES_DATA[idx % VALUES_DATA.length];
            const photoUrl = valObj ? (APP_PHOTOS.values[valObj.id] || APP_PHOTOS.editorial.readingReflection) : APP_PHOTOS.editorial.readingReflection;
            const pieceNum = String(piece.id).padStart(2, '0');

            return (
              <div
                key={piece.id}
                className={`relative rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isUnlocked
                    ? 'border-[#F0E6E8] hover:border-[#E8AAB7] shadow-[0_2px_12px_rgba(41,37,39,0.03)] group hover:scale-[1.02]'
                    : 'border-[#F0E6E8] bg-[#FFFDFD]'
                }`}
              >
                <div className="aspect-[4/3] w-full relative">
                  {isUnlocked ? (
                    <>
                      <SafeImage
                        src={photoUrl}
                        alt={piece.title}
                        className="w-full h-full object-cover object-center"
                        fallbackTitle={piece.title}
                        fallbackCategory="Mảnh ghép"
                        useLocalFallback={true}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#292527]/80 via-transparent to-transparent flex flex-col justify-between p-3">
                        <span className="self-start text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#E8AAB7] text-[#292527] shadow-xs">
                          #{pieceNum}
                        </span>
                        <div>
                          <span className="text-white text-xs font-semibold block leading-tight">
                            {piece.title}
                          </span>
                          <span className="text-white/80 text-[10px] block mt-0.5">
                            {valObj?.name}
                          </span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-[#FFFDFD]">
                      <div className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#F0E6E8] flex items-center justify-center text-[#777174] mb-1.5 shadow-xs">
                        <Lock size={13} />
                      </div>
                      <span className="text-[10px] font-medium text-[#777174] uppercase tracking-wider block">
                        Mảnh #{pieceNum}
                      </span>
                      <span className="text-[11px] text-[#292527]/70 line-clamp-1 mt-0.5 font-medium">
                        {piece.title}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
