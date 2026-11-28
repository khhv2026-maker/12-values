# 12 GIÁ TRỊ – Hiểu mình, Hiểu người, Chọn cách sống

> **Dự án Nghiên cứu & Ứng dụng Thực nghiệm dành cho Cuộc thi Khoa học Hành vi**  
> *Một nền tảng rèn luyện nhận thức hành vi, đa góc nhìn và phản tư giá trị sống dành cho học sinh và người trẻ.*

---

## 1. Tổng quan Dự án (Project Overview)

Trong bối cảnh xã hội số và môi trường học đường nhiều áp lực, học sinh thường ghi nhớ tên các giá trị sống nhưng gặp nhiều khó khăn khi đối diện với các tình huống thực tế phức tạp. Các em thường phản ứng theo cảm tính bộc phát hoặc áp lực từ bạn bè hơn là dựa trên một hệ giá trị rõ ràng.

**12 GIÁ TRỊ** được xây dựng với triết lý cốt lõi:
- **KHÔNG ÁP ĐẶT ĐÁP ÁN ĐẠO ĐỨC DUY NHẤT:** Một tình huống đời sống có thể liên đới nhiều giá trị đồng thời (Yêu thương, Trách nhiệm, Đoàn kết, v.v.).
- **KHÔNG PHÁN XÉT CON NGƯỜI:** Không dán nhãn "tốt/xấu", "đúng/sai", "thông minh/kém".
- **HỎI LÝ DO TRƯỚC KHI PHÂN TÍCH:** Quy trình can thiệp hành vi buộc người học phải làm rõ động cơ và căn cứ của mình trước khi đón nhận phân tích từ AI.
- **HỆ THỐNG MẢNH GHÉP:** Thay cho điểm số đạo đức truyền thống, mỗi bài phản tư được tặng 1 mảnh ghép để hoàn thiện bức tranh lớn gồm 12 mảnh.

---

## 2. Tính năng Chính (Features)

1. **Onboarding & AI Mentor "Mây":**
   - Khởi tạo hồ sơ cá nhân hóa (lưu trên LocalStorage).
   - Giới thiệu nhân vật Mây: ấm áp, bình tĩnh, biết lắng nghe, không phán xét, không giả dạng chuyên gia tâm lý.
2. **Khám phá 12 Giá trị Sống (Lessons):**
   - 12 card giá trị sống chi tiết (Yêu thương, Trách nhiệm, Tôn trọng, Đoàn kết, Trung thực, Khiêm tốn, Hòa bình, Hợp tác, Khoan dung, Tự do, Giản dị, Hạnh phúc).
   - Định nghĩa, ý nghĩa, biểu hiện thực tế, ví dụ trường học, tình huống câu chuyện minh họa và mini-quiz đa góc nhìn.
3. **Mỗi ngày một tình huống (Practice - 6-Step Flow):**
   - Bước 1: Tiếp nhận tình huống thực tế.
   - Bước 2: Đưa ra giải pháp (chọn phương án gợi ý hoặc tự viết).
   - Bước 3: AI hỏi: *"Vì sao bạn lại chọn cách này?"*.
   - Bước 4: Người học giải thích lý do.
   - Bước 5: AI phân tích đa chiều (giá trị liên đới, hệ quả, điểm tích cực, điều cần cân nhắc, góc nhìn của người kia, hướng tiếp cận khác).
   - Bước 6: Câu hỏi phản tư mở + Nhận 1 Mảnh Ghép.
4. **Game Tranh biện Đồng đội: "12 GIÁ TRỊ – 1 TÌNH HUỐNG":**
   - Tạo/Tham gia phòng với mã phòng (ví dụ: `VALUE-4821`).
   - Chia 2 đội (Đội 1 vs Đội 2), 3 hiệp đấu tính giờ (03:00): Lập luận ban đầu → Phản biện → Kết luận.
   - Chat công khai (Public) và Chat nội bộ (Team chat).
   - **AI Trọng tài học thuật:** Đánh giá dựa trên logic, góc nhìn đa chiều và giá trị sống. Tuyên bố rõ: *Điểm game ≠ Đánh giá nhân cách con người*.
5. **Kho Hành trình & Bức tranh Mảnh ghép (Collection):**
   - Bảng ghép tranh mosaic 12 mảnh kỳ vĩ.
   - Khi hoàn thành 12/12 mảnh: Kích hoạt hiệu ứng chúc mừng và thông điệp hành trình.
   - Hệ thống danh hiệu/huy hiệu phát triển tư duy.
6. **Góc Giá Trị (Media):**
   - Thư viện video, podcast, bài viết truyền cảm hứng được phân loại theo giá trị sống.
   - Chức năng "+ Thêm nội dung" cho phép người dùng đóng góp link YouTube/Spotify vào LocalStorage.
7. **Khu vực Lắng Nghe (Listening Safe Space):**
   - Chế độ AI lắng nghe đồng cảm của Mây (không phán xét, có cảnh báo đường dây nóng 111).
   - Hòm thư chia sẻ trực tiếp với nhóm phát triển dự án.
8. **Hồ sơ Cá nhân (Profile):**
   - Thống kê tiến trình, chuỗi ngày streak tích cực, lịch theo dõi 14 ngày, nhật ký phản tư.
   - Không có bảng xếp hạng ganh đua tiêu cực (Zero competitive moral leaderboard).
9. **Hỗ trợ & Góp ý (Support):**
   - Tiếp nhận báo lỗi, câu hỏi, đề xuất tình huống mới lưu trữ trực tiếp trên thiết bị.
10. **Chế độ Demo dành cho Ban Giám khảo (Judge Demo Mode):**
    - Nút "Chạy Demo" nạp sẵn dữ liệu phong phú để trải nghiệm ngay lập tức toàn bộ các luồng màn hình.

---

## 3. Ngăn xếp Công nghệ (Tech Stack)

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`).
- **Icons:** `lucide-react`.
- **Hiệu ứng & Hoạt họa:** `canvas-confetti`, Tailwind animations.
- **Backend / Proxy:** Node.js, Express, `tsx`.
- **AI Engine:** Google Gemini API (`@google/genai` SDK với model `gemini-3.8-flash`).
- **Lưu trữ dữ liệu prototype:** LocalStorage với `storageService` hoàn chỉnh.

---

## 4. Hướng dẫn Cài đặt & Chạy Local (Run Locally)

### Bước 1: Cài đặt dependencies
```bash
npm install
```

### Bước 2: Cấu hình Biến Môi trường (Environment Variables)
Tạo file `.env` ở thư mục gốc:
```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
```
> *Lưu ý: Nếu không có API Key, ứng dụng sẽ tự động chuyển sang chế độ **Smart Mock AI Response** với dữ liệu phản tư mẫu cực kỳ sâu sắc mà không bao giờ bị crash hay màn hình trắng.*

### Bước 3: Khởi chạy ứng dụng
```bash
npm run dev
```
Ứng dụng sẽ hoạt động tại: `http://localhost:3000`

---

## 5. Kiến trúc Thư mục (Architecture)

```
├── server.ts                 # Full-stack Express server với Vite middleware & Gemini proxy
├── src/
│   ├── components/
│   │   ├── AI/              # AIAvatar, AIChatDrawer
│   │   ├── Common/          # ProjectInfoModal
│   │   ├── Layout/          # Navbar, MobileNav, Footer, Toast
│   │   └── Practice/        # PieceRewardModal
│   ├── context/
│   │   └── AppContext.tsx   # Quản lý State toàn cục (user, streak, pieces, demo)
│   ├── data/
│   │   ├── values.ts        # 12 giá trị sống mẫu
│   │   ├── situations.ts    # 10 tình huống thực hành đa góc nhìn
│   │   ├── media.ts         # Danh mục tài nguyên truyền thông
│   │   └── achievements.ts  # Huy hiệu & 12 mảnh ghép
│   ├── pages/
│   │   ├── Welcome.tsx      # Onboarding & Mây chào hỏi
│   │   ├── Home.tsx         # Dashboard chính
│   │   ├── Lessons.tsx      # Danh sách 12 giá trị
│   │   ├── LessonDetailModal.tsx # Chi tiết bài học & mini quiz
│   │   ├── Practice.tsx     # Quy trình phản tư 6 bước
│   │   ├── Debate.tsx       # Trò chơi tranh luận đồng đội
│   │   ├── Media.tsx        # Góc giá trị đa phương tiện
│   │   ├── Collection.tsx   # Bức tranh mảnh ghép mosaic
│   │   ├── Listening.tsx    # Khu vực lắng nghe & hotline 111
│   │   ├── Profile.tsx      # Hồ sơ & lịch sử phản tư
│   │   └── Support.tsx      # Góp ý & đề xuất tình huống
│   ├── services/
│   │   ├── aiService.ts     # Gọi API backend kèm fallback Mock AI thông minh
│   │   └── storageService.ts# Quản lý dữ liệu LocalStorage
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces chuẩn mực
│   ├── App.tsx              # Router & Layout chính
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind CSS v4 & Typography
```

---

## 6. Cơ chế Mock AI Fallback

`aiService.ts` được thiết kế theo mô hình hai lớp phòng vệ:
1. Thử gọi API `/api/ai/*` lên máy chủ server Node.js (nơi sử dụng `@google/genai` với model `gemini-3.8-flash`).
2. Nếu máy chủ chưa cấu hình `GEMINI_API_KEY`, gặp lỗi mạng, hoặc ngoại tuyến, hệ thống tự động chuyển sang bộ sinh phản hồi nội suy ngữ cảnh chuẩn khoa học hành vi:
   - Tự động nhận diện lý do của người học.
   - Liên kết 2-3 giá trị sống đồng thời.
   - Phân tích rủi ro, điểm tích cực, góc nhìn của người kia.
   - Đặt câu hỏi suy ngẫm sâu sắc mà không chấm điểm.

---

## 7. Đề xuất Tích hợp Backend Tương lai (Firebase / Supabase)

Khi triển khai diện rộng cho các trường học trong giai đoạn tiếp theo:
1. **Firebase Authentication / Supabase Auth:** Xác thực học sinh theo tài khoản trường học hoặc Google Workspace.
2. **Cloud Firestore / PostgreSQL:**
   - Lưu trữ các phiên tranh luận realtime qua WebSockets / Firestore onSnapshot.
   - Quản lý kho tình huống được kiểm duyệt bởi các thầy cô cố vấn tâm lý học đường.
3. **WebRTC / Socket.IO:** Mở rộng phòng tranh biện với tính năng thoại âm thanh (Voice Debate) thời gian thực.
