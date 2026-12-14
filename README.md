# Ôn Thi Vào 10 · Chuyên Đề & Luyện Đề GDPT 2018

Ứng dụng web học tập tương tác tổng hợp đầy đủ chuyên đề trọng tâm cho kỳ thi tuyển sinh vào lớp 10 THPT công lập theo **Chương trình GDPT 2018** (Toán, Ngữ Văn, Tiếng Anh).

## Tính năng chính
- **18 Chuyên đề chuẩn GDPT 2018**:
  - **Toán học (7 chuyên đề)**: Rút gọn căn thức, Hệ phương trình & Toán thực tế, Hàm số $y=ax^2$ & Vi-ét, Bất phương trình bậc nhất, Thống kê & Xác suất cổ điển, Hình học không gian thực tế & Lượng giác, Đường tròn & Tứ giác nội tiếp.
  - **Ngữ Văn (5 chuyên đề)**: Đọc hiểu Thơ, Truyện/Kịch, Nghị luận/Thông tin ngoài SGK; Viết đoạn/bài Nghị luận Xã hội & Nghị luận Văn học theo đặc trưng thể loại.
  - **Tiếng Anh (6 chuyên đề)**: Dạng bài mới GDPT 2018 (Biển báo, Thông báo, Sắp xếp đoạn văn), Hệ thống Thì & Verb Patterns, Bị động / Wish / Điều kiện, Mệnh đề quan hệ & Câu tường thuật, So sánh kép / Word Forms / Phrasal Verbs, Đọc hiểu & Viết lại câu.
- **Hiển thị công thức Toán chuẩn KaTeX**.
- **Bài tập có gợi ý & lời giải chi tiết ẩn/hiện** + nút **In / Xuất PDF** từng chuyên đề.
- **Luyện đề nhanh (18 câu trắc nghiệm)** chấm điểm tức thì, giải thích chi tiết và liên kết ngược về chuyên đề.
- **Theo dõi tiến độ ôn tập** tự động lưu vào `localStorage`.
- **Cấu trúc ma trận đề thi Hà Nội & TP.HCM** theo GDPT 2018.

## Chạy cục bộ (Local)
```bash
npm install
npm run dev
```

## Triển khai lên Vercel
Dự án đã cấu hình sẵn `vercel.json` cho Vite SPA:
1. Vào [vercel.com/new](https://vercel.com/new) và chọn **Import Git Repository** (`onthi-vao-10`).
2. Framework Preset: **Vite** (tự động nhận diện).
3. Build Command: `npm run build` · Output Directory: `dist`.
4. Nhấn **Deploy**.
