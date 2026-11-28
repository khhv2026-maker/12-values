import React from 'react';
import { Heart, Wrench, Shield } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#F0E6E8] py-10 px-4 sm:px-6 lg:px-8 text-xs text-[#777174] mt-16 transition-colors font-sans">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2.5 mb-1.5">
            <span className="font-serif font-medium text-[#292527] text-sm tracking-tight">
              12 GIÁ TRỊ
            </span>
            <span className="w-1 h-1 rounded-full bg-[#E8AAB7]" />
            <span className="font-serif italic text-[#E8AAB7] text-xs">
              Hiểu mình — Hiểu người — Chọn cách sống
            </span>
          </div>
          <p className="max-w-xl text-[11px] leading-relaxed text-[#777174]">
            Dự án nghiên cứu tham gia Cuộc thi Khoa học Hành vi dành cho học sinh, sinh viên và người trẻ. Nền tảng hướng tới việc xây dựng nhận thức phản tư, tôn trọng sự đa dạng quan điểm và tuyệt đối không chấm điểm đạo đức cá nhân.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
          <button
            onClick={() => onNavigate('/support')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] font-medium transition-colors cursor-pointer text-xs"
          >
            <Wrench size={13} className="text-[#777174]" />
            <span>Hỗ trợ & Góp ý</span>
          </button>
          <button
            onClick={() => onNavigate('/listening')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFFFF] hover:border-[#E8AAB7] text-[#292527] border border-[#F0E6E8] font-medium transition-colors cursor-pointer text-xs"
          >
            <Heart size={13} className="text-[#E8AAB7]" />
            <span>Khu vực lắng nghe</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-5 border-t border-[#F0E6E8] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#777174]">
        <p>© 2026 Nhóm Nghiên cứu Hành vi Trẻ. Mọi nội dung hướng tới giáo dục nhân bản.</p>
        <p className="flex items-center gap-1.5 font-medium text-[#292527]">
          <Shield size={13} className="text-[#E8AAB7]" />
          <span>Hỗ trợ khẩn cấp thanh thiếu niên: Tổng đài 111 (Miễn phí 24/7)</span>
        </p>
      </div>
    </footer>
  );
};
