import React from 'react';
import { useApp } from '../../context/AppContext';
import { Puzzle, ArrowRight, Award, CheckCircle2 } from 'lucide-react';

interface PieceRewardModalProps {
  onNavigateToCollection?: () => void;
}

export const PieceRewardModal: React.FC<PieceRewardModalProps> = ({ onNavigateToCollection }) => {
  const { newPieceUnlocked, clearNewPiece, pieces } = useApp();

  if (!newPieceUnlocked) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292527]/40 backdrop-blur-xs animate-in fade-in duration-300 font-sans">
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-[#F0E6E8] text-center relative overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Subtle accent icon */}
        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] mb-4 flex items-center justify-center shadow-xs">
          <Puzzle size={24} className="text-[#E8AAB7]" />
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFDFD] border border-[#F0E6E8] text-[#777174] text-xs font-medium mb-2">
          <Award size={13} className="text-[#E8AAB7]" />
          <span>Bạn vừa nhận được một mảnh ghép!</span>
        </div>

        <h3 className="font-serif font-medium text-2xl text-[#292527] mb-1">
          {newPieceUnlocked.title}
        </h3>
        <p className="text-xs font-medium text-[#777174] mb-4">
          Giá trị liên kết: <span className="text-[#292527] font-semibold">{newPieceUnlocked.associatedValue}</span>
        </p>

        {/* Quote Card */}
        <div className="bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl p-4 mb-5 text-[#292527] italic font-serif text-xs leading-relaxed">
          &ldquo;{newPieceUnlocked.quote}&rdquo;
        </div>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-medium text-[#777174] mb-1.5">
            <span>Tiến trình hành trình</span>
            <span className="text-[#292527] font-semibold tabular-nums">{pieces.length} / 12 mảnh ghép</span>
          </div>
          <div className="w-full bg-[#FFFDFD] border border-[#F0E6E8] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#E8AAB7] h-full rounded-full transition-all duration-700"
              style={{ width: `${Math.min(100, (pieces.length / 12) * 100)}%` }}
            />
          </div>
          {pieces.length >= 12 && (
            <p className="text-xs text-[#292527] font-medium mt-2 flex items-center justify-center gap-1">
              <CheckCircle2 size={13} className="text-[#E8AAB7]" />
              <span>Toàn bộ 12 mảnh ghép đã tỏa sáng!</span>
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={() => {
              clearNewPiece();
              if (onNavigateToCollection) onNavigateToCollection();
            }}
            className="flex-1 py-3 px-4 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
          >
            <span>Xem Hành trình</span>
            <ArrowRight size={14} />
          </button>
          <button
            onClick={clearNewPiece}
            className="py-3 px-4 bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] rounded-xl text-xs font-medium transition-all cursor-pointer"
          >
            Tiếp tục
          </button>
        </div>
      </div>
    </div>
  );
};
