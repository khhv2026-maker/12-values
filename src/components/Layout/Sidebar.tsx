import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  BookOpen,
  CheckCircle2,
  Puzzle,
  Tv,
  MessageCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Info,
  Flame,
  Award,
  Play
} from 'lucide-react';
import { AIAvatar } from '../AI/AIAvatar';

interface SidebarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenInfo: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentPath, onNavigate, onOpenInfo }) => {
  const { user, streak, pieces, isDemoActive, startDemo, resetAllData, openMentor } = useApp();

  const navItems = [
    { path: '/home', label: 'Tổng quan', icon: Compass },
    { path: '/lessons', label: '12 Giá trị', icon: BookOpen },
    { path: '/practice', label: 'Thực hành', icon: CheckCircle2 },
    { path: '/debate', label: 'Tranh biện', icon: MessageCircle },
    { path: '/listening', label: 'Lắng nghe', icon: Sparkles },
    { path: '/media', label: 'Media & Podcast', icon: Tv },
    { path: '/collection', label: 'Hành trình', icon: Puzzle },
    { path: '/profile', label: 'Hồ sơ', icon: Award },
    { path: '/support', label: 'Hỗ trợ', icon: HelpCircle }
  ];

  return (
    <aside className="w-64 bg-[#FFFFFF] border-r border-[#F0E6E8] flex flex-col justify-between p-4 h-screen sticky top-0 font-sans select-none">
      <div className="space-y-6">
        <button
          onClick={() => onNavigate(user ? '/home' : '/welcome')}
          className="flex items-center gap-2.5 px-2 cursor-pointer text-left group border-none bg-transparent"
        >
          <div className="w-8 h-8 rounded-xl bg-[#E8AAB7] text-[#292527] flex items-center justify-center font-bold text-sm shadow-xs group-hover:scale-105 transition-transform">
            12
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-medium text-base tracking-tight text-[#292527] leading-tight">
              12 GIÁ TRỊ
            </span>
            <span className="text-[10px] font-medium text-[#777174] uppercase tracking-wider">
              Khoa học hành vi
            </span>
          </div>
        </button>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFFDFD] text-[#292527] border border-[#E8AAB7] font-semibold'
                    : 'text-[#777174] hover:text-[#292527] hover:bg-[#FFFDFD]'
                }`}
              >
                <Icon size={16} className={isActive ? 'text-[#E8AAB7]' : 'text-[#777174]'} />
                <span>{item.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="pt-4 border-t border-[#F0E6E8] space-y-3">
        <button
          onClick={() => openMentor()}
          className="w-full py-2 px-3 bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-xl text-xs font-medium transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95"
        >
          <AIAvatar size="sm" />
          <span>Hỏi Mây Mentor</span>
        </button>

        {user && (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <Flame size={14} className="text-[#E8AAB7] fill-[#E8AAB7]" />
              <span>{streak} ngày</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Puzzle size={14} className="text-[#777174]" />
              <span>{pieces.length}/12</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
