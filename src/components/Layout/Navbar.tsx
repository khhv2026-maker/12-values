import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Flame,
  Info,
  Play,
  RotateCcw,
  MessageCircle,
  ChevronDown,
  Compass,
  User as UserIcon,
  HelpCircle,
  Menu,
  X
} from 'lucide-react';
import { ProjectInfoModal } from '../Common/ProjectInfoModal';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate }) => {
  const { user, streak, openMentor, startDemo, resetAllData, isDemoActive } = useApp();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProjectInfoOpen, setIsProjectInfoOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  // Exact navigation order requested:
  // 1. 12 Giá trị (/lessons)
  // 2. Thực hành (/practice)
  // 3. Hành trình (/collection)
  // 4. Tranh biện (/debate)
  // 5. Lắng nghe (/listening)
  // 6. Media & Podcast (/media)
  // 7. Thêm
  const mainNavItems = [
    { path: '/lessons', label: '12 Giá trị' },
    { path: '/practice', label: 'Thực hành' },
    { path: '/collection', label: 'Hành trình' },
    { path: '/debate', label: 'Tranh biện' },
    { path: '/listening', label: 'Lắng nghe' },
    { path: '/media', label: 'Media & Podcast' }
  ];

  // Secondary items inside "Thêm"
  const moreNavItems = [
    { path: '/home', label: 'Tổng quan (Trang chủ)', icon: Compass },
    { path: '/profile', label: 'Hồ sơ phản tư & Thói quen', icon: UserIcon },
    { path: '/support', label: 'Hỗ trợ & Góp ý cho dự án', icon: HelpCircle }
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (path: string) => {
    setIsMoreOpen(false);
    setIsMobileMenuOpen(false);
    onNavigate(path);
  };

  const isMoreActive = ['/home', '/profile', '/support'].includes(currentPath);

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#FFFFFF]/90 backdrop-blur-md border-b border-[#F0E6E8] select-none font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4">
          {/* ZONE 1: BRAND LOGO (LEFT) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleNav(user ? '/home' : '/welcome')}
              className="flex items-center gap-2.5 cursor-pointer text-left group border-none bg-transparent p-0"
              title="12 Giá trị - Về trang chủ"
            >
              <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#F0E6E8] group-hover:border-[#E8AAB7] text-[#292527] flex items-center justify-center font-serif font-medium text-sm transition-colors">
                12
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif font-medium text-base tracking-tight text-[#292527] leading-tight">
                    12 GIÁ TRỊ
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E8AAB7]" />
                </div>
                <span className="text-[10px] font-medium text-[#777174] uppercase tracking-widest">
                  Khoa học hành vi
                </span>
              </div>
            </button>
          </div>

          {/* ZONE 2: TOP NAVIGATION LINKS (CENTER - DESKTOP) */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {mainNavItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => handleNav(item.path)}
                  className={`text-[14px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap py-1 border-b-2 ${
                    isActive
                      ? 'border-[#E8AAB7] text-[#292527]'
                      : 'border-transparent text-[#777174] hover:text-[#292527]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Mục "Thêm" Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setIsMoreOpen(!isMoreOpen)}
                className={`text-[14px] font-medium transition-all duration-200 cursor-pointer flex items-center gap-1.5 whitespace-nowrap py-1 border-b-2 ${
                  isMoreActive || isMoreOpen
                    ? 'border-[#E8AAB7] text-[#292527]'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                <span>Thêm</span>
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${isMoreOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {/* Dropdown Menu */}
              {isMoreOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-[#FFFFFF] rounded-xl p-2 border border-[#F0E6E8] shadow-[0_8px_30px_rgba(41,37,39,0.06)] z-50 animate-in fade-in zoom-in-95 duration-150 space-y-1">
                  {moreNavItems.map((mItem) => {
                    const Icon = mItem.icon;
                    const isActive = currentPath === mItem.path;
                    return (
                      <button
                        key={mItem.path}
                        onClick={() => handleNav(mItem.path)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer text-left ${
                          isActive
                            ? 'text-[#292527] bg-[#FFFDFD] border-l-2 border-[#E8AAB7]'
                            : 'text-[#777174] hover:text-[#292527] hover:bg-[#FFFDFD]'
                        }`}
                      >
                        <Icon size={14} className={isActive ? 'text-[#E8AAB7]' : 'text-[#777174]'} />
                        <span>{mItem.label}</span>
                      </button>
                    );
                  })}

                  <div className="pt-2 mt-1 border-t border-[#F0E6E8] px-2 flex items-center justify-between text-[11px]">
                    <button
                      onClick={() => {
                        setIsMoreOpen(false);
                        setIsProjectInfoOpen(true);
                      }}
                      className="flex items-center gap-1 text-[#777174] hover:text-[#292527] p-1 cursor-pointer"
                    >
                      <Info size={13} />
                      <span>Về dự án</span>
                    </button>

                    {!isDemoActive ? (
                      <button
                        onClick={() => {
                          startDemo();
                          setIsMoreOpen(false);
                        }}
                        className="flex items-center gap-1 text-[#292527] hover:text-[#E8AAB7] font-medium p-1 cursor-pointer"
                      >
                        <Play size={11} />
                        <span>Chạy Demo</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          resetAllData();
                          setIsMoreOpen(false);
                        }}
                        className="flex items-center gap-1 text-[#777174] hover:text-[#292527] font-medium p-1 cursor-pointer"
                      >
                        <RotateCcw size={11} />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* ZONE 3: ACTIONS (RIGHT) - STREAK BADGE, HỎI MÂY BUTTON, AVATAR CIRCLE */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Streak Counter: Small Subtle Badge with selective pink icon */}
            {user && (
              <button
                onClick={() => handleNav('/profile')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#F0E6E8] text-xs font-medium text-[#292527] hover:border-[#E8AAB7] transition-colors cursor-pointer"
                title={`${streak} ngày phản tư liên tiếp`}
              >
                <Flame size={13} className="text-[#E8AAB7] fill-[#E8AAB7]" />
                <span className="tabular-nums">{streak} ngày</span>
              </button>
            )}

            {/* Special CTA: Hỏi Mây Button (Selective Pink Accent) */}
            <button
              onClick={() => openMentor()}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#E8AAB7] hover:opacity-90 text-[#292527] rounded-full text-xs font-medium transition-opacity shadow-xs cursor-pointer active:scale-95"
              aria-label="Mở Mây AI Mentor"
            >
              <MessageCircle size={13} className="text-[#292527]" />
              <span className="hidden sm:inline">Hỏi Mây</span>
            </button>

            {/* User Avatar Circle */}
            {user ? (
              <button
                onClick={() => handleNav('/profile')}
                className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#F0E6E8] text-[#292527] font-medium text-xs flex items-center justify-center hover:border-[#E8AAB7] transition-colors cursor-pointer"
                title={`Hồ sơ: ${user.name}`}
              >
                {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </button>
            ) : (
              <button
                onClick={() => handleNav('/welcome')}
                className="px-3.5 py-1.5 bg-[#292527] text-white rounded-lg text-xs font-medium hover:bg-black transition-colors cursor-pointer"
              >
                Bắt đầu
              </button>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-[#292527] hover:bg-[#FFFDFD] rounded-lg transition-colors cursor-pointer"
              aria-label="Mở menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MOBILE HORIZONTAL NAVIGATION SCROLL BAR */}
        <div className="lg:hidden border-t border-[#F0E6E8] px-3 py-2 overflow-x-auto flex items-center gap-3 no-scrollbar bg-[#FFFFFF]">
          {mainNavItems.map((item) => {
            const isActive = currentPath === item.path;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                className={`text-xs whitespace-nowrap pb-1 border-b-2 cursor-pointer transition-colors ${
                  isActive
                    ? 'border-[#E8AAB7] text-[#292527] font-medium'
                    : 'border-transparent text-[#777174] hover:text-[#292527]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-xs whitespace-nowrap text-[#777174] hover:text-[#292527] font-medium cursor-pointer"
          >
            Thêm...
          </button>
        </div>

        {/* MOBILE SLIDE-DOWN DRAWER */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[108px] z-50 bg-[#FFFFFF]/98 backdrop-blur-lg border-b border-[#F0E6E8] p-5 shadow-xl space-y-4 animate-in slide-in-from-top-4 duration-200">
            <div className="space-y-1">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#777174] px-2 block mb-1">
                Điều hướng chính
              </span>
              {mainNavItems.map((item) => {
                const isActive = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNav(item.path)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors text-left ${
                      isActive
                        ? 'text-[#292527] bg-[#FFFDFD] font-medium border-l-2 border-[#E8AAB7]'
                        : 'text-[#777174] hover:text-[#292527]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#F0E6E8] space-y-1">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#777174] px-2 block mb-1">
                Mục mở rộng
              </span>
              {moreNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentPath === item.path;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNav(item.path)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors text-left ${
                      isActive
                        ? 'text-[#292527] bg-[#FFFDFD] font-medium border-l-2 border-[#E8AAB7]'
                        : 'text-[#777174] hover:text-[#292527]'
                    }`}
                  >
                    <Icon size={14} className={isActive ? 'text-[#E8AAB7]' : 'text-[#777174]'} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#F0E6E8] flex items-center justify-between text-xs">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsProjectInfoOpen(true);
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
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] rounded-lg font-medium cursor-pointer"
                >
                  <Play size={12} />
                  <span>Chạy Demo</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    resetAllData();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1 px-3 py-1.5 bg-[#FFFDFD] border border-[#F0E6E8] text-[#292527] rounded-lg font-medium cursor-pointer"
                >
                  <RotateCcw size={12} />
                  <span>Reset Demo</span>
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      <ProjectInfoModal
        isOpen={isProjectInfoOpen}
        onClose={() => setIsProjectInfoOpen(false)}
      />
    </>
  );
};
