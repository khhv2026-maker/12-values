import React from 'react';
import { X, Sparkles, BookOpen, Brain, Compass, Users, CheckCircle2 } from 'lucide-react';

interface ProjectInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectInfoModal: React.FC<ProjectInfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#292527]/40 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto font-sans">
      <div className="bg-[#FFFFFF] rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-[#F0E6E8] my-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#777174] hover:text-[#292527] rounded-full hover:bg-[#FFFDFD] transition-colors cursor-pointer"
          aria-label="Đóng"
        >
          <X size={18} />
        </button>

        <div className="flex items-center gap-2 text-[#777174] text-xs font-medium uppercase tracking-wider mb-2">
          <Sparkles size={14} className="text-[#E8AAB7]" />
          <span>Dự Án Nghiên Cứu Khoa Học Hành Vi</span>
        </div>

        <h2 className="font-serif font-medium text-2xl sm:text-3xl text-[#292527] mb-2">
          12 GIÁ TRỊ: Hiểu mình – Hiểu người – Chọn cách sống
        </h2>
        <p className="text-[#777174] text-xs sm:text-sm mb-6 leading-relaxed font-normal">
          Một nền tảng thực nghiệm tâm lý - hành vi hỗ trợ người trẻ rèn luyện khả năng nhận biết, phản tư và ứng dụng giá trị sống trong bối cảnh xã hội hiện đại.
        </p>

        <div className="space-y-6 text-xs sm:text-sm text-[#292527]">
          {/* Vấn đề thực tiễn */}
          <div className="bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl p-5 space-y-2">
            <h3 className="font-semibold text-[#292527] text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E8AAB7]"></span>
              <span>Vấn đề thực tiễn (Problem Statement)</span>
            </h3>
            <p className="leading-relaxed text-[#777174]">
              Nhiều học sinh và người trẻ hiện nay có thể dễ dàng gọi tên các giá trị sống (như Yêu thương, Trách nhiệm, Tôn trọng, Trung thực), nhưng thường gặp lúng túng hoặc mâu thuẫn sâu sắc khi phải đưa ra quyết định trong các tình huống đời sống phức tạp.
            </p>
            <p className="text-[11px] text-[#777174] italic pt-1 border-t border-[#F0E6E8]">
              Khảo sát thực chứng ban đầu: Người trẻ thường phản ứng theo cảm tính bộc phát trước áp lực bạn bè hơn là dựa trên một hệ giá trị rõ ràng.
            </p>
          </div>

          {/* Giải pháp can thiệp hành vi */}
          <div className="bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-[#292527] text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E8AAB7]"></span>
              <span>Giải pháp can thiệp hành vi (Methodology)</span>
            </h3>
            <p className="leading-relaxed text-[#777174]">
              Ứng dụng xây dựng một tiến trình nhận thức và chuyển hóa hành vi thông qua chu trình 5 bước phản tư khoa học:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs font-medium">
              <div className="bg-[#FFFFFF] p-2.5 rounded-xl border border-[#F0E6E8]">
                <BookOpen size={16} className="mx-auto text-[#777174] mb-1" />
                HIỂU
              </div>
              <div className="bg-[#FFFFFF] p-2.5 rounded-xl border border-[#F0E6E8]">
                <Brain size={16} className="mx-auto text-[#E8AAB7] mb-1" />
                SUY NGẪM
              </div>
              <div className="bg-[#FFFFFF] p-2.5 rounded-xl border border-[#F0E6E8]">
                <Compass size={16} className="mx-auto text-[#777174] mb-1" />
                THỬ GIẢI QUYẾT
              </div>
              <div className="bg-[#FFFFFF] p-2.5 rounded-xl border border-[#F0E6E8]">
                <Users size={16} className="mx-auto text-[#777174] mb-1" />
                NHÌN GÓC KHÁC
              </div>
              <div className="bg-[#FFFFFF] p-2.5 rounded-xl border border-[#F0E6E8] col-span-2 sm:col-span-1">
                <Sparkles size={16} className="mx-auto text-[#E8AAB7] mb-1" />
                PHẢN TƯ
              </div>
            </div>
          </div>

          {/* Triết lý thiết kế bắt buộc */}
          <div className="bg-[#FFFDFD] border border-[#F0E6E8] rounded-xl p-5 space-y-3">
            <h4 className="font-semibold text-[#292527] text-sm">
              Triết lý thiết kế ứng dụng:
            </h4>
            <ul className="space-y-2 text-xs text-[#777174]">
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#E8AAB7] shrink-0 mt-0.5" />
                <span><strong className="text-[#292527]">Không áp đặt đáp án đạo đức duy nhất:</strong> Một tình huống đời sống có thể liên đới nhiều giá trị (Yêu thương, Trách nhiệm, Đoàn kết...).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#E8AAB7] shrink-0 mt-0.5" />
                <span><strong className="text-[#292527]">Hệ thống Mảnh Ghép thay thế điểm số:</strong> Người học nhận mảnh ghép để xây dựng bức tranh tổng thể, hoàn toàn không xếp hạng tốt/xấu hay đúng/sai.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#E8AAB7] shrink-0 mt-0.5" />
                <span><strong className="text-[#292527]">AI Mentor Mây:</strong> Đóng vai trò bạn đồng hành, gợi mở lý do và thấu hiểu đa góc nhìn, không chấm điểm và không thay thế chuyên gia tâm lý.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#F0E6E8] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-[#292527] hover:bg-black text-white rounded-xl text-xs font-medium transition-colors cursor-pointer"
          >
            Đã hiểu
          </button>
        </div>
      </div>
    </div>
  );
};
