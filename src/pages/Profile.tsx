import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Flame,
  Puzzle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  RotateCcw
} from 'lucide-react';
import { SectionHeader } from '../components/Editorial/SectionHeader';

export const Profile: React.FC = () => {
  const { user, streak, pieces, resetAllData } = useApp();

  const reflections = user?.reflections || [];

  // Generate 14-day streak calendar visualization
  const pastDays = Array.from({ length: 14 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const dateStr = d.toISOString().split('T')[0];
    const isCompleted = user?.completedDates?.includes(dateStr);
    const dayLabel = `${d.getDate()}/${d.getMonth() + 1}`;
    return { dateStr, isCompleted, dayLabel };
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-10 animate-in fade-in duration-300 font-sans">
      {/* Profile Header */}
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-4 sm:gap-5">
          <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-[#FFFDFD] text-[#292527] flex items-center justify-center font-serif font-medium text-2xl sm:text-3xl shadow-xs border border-[#F0E6E8]">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl sm:text-3xl font-serif font-medium text-[#292527]">
                {user?.name || 'Hồ sơ người học'}
              </h1>
              <span className="text-[10px] font-medium bg-[#FFFDFD] text-[#292527] px-2.5 py-0.5 rounded-full border border-[#F0E6E8]">
                Phản tư hành vi
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#777174] max-w-lg mb-2">
              {user?.bio || 'Chưa cập nhật phần giới thiệu bản thân.'}
            </p>
            <span className="text-[11px] text-[#777174] flex items-center gap-1 font-medium">
              <Clock size={12} />
              Tham gia hành trình từ: {new Date(user?.joinedAt || Date.now()).toLocaleDateString('vi-VN')}
            </span>
          </div>
        </div>

        <button
          onClick={resetAllData}
          className="py-2 px-4 rounded-xl border border-[#F0E6E8] text-[#777174] hover:text-[#292527] hover:bg-[#FFFDFD] text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
        >
          <RotateCcw size={13} />
          <span>Đặt lại dữ liệu</span>
        </button>
      </div>

      {/* Stats Summary Grid: Clean White Cards with hairline borders */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] text-[#E8AAB7] flex items-center justify-center shrink-0 border border-[#F0E6E8]">
            <Flame size={18} className="fill-[#E8AAB7]" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-[#777174] uppercase">Thói quen</span>
            <div className="text-lg font-semibold text-[#292527] tabular-nums">
              {streak} ngày
            </div>
          </div>
        </div>

        <div className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] text-[#292527] flex items-center justify-center shrink-0 border border-[#F0E6E8]">
            <Puzzle size={18} className="text-[#E8AAB7]" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-[#777174] uppercase">Mảnh ghép</span>
            <div className="text-lg font-semibold text-[#292527] tabular-nums">
              {pieces.length} / 12
            </div>
          </div>
        </div>

        <div className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] text-[#292527] flex items-center justify-center shrink-0 border border-[#F0E6E8]">
            <BookOpen size={18} />
          </div>
          <div>
            <span className="text-[11px] font-medium text-[#777174] uppercase">12 Giá trị</span>
            <div className="text-lg font-semibold text-[#292527] tabular-nums">
              {user?.completedLessons.length || 0} / 12
            </div>
          </div>
        </div>

        <div className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FFFDFD] text-[#292527] flex items-center justify-center shrink-0 border border-[#F0E6E8]">
            <CheckCircle2 size={18} className="text-[#E8AAB7]" />
          </div>
          <div>
            <span className="text-[11px] font-medium text-[#777174] uppercase">Tình huống</span>
            <div className="text-lg font-semibold text-[#292527] tabular-nums">
              {reflections.length} đã phản tư
            </div>
          </div>
        </div>
      </div>

      {/* 14-Day Streak Calendar */}
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#F0E6E8]">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-[#777174]" />
            <h3 className="text-sm font-semibold text-[#292527] uppercase tracking-wider">
              Lịch rèn luyện phản tư (14 ngày gần nhất)
            </h3>
          </div>
          <span className="text-xs text-[#777174]">
            Mỗi ngày một góc nhìn
          </span>
        </div>

        <div className="grid grid-cols-7 sm:grid-cols-14 gap-2">
          {pastDays.map((d, idx) => (
            <div
              key={idx}
              className={`p-2.5 rounded-xl border text-center transition-all ${
                d.isCompleted
                  ? 'bg-[#FFFDFD] border-[#E8AAB7] text-[#292527] font-semibold'
                  : 'bg-[#FFFFFF] border-[#F0E6E8] text-[#777174]'
              }`}
              title={`${d.dateStr}: ${d.isCompleted ? 'Đã hoàn thành' : 'Chưa ghi nhận'}`}
            >
              <span className="text-[10px] block mb-1 font-medium">{d.dayLabel}</span>
              <div className="flex items-center justify-center">
                {d.isCompleted ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E8AAB7]" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#292527]/20" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reflection Journal History */}
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-[#F0E6E8]">
          <h3 className="text-sm font-semibold text-[#292527] uppercase tracking-wider">
            Nhật ký phản tư cá nhân ({reflections.length})
          </h3>
          <span className="text-xs text-[#777174]">
            Lưu giữ an toàn trên trình duyệt
          </span>
        </div>

        {reflections.length === 0 ? (
          <p className="text-center py-8 text-xs text-[#777174]">
            Bạn chưa thực hiện phản tư nào. Hãy ghé trang Thực hành để bắt đầu nhé!
          </p>
        ) : (
          <div className="space-y-4">
            {reflections.map((ref) => (
              <div
                key={ref.id}
                className="p-4 rounded-xl border border-[#F0E6E8] bg-[#FFFDFD] hover:border-[#E8AAB7] transition-colors space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between text-xs gap-2">
                  <span className="font-semibold text-[#292527]">{ref.situationTitle}</span>
                  <span className="text-[#777174]">
                    {new Date(ref.completedAt).toLocaleDateString('vi-VN')}
                  </span>
                </div>

                <div className="text-xs text-[#777174] space-y-1 font-normal">
                  <p>
                    <strong className="text-[#292527] font-medium">Lựa chọn:</strong> {ref.userChoice}
                  </p>
                  <p>
                    <strong className="text-[#292527] font-medium">Lý do:</strong> {ref.reasoning}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
