# hustly squad — Space for Competitors

Prototype cho HACK@HUSTLY 2026 (hướng **Enhance**).

hustlyspace hiện là nơi tìm cuộc thi. Prototype này thêm một chế độ **lấy đội làm trung tâm** ngay trên trang Home: sinh viên tìm và giữ đồng đội trước, thử làm việc cùng nhau qua **Team Trial**, rồi để AI gợi ý cuộc thi cho cả đội. Đội (squad) vẫn ở lại hustly sau mỗi cuộc thi.

Giao diện bám theo hustlyspace hiện tại: header, bộ lọc bên trái, thẻ danh sách ở giữa, cột Trending/Deadlines bên phải. Trang Team Trial dùng bố cục giống trang Team matching (pool) của từng cuộc thi.

## Flow chính

1. **Onboarding:** người dùng nhập tên, trường, đang làm gì, điểm mạnh, điểm yếu, kỳ vọng ở đồng đội.
2. **Home › tab Đồng đội:** **AI thật** xếp hạng đồng đội theo mức bù trừ kỹ năng và giải thích lý do. Ô "Kể cho AI bạn cần đồng đội thế nào" cho phép gõ yêu cầu tự do để AI xếp hạng lại.
3. **Đội đang ghép:** lời mời có trạng thái chờ phản hồi. Khung này cho thấy đội đang có hoặc thiếu Build, Design, Pitch.
4. **Team Trial qua Google Meet:** **AI thật** ra đề mini case 15 phút theo mảng chung và chia vai cho từng người. Trợ lý ghi chú (bật khi cả nhóm đồng ý) đo thời lượng nói và ghi lại quyết định.
5. **Chemistry check:** tổng hợp transcript, đánh giá kín và kết quả case. Squad chỉ thành lập khi mọi người tự xác nhận.
6. **Squad:** đội được xếp theo gu thi.
7. **Home › tab Cuộc thi:** giữ nguyên danh sách hiện tại, phía trên thêm khối AI gợi ý cuộc thi cho cả squad. Người dùng có thể đăng ký cả đội.

Thanh "Demo flow" ở đáy màn hình cho biết đang ở bước nào và trạng thái AI (thật hay demo).

## Cấu trúc

```
index.html   giao diện + logic (HTML/CSS/JS thuần, không cần build)
api/ai.js    serverless function gọi Gemini API (Vercel)
```

Khi `api/ai` không gọi được (chạy file trực tiếp, chưa có key, hoặc lỗi mạng), web tự chuyển sang **chế độ demo** với kết quả mẫu, nên buổi demo không bao giờ bị hỏng.

## Deploy lên Vercel (có AI thật)

1. Lấy API key miễn phí: vào https://aistudio.google.com, chọn **Get API key**, rồi **Create API key**.
2. Đẩy thư mục này lên một repo **public** trên GitHub.
3. Vào https://vercel.com, chọn **Add New → Project**, rồi import repo. Framework Preset để **Other** và giữ nguyên các mục khác.
4. Mở **Environment Variables**, thêm biến `GEMINI_API_KEY` với giá trị là key vừa tạo.
5. Bấm **Deploy**. Khi xong, mở link và đi qua onboarding. Nếu thanh dưới cùng hiện "AI thật · đang chạy" là thành công.

Tùy chọn: đặt thêm biến `GEMINI_MODEL` để chọn model cụ thể. Nếu không đặt, code tự thử lần lượt `gemini-flash-latest`, `gemini-2.5-flash`, `gemini-2.0-flash`.

Đổi key hoặc biến môi trường xong thì cần **Redeploy** để có hiệu lực.

## Chạy thử trên máy

- Chỉ xem giao diện (AI ở chế độ demo): mở trực tiếp `index.html` bằng trình duyệt.
- Chạy cả AI thật: cài Vercel CLI (`npm i -g vercel`), tạo file `.env` có dòng `GEMINI_API_KEY=...`, rồi chạy `vercel dev`.

## Ghi chú

- Toàn bộ hồ sơ ứng viên là **dữ liệu giả lập**. Không dùng dữ liệu cá nhân thật của người dùng hustlyspace. Tên cuộc thi lấy từ các cuộc thi public trên hustlyspace.
- AI thật đọc chính câu trả lời onboarding và yêu cầu người dùng gõ vào, nên mỗi lần chạy cho kết quả khác nhau.
- Phần transcript Meet và chemistry check đang được mô phỏng. Khi làm thật, dùng transcript của Google Meet (hoặc bot ghi chú) rồi đưa qua LLM với cùng cách làm như `api/ai.js`.
- Không commit API key lên GitHub. Key chỉ nằm trong Environment Variables của Vercel.
- Toàn bộ code được viết trong thời gian thi (16–19/12/2026).
