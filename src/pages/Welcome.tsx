import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AIAvatar } from '../components/AI/AIAvatar';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

interface WelcomeProps {
  onStart: () => void;
}

export const Welcome: React.FC<WelcomeProps> = ({ onStart }) => {
  const { user, saveUserProfile } = useApp();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [step, setStep] = useState<'input' | 'mentorWelcome'>(user ? 'mentorWelcome' : 'input');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveUserProfile(name, bio);
    setStep('mentorWelcome');
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 font-sans bg-[#FFFDFD]">
      <div className="max-w-xl w-full">
        {step === 'input' ? (
          <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-10 shadow-[0_2px_14px_rgba(41,37,39,0.02)] border border-[#F0E6E8] animate-in fade-in zoom-in-95 duration-300">
            <div className="w-12 h-12 rounded-xl bg-[#FFFDFD] border border-[#F0E6E8] text-[#E8AAB7] flex items-center justify-center mb-6 shadow-xs">
              <Sparkles size={22} />
            </div>

            <h1 className="font-serif font-medium text-3xl sm:text-4xl text-[#292527] tracking-tight mb-2">
              Chào bạn 👋
            </h1>
            <p className="text-[#777174] text-xs sm:text-sm mb-6 leading-relaxed">
              Trước khi bắt đầu hành trình khám phá và phản tư giá trị sống, hãy cho chúng mình biết một chút về bạn nhé.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#292527] uppercase tracking-wider mb-1.5">
                  Tên của bạn <span className="text-[#E8AAB7]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nhập tên bạn muốn dùng trong app..."
                  className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-[#292527] placeholder-[#777174] text-sm focus:outline-none focus:border-[#E8AAB7] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#292527] uppercase tracking-wider mb-1.5">
                  Giới thiệu bản thân <span className="text-[#777174] font-normal lowercase">(không bắt buộc)</span>
                </label>
                <textarea
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Mong muốn hoặc điều bạn quan tâm khi rèn luyện các giá trị sống..."
                  className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-[#292527] placeholder-[#777174] text-sm focus:outline-none focus:border-[#E8AAB7] transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!name.trim()}
                  className="w-full py-3.5 px-6 bg-[#E8AAB7] hover:opacity-90 text-[#292527] font-medium rounded-xl text-xs sm:text-sm shadow-xs transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 active:scale-95"
                >
                  <span>Đồng ý & Bắt đầu</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </form>

            <div className="mt-8 pt-6 border-t border-[#F0E6E8] grid grid-cols-2 gap-3 text-xs text-[#777174]">
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 size={14} className="text-[#E8AAB7]" />
                <span>Không cần tài khoản</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <CheckCircle2 size={14} className="text-[#E8AAB7]" />
                <span>Lưu trữ trên máy của bạn</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-10 shadow-[0_2px_14px_rgba(41,37,39,0.02)] border border-[#F0E6E8] text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
            <div className="flex justify-center">
              <AIAvatar size="xl" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-medium text-[#777174] uppercase tracking-wider">
                Mây gửi lời chào
              </span>
              <h2 className="font-serif font-medium text-2xl sm:text-3xl text-[#292527] tracking-tight">
                Rất vui được đồng hành cùng {name || user?.name}!
              </h2>
              <p className="text-xs sm:text-sm text-[#777174] leading-relaxed max-w-md mx-auto">
                Hành trình 12 Giá Trị là không gian để bạn quan sát hành vi, thử thách góc nhìn qua các tình huống thực tiễn và thu thập những mảnh ghép hoàn thiện bức tranh lớn.
              </p>
            </div>

            <div className="p-4 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] text-xs text-[#292527] italic font-serif leading-relaxed">
              &ldquo;Mỗi ngày là một khoảng dừng nhỏ để lắng nghe chính mình.&rdquo;
            </div>

            <div className="pt-2">
              <button
                onClick={onStart}
                className="w-full py-3.5 px-6 bg-[#292527] hover:bg-black text-white font-medium rounded-xl text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Bước vào Tổng quan 12 Giá Trị</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
