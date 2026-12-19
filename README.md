# hustly squad — Space for Competitors

Prototype cho HACK@HUSTLY 2026 (hướng Enhance).

**Demo:** https://hustlydeploy.vercel.app/

hustlyspace hiện là nơi tìm cuộc thi. Prototype này thêm một chế độ lấy đội làm trung tâm ngay trên trang Home: sinh viên tìm và giữ đồng đội trước, thử làm việc cùng nhau qua Team Trial, rồi để AI gợi ý cuộc thi cho cả đội. Đội (squad) vẫn ở lại hustly sau mỗi cuộc thi. Giao diện và bố cục bám theo hustlyspace hiện tại.

## Flow chính

1. **Onboarding:** nhập tên, trường, đang làm gì, điểm mạnh, điểm yếu, kỳ vọng ở đồng đội.
2. **Home › tab Đồng đội:** AI thật xếp hạng đồng đội theo mức bù trừ kỹ năng và giải thích lý do. Ô "Kể cho AI bạn cần đồng đội thế nào" cho phép gõ yêu cầu tự do để AI xếp hạng lại, nên mỗi lần chạy cho kết quả khác nhau.
3. **Đội đang ghép:** lời mời có trạng thái chờ phản hồi, kèm khung cho thấy đội đang có hoặc thiếu Build, Design, Pitch.
4. **Team Trial qua Google Meet:** AI thật ra đề mini case 15 phút theo mảng chung và chia vai cho từng người. Trợ lý ghi chú (bật khi cả nhóm đồng ý) đo thời lượng nói và ghi lại quyết định.
5. **Chemistry check:** tổng hợp transcript, đánh giá kín và kết quả case. Squad chỉ thành lập khi mọi người tự xác nhận.
6. **Squad:** đội được xếp theo gu thi.
7. **Home › tab Cuộc thi:** thêm khối AI gợi ý cuộc thi cho cả squad, đăng ký được cả đội.

Thanh "Demo flow" ở đáy màn hình cho biết đang ở bước nào và AI đang chạy thật hay demo.

## Ghi chú

- Hồ sơ ứng viên là dữ liệu giả lập, không dùng dữ liệu thật của người dùng hustlyspace. Tên cuộc thi lấy từ các cuộc thi public trên hustlyspace.
- Transcript Meet và chemistry check đang được mô phỏng. Khi làm thật, lấy transcript Google Meet (hoặc bot ghi chú) rồi đưa qua LLM giống cách làm trong `api/ai.js`.
- Toàn bộ code được viết trong thời gian thi (16–19/12/2026).

## Cấu trúc

    index.html   giao diện + logic (HTML/CSS/JS thuần, không cần build)
    api/ai.js    serverless function gọi Gemini API (Vercel)

Khi không gọi được `api/ai` (mở file trực tiếp, chưa có key, lỗi mạng), web tự chuyển sang chế độ demo với kết quả mẫu, nên buổi demo không bị hỏng.

## Tự deploy (Vercel, có AI thật)

1. Lấy API key miễn phí tại https://aistudio.google.com (Get API key → Create API key).
2. Đẩy thư mục này lên một repo GitHub public.
3. Trên https://vercel.com chọn Add New → Project, import repo, Framework Preset để Other.
4. Trong Environment Variables, thêm `GEMINI_API_KEY`. Key chỉ đặt ở đây, không commit lên GitHub.
5. Bấm Deploy. Nếu thanh dưới cùng hiện "AI thật · đang chạy" là thành công.

Tùy chọn: biến `GEMINI_MODEL` để chọn model, không đặt thì code tự chọn. Đổi biến môi trường xong cần Redeploy.

## Chạy trên máy

- Chỉ xem giao diện: mở `index.html` bằng trình duyệt (AI ở chế độ demo).
- Có AI thật: `npm i -g vercel`, tạo `.env` chứa `GEMINI_API_KEY=...`, rồi chạy `vercel dev`.
