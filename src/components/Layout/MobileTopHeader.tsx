import React from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, MessageCircle } from 'lucide-react';

interface MobileTopHeaderProps {
  onNavigate: (path: string) => void;
}

export const MobileTopHeader: React.FC<MobileTopHeaderProps> = ({ onNavigate }) => {
  const { user, streak, openMentor } = useApp();

  return (
    <header className="md:hidden bg-[#FFFFFF] border-b border-[#F0E6E8] px-4 py-2.5 flex items-center justify-between sticky top-0 z-30 select-none font-sans">
      <button
        onClick={() => onNavigate(user ? '/home' : '/welcome')}
        className="flex items-center gap-2 cursor-pointer border-none bg-transparent p-0"
      >
        <div className="w-7 h-7 rounded-lg bg-[#E8AAB7] text-[#292527] flex items-center justify-center font-bold text-xs">
          12
        </div>
        <span className="font-serif font-medium text-sm tracking-tight text-[#292527]">
          12 GIÁ TRỊ
        </span>
      </button>

      <div className="flex items-center gap-2">
        {user && (
          <button
            onClick={() => onNavigate('/profile')}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#F0E6E8] text-[11px] font-medium text-[#292527]"
          >
            <Flame size={12} className="text-[#E8AAB7] fill-[#E8AAB7]" />
            <span>{streak}</span>
          </button>
        )}

        <button
          onClick={() => openMentor()}
          className="flex items-center gap-1.5 px-3 py-1 bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-full text-xs font-medium cursor-pointer transition-opacity"
        >
          <MessageCircle size={12} />
          <span>Hỏi Mây</span>
        </button>

        {user && (
          <button
            onClick={() => onNavigate('/profile')}
            className="w-7 h-7 rounded-full bg-[#FFFDFD] text-[#292527] font-medium text-xs flex items-center justify-center border border-[#F0E6E8]"
          >
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </button>
        )}
      </div>
    </header>
  );
};
