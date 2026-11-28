import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Compass,
  BookOpen,
  CheckCircle2,
  Tv,
  Puzzle,
  MessageCircle,
  MoreHorizontal,
  X,
  Sparkles,
  Info,
  Award,
  HelpCircle,
  Play,
  RotateCcw
} from 'lucide-react';
import { AIAvatar } from '../AI/AIAvatar';

interface MobileNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenInfo: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentPath, onNavigate, onOpenInfo }) => {
  const { openMentor, isDemoActive, startDemo, resetAllData } = useApp();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const mainTabs = [
    { path: '/home', label: 'Tổng quan', icon: Compass },
    { path: '/lessons', label: '12 Giá trị', icon: BookOpen },
    { path: '/practice', label: 'Thực hành', icon: CheckCircle2 },
    { path: '/media', label: 'Media', icon: Tv },
  ];

  const moreTabs = [
    { path: '/debate', label: 'Tranh biện', icon: MessageCircle },
    { path: '/listening', label: 'Lắng nghe', icon: Sparkles },
    { path: '/collection', label: 'Hành trình', icon: Puzzle },
    { path: '/profile', label: 'Hồ sơ', icon: Award },
    { path: '/support', label: 'Góp ý', icon: HelpCircle },
  ];

  const handleNav = (path: string) => {
    setIsMoreOpen(false);
    onNavigate(path);
  };

  return (
    <>
      {/* Floating Mentor Button */}
      <div className="fixed bottom-20 right-4 z-40">
        <button
          onClick={() => openMentor()}
          className="w-12 h-12 rounded-full bg-[#FFFFFF] text-[#292527] flex items-center justify-center shadow-lg border border-[#F0E6E8] active:scale-95 transition-transform"
          aria-label="Hỏi Mây Mentor"
        >
          <AIAvatar size="sm" />
        </button>
      </div>

      {/* Bottom Nav Bar */}
      <nav className="fixed bottom-0 inset-x-0 bg-[#FFFFFF] border-t border-[#F0E6E8] px-2 py-2 flex items-center justify-around z-40 select-none shadow-md font-sans">
        {mainTabs.map((item) => {
          const Icon = item.icon;
          const isActive = currentPath === item.path;
          return (
            <button
              key={item.path}
              onClick={() => handleNav(item.path)}
              className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors cursor-pointer"
            >
              <div
                className={`p-1.5 rounded-xl transition-all ${
                  isActive
                    ? 'bg-[#E8AAB7] text-[#292527]'
                    : 'text-[#777174]'
                }`}
              >
                <Icon size={18} />
              </div>
              <span
                className={`text-[10px] font-medium ${
                  isActive ? 'text-[#292527]' : 'text-[#777174]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        <button
          onClick={() => setIsMoreOpen(true)}
          className="flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-colors cursor-pointer"
        >
          <div className="p-1.5 rounded-xl text-[#777174] hover:bg-[#FFFDFD]">
            <MoreHorizontal size={18} />
          </div>
          <span className="text-[10px] font-medium text-[#777174]">
            Thêm
          </span>
        </button>
      </nav>

      {/* More Modal Drawer */}
      {isMoreOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/40 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
          <div
            className="fixed inset-0"
            onClick={() => setIsMoreOpen(false)}
          />
          <div className="relative bg-[#FFFFFF] rounded-t-3xl border-t border-[#F0E6E8] p-5 pb-8 space-y-4 max-h-[80vh] overflow-y-auto z-10 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#F0E6E8]">
              <span className="font-semibold text-sm text-[#292527]">Khám phá thêm</span>
              <button
                onClick={() => setIsMoreOpen(false)}
                className="p-1 text-[#777174] hover:text-[#292527] rounded-lg cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {moreTabs.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNav(item.path)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-[#FFFDFD] text-[#292527] border-[#E8AAB7] font-semibold'
                        : 'bg-[#FFFFFF] text-[#292527] border-[#F0E6E8] hover:border-[#E8AAB7]'
                    }`}
                  >
                    <Icon size={18} className={isActive ? 'text-[#E8AAB7]' : 'text-[#777174]'} />
                    <span className="text-xs font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#F0E6E8] flex items-center justify-between text-xs">
              <button
                onClick={() => {
                  setIsMoreOpen(false);
                  onOpenInfo();
                }}
                className="flex items-center gap-1.5 text-[#777174] hover:text-[#292527] font-medium p-1 cursor-pointer"
              >
                <Info size={14} />
                <span>Về dự án</span>
              </button>

              {!isDemoActive ? (
                <button
                  onClick={() => {
                    startDemo();
                    setIsMoreOpen(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#292527] hover:bg-black text-white rounded-lg font-medium cursor-pointer"
                >
                  <Play size={12} />
                  <span>Chạy Demo</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    resetAllData();
                    setIsMoreOpen(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] rounded-lg font-medium cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Reset dữ liệu</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
