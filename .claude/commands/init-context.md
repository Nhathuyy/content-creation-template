---
description: Khởi tạo hoặc bổ sung dữ liệu thương hiệu từ tài liệu, hồ sơ, bài viết và câu trả lời được cung cấp.
argument-hint: "[nguồn hoặc ghi chú]"
disable-model-invocation: true
---

# Khởi tạo ngữ cảnh

Nguồn hoặc ghi chú người dùng chỉ định — $ARGUMENTS

1. Đọc `CLAUDE.md` và sáu file Markdown trong `context/`. Liệt kê trường trống, trường có dữ liệu và trường mâu thuẫn. Giữ lại dữ liệu đã xác nhận.
2. Đọc tài liệu, trang công khai, bài viết và báo cáo người dùng chỉ định bằng công cụ đang có. Ghi nguồn, ngày và trạng thái xác nhận. Từ bài viết thật, trích đặc điểm giọng có ví dụ. Từ analytics, ghi cửa sổ đo và định nghĩa chỉ số. Từ hồ sơ khách hàng, phân biệt quan sát với giả thuyết. Không nhập thông tin riêng tư hoặc số liệu suy đoán.
3. Ánh xạ thông tin sang đúng file. `profile.md` chứa danh tính, tiểu sử và trải nghiệm. `business.md` chứa định vị, đề nghị, giá và bằng chứng. `strategy.md` chứa mục tiêu, nền tảng, tần suất, trụ cột và style. `metrics.md` chứa mốc nền và kết quả đo. `voice-analysis.md` chứa cách xưng hô và mẫu giọng. `icp.md` chứa người đọc, tình huống và câu hỏi.
4. Điền ngay phần có nguồn rõ và cập nhật các giá trị tương ứng trong `CLAUDE.md`. Khi nguồn xung đột, giữ giá trị đã xác nhận và ghi câu cần làm rõ. Gom câu hỏi còn thiếu theo mức cần thiết, ưu tiên tên thương hiệu, ICP, mục tiêu, nền tảng, giọng, quyền ảnh và giới hạn công khai. Tiếp tục cập nhật khi người dùng trả lời.
5. Nếu người dùng cung cấp ảnh, dùng `image-organization` để ghi quyền và đề xuất ảnh mặt chuẩn. Thông tin chưa biết để nguyên placeholder hoặc ghi trạng thái tạm. Giữ khóa và thông tin truy cập ngoài Markdown.
6. Trả danh sách file đã cập nhật, nguồn dùng, dữ liệu chờ xác nhận và đề xuất entrypoint theo mục tiêu. Khi chưa có nguồn, đưa bộ câu hỏi ngắn dựa trên các trường còn trống.
