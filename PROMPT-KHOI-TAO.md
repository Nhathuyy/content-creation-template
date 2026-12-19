# Prompt tổng cho Content Creation Template

Đọc `CLAUDE.md` trước, sau đó thực hiện `.claude/commands/init-context.md` bằng thông tin tôi điền dưới đây. Dùng **Việc muốn làm sau khi khởi tạo** để xác định bước tiếp theo. Nếu để trống mục đó, chỉ cập nhật ngữ cảnh và báo những gì còn thiếu.

## 1. Thông tin cốt lõi

- Tên thương hiệu hoặc tên hiển thị — [ĐIỀN]
- Tôi là ai, làm gì, muốn được biết đến vì điều gì — [ĐIỀN]
- Sản phẩm hoặc dịch vụ ưu tiên và lợi ích chính — [ĐIỀN]
- Độc giả chính là ai, họ đang gặp vấn đề gì — [ĐIỀN]
- Nền tảng ưu tiên và nền tảng phụ nếu có — [ĐIỀN]
- Mục tiêu nội dung và hành động mong muốn từ người đọc — [ĐIỀN]
- Cách xưng hô, 2–3 đặc điểm giọng viết và điều cần tránh — [ĐIỀN]

## 2. Dữ liệu bổ sung nếu có

- Website, hồ sơ công khai và trang sản phẩm — [DÁN LINK]
- 2–5 bài do tôi viết để tham chiếu giọng — [DÁN LINK, ĐƯỜNG DẪN FILE HOẶC VĂN BẢN]
- Trải nghiệm thật, kết quả, lời chứng thực được phép dùng và nguồn đi kèm — [ĐIỀN]
- Trụ cột muốn phát triển và chủ đề không viết — [ĐIỀN]
- Bài của người khác để tham chiếu cấu trúc, cùng điều tôi thích ở từng bài — [DÁN LINK VÀ GHI CHÚ]
- Số liệu hiện có, nền tảng, kỳ đo và nguồn — [ĐIỀN]
- Giá, điều kiện, cách liên hệ hoặc đường dẫn CTA đã xác nhận — [ĐIỀN]

## 3. Lịch và hình ảnh

- Khoảng thời gian muốn lập lịch, múi giờ và số bài mỗi tuần — [ĐIỀN NẾU LẬP LỊCH]
- Định dạng ưu tiên — [CHỈ CHỮ / ẢNH CÁ NHÂN / INFOGRAPHIC / CAROUSEL / ĐỀ XUẤT THEO BÀI]
- Màu, font, logo hoặc mẫu hình — [ĐIỀN HOẶC DÁN LINK]
- Đường dẫn ảnh cá nhân hoặc ảnh mặt chuẩn trong `context/images/` — [ĐIỀN NẾU CÓ]
- Quyền dùng ảnh theo từng mục đích: đăng, chỉnh sửa bằng AI, tải lên dịch vụ bên ngoài — [ĐIỀN NẾU CÓ]

## 4. Việc muốn làm sau khi khởi tạo

- Phạm vi — [CHỈ KHỞI TẠO / KHỞI TẠO VÀ LẬP LỊCH / KHỞI TẠO, LẬP LỊCH VÀ SOẠN NHÁP]
- Số bài nháp, chủ đề ưu tiên hoặc ID trong kế hoạch — [ĐIỀN NẾU SOẠN NHÁP]

## Cách xử lý

1. Điền các file ngữ cảnh từ thông tin đã có và giữ dữ liệu đã xác nhận. Xem ô chưa điền là thông tin còn thiếu. Ghi nguồn cho dữ kiện thực tế và gom câu hỏi cần thiết vào một lượt.
2. Nếu tôi chọn lập lịch, thực hiện `.claude/commands/create-plan.md` và lưu kết quả trong `plans/`.
3. Nếu tôi chọn soạn nháp, thực hiện `.claude/commands/create-10-posts.md`. Rà bài đã làm, lưu caption và brief visual trong `output/drafts/`, rồi gửi danh sách ID và phiên bản để tôi duyệt.
4. Chờ tôi duyệt caption và brief của từng bài trước khi tạo visual. Việc đăng lên mạng xã hội cần yêu cầu riêng.
5. Báo đường dẫn file đã cập nhật, câu hỏi còn mở và trạng thái của lô nếu có.
