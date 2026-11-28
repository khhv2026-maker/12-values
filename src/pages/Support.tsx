import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { storageService } from '../services/storageService';
import { SupportTicket } from '../types';
import {
  Wrench,
  HelpCircle,
  Bug,
  Lightbulb,
  FileQuestion,
  Send,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { SectionHeader } from '../components/Editorial/SectionHeader';

export const Support: React.FC = () => {
  const { showToast } = useApp();
  const [tickets, setTickets] = useState<SupportTicket[]>(() => storageService.getTickets());

  const [type, setType] = useState<SupportTicket['type']>('gop-y');
  const [content, setContent] = useState('');
  const [email, setEmail] = useState('');

  const typeOptions: { id: SupportTicket['type']; label: string; icon: React.ElementType }[] = [
    { id: 'gop-y', label: 'Góp ý hoàn thiện', icon: Lightbulb },
    { id: 'de-xuat-tinh-huong', label: 'Đề xuất tình huống mới', icon: FileQuestion },
    { id: 'thac-mac', label: 'Thắc mắc chung', icon: HelpCircle },
    { id: 'bao-loi', label: 'Báo lỗi kỹ thuật', icon: Bug },
    { id: 'yeu-cau', label: 'Yêu cầu hỗ trợ', icon: Wrench }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const selectedOpt = typeOptions.find((t) => t.id === type);
    storageService.saveTicket({
      type,
      typeName: selectedOpt?.label || 'Góp ý',
      content: content.trim(),
      userEmail: email.trim() || undefined
    });

    setTickets(storageService.getTickets());
    setContent('');
    setEmail('');
    showToast('✨ Ý kiến của bạn đã được ghi nhận thành công!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 space-y-12 animate-in fade-in duration-300 font-sans">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs uppercase tracking-widest text-[#777174] font-medium">
          Đồng hành & Hoàn thiện
        </span>
        <h1 className="text-3xl sm:text-4xl font-serif font-medium text-[#292527] tracking-tight leading-[1.1]">
          Hỗ trợ & Góp ý cho Dự án
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#777174] leading-relaxed font-normal">
          Chúng mình luôn mong muốn lắng nghe những chia sẻ, tình huống thực tế hoặc góp ý từ bạn để nền tảng ngày một ý nghĩa và gần gũi hơn.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Support Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-6">
          <h2 className="text-lg font-semibold text-[#292527]">Gửi ý kiến đóng góp</h2>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
            <div>
              <label className="block font-semibold text-[#292527] uppercase tracking-wider mb-2 text-xs">
                Loại nội dung
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {typeOptions.map((opt) => {
                  const Icon = opt.icon;
                  const isSelected = type === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setType(opt.id)}
                      className={`p-3 rounded-xl border text-left text-xs font-medium flex items-center gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#FFFDFD] border-[#E8AAB7] text-[#292527] shadow-xs'
                          : 'bg-[#FFFFFF] border-[#F0E6E8] text-[#777174] hover:text-[#292527] hover:border-[#E8AAB7]'
                      }`}
                    >
                      <Icon size={15} className={isSelected ? 'text-[#E8AAB7]' : 'text-[#777174]'} />
                      <span className="truncate">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#292527] uppercase tracking-wider mb-1 text-xs">
                Email nhận phản hồi <span className="text-[#777174] font-normal lowercase">(không bắt buộc)</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-4 py-2.5 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] transition-all"
              />
            </div>

            <div>
              <label className="block font-semibold text-[#292527] uppercase tracking-wider mb-1 text-xs">
                Nội dung chia sẻ *
              </label>
              <textarea
                rows={5}
                required
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Chia sẻ ý kiến đóng góp, một tình huống bạn từng trải qua, hoặc khó khăn khi trải nghiệm ứng dụng..."
                className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#F0E6E8] rounded-xl text-xs text-[#292527] placeholder-[#777174] focus:outline-none focus:border-[#E8AAB7] transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={!content.trim()}
              className="w-full py-3 bg-[#292527] hover:bg-black text-white font-medium rounded-xl text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 active:scale-95"
            >
              <Send size={15} />
              <span>Gửi ý kiến đóng góp</span>
            </button>
          </form>
        </div>

        {/* History of tickets sent */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] space-y-4">
            <h3 className="text-sm font-semibold text-[#292527] uppercase tracking-wider flex items-center gap-2">
              <Clock size={16} className="text-[#777174]" />
              <span>Ý kiến bạn đã gửi ({tickets.length})</span>
            </h3>

            {tickets.length === 0 ? (
              <p className="text-xs text-[#777174] py-4 text-center font-normal">
                Chưa có ý kiến nào được gửi từ thiết bị này.
              </p>
            ) : (
              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    className="p-3.5 bg-[#FFFDFD] rounded-xl border border-[#F0E6E8] space-y-1.5 text-xs"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#292527]">{t.typeName}</span>
                      <span className="text-[#777174]">
                        {new Date(t.createdAt).toLocaleDateString('vi-VN')}
                      </span>
                    </div>
                    <p className="text-[#292527] line-clamp-2 leading-relaxed">
                      {t.content}
                    </p>
                    <div className="flex items-center gap-1 text-[10px] text-[#777174] font-medium pt-1">
                      <CheckCircle2 size={12} className="text-[#E8AAB7]" />
                      <span>Đã tiếp nhận</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#F0E6E8] shadow-[0_2px_14px_rgba(41,37,39,0.02)] text-xs text-[#777174] space-y-2">
            <h4 className="font-semibold text-[#292527]">Lưu ý bảo mật</h4>
            <p className="leading-relaxed font-normal">
              Dữ liệu đóng góp được lưu trữ an toàn. Nhóm phát triển cam kết không chia sẻ thông tin cá nhân của bạn với bất kỳ bên thứ ba nào.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
