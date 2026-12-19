# Content Creation Template

Bộ khung tiếng Việt để lập kế hoạch, viết, duyệt và sản xuất nội dung mạng xã hội bằng Claude Code.

## Bắt đầu

1. Đọc [CLAUDE.md](CLAUDE.md). Điền sáu file trong `context/` hoặc mở Claude Code tại thư mục dự án và gõ `/init-context`. Có thể chỉ định tài liệu, trang công khai hoặc bài viết có sẵn để agent trích dữ liệu. Agent giữ lại trường còn thiếu và hỏi khi cần xác nhận.
2. Nếu dùng ảnh cá nhân, đặt ảnh mặt chuẩn dưới tên `me.jpg` hoặc `me.png` trong `context/images/` và ghi phạm vi quyền sử dụng vào [danh mục ảnh](context/images/README.md). Dùng `/image-organization` để phân loại ảnh đã có.
3. Chạy `/create-plan tháng tới, mục tiêu tăng lượt lưu` để lập lịch. Dùng `/create-10-posts` kèm chủ đề hoặc đường dẫn kế hoạch để soạn lô đầu tiên.
4. Duyệt các ID cùng định dạng visual trước khi tạo hình. Nếu mở phiên khác, gõ `/create-10-posts resume [mã-lô]`. Tra cứu bài và lô tại [dashboard](output/dashboard.md).

Các lệnh slash là entrypoint của Claude Code. Khi dùng agent khác, yêu cầu agent đọc `CLAUDE.md` rồi thực hiện file lệnh hoặc skill tương ứng.

## Tích hợp tùy chọn

Chỉ điền `APIFY_API_TOKEN` và `KIE_AI_API_KEY` trong `.env` nếu dùng Apify để lấy dữ liệu công khai hoặc Kie.ai để tạo visual. `.env.example` mô tả biến cần thiết cho máy mới. Công cụ hoặc connector được cài đặt phải nhận hai biến này qua cơ chế cấu hình của nó. Các file Markdown tự mô tả quy trình và có thể dùng với dữ liệu, công cụ thiết kế hoặc ảnh có sẵn.

## Tra cứu

- [Tham chiếu copywriting, infographic và carousel](reference/README.md)
- [Chuẩn lưu bài và visual](posts/README.md)
- [Mẫu kế hoạch nội dung](plans/README.md)
- [Quy ước bản nháp, duyệt và dashboard](output/README.md)
- [Script kiểm tra bài đã xuất](scripts/README.md)
