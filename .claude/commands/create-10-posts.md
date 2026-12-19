---
description: Soạn một lô tối đa 10 bài, chờ duyệt caption và brief visual rồi hoàn thiện bài và cập nhật dashboard.
argument-hint: "[brief, đường dẫn kế hoạch hoặc resume <mã-lô>]"
disable-model-invocation: true
---

# Sản xuất lô 10 bài

Đầu vào — $ARGUMENTS

Đọc `CLAUDE.md`, `output/README.md` và những file ngữ cảnh liên quan. Nếu đầu vào bắt đầu bằng `resume`, mở đúng `output/drafts/<ma-lo>.md` và dashboard, đối chiếu ID đã xuất với `posts/` rồi chuyển đến bước 4. Nếu không tìm thấy lô, nêu các mã lô đang mở để người dùng chọn.

## 1. Kiểm tra bài đã làm

Mở kế hoạch được chỉ định, các `posts/*/post.md`, bản nháp đang mở và dashboard. Nếu có kho bài ngoài dự án được phép xem, rà phần liên quan. Lập danh sách đối chiếu theo tình huống của ICP, luận điểm, ví dụ và CTA. Ghi nguồn đã kiểm tra. Nếu đề xuất nối tiếp chủ đề cũ, nêu luận điểm mới và ID bài cũ.

## 2. Lên ý tưởng

Dùng `content-ideation`. Ưu tiên vấn đề thật của ICP, trụ cột chưa đủ và chủ đề có tín hiệu hiệu suất. Dùng `viral-replication` khi có mẫu để phân tích. Ghi rõ tín hiệu nào có số liệu và góc nào đang là giả thuyết. Chọn 10 góc khác nhau, trừ khi người dùng yêu cầu ít hơn hoặc số góc đủ căn cứ ít hơn. Nêu lý do nếu chưa đủ.

## 3. Viết nháp và trình duyệt

- Soạn **toàn bộ caption** theo kênh, mỗi bài có một luận điểm, bằng chứng và CTA. Kiểm tra tên, số, nguồn, xưng hô, dấu tiếng Việt và mức khẳng định. Ghi mục cần xác minh trong ghi chú nội bộ.
- Với mỗi bài, ghi brief visual đủ để duyệt. Ảnh cá nhân ghi đường dẫn, quyền, tỷ lệ và cách crop. Infographic ghi kích thước, lưới, màu/font, toàn bộ chữ và nguồn. Carousel ghi tỷ lệ, số slide, vai trò và chữ chính từng slide theo `carousel-creation`. Nếu chọn chỉ chữ, ghi rõ trong brief.
- Lưu lô theo `output/drafts/batch-template.md` với ID `01`–`10` ổn định, phiên bản `v1` và trạng thái `chờ duyệt`. Cập nhật dòng lô trong dashboard.
- Trình bảng tóm tắt ID, phiên bản, hook, kênh và visual, kèm đường dẫn đến toàn bộ caption và brief. Đề nghị trả lời “Duyệt 01, 02 v1 cả caption và visual”, “Duyệt cả lô v1” hoặc ghi mục sửa. Kết thúc giai đoạn này trước mọi thao tác tạo ảnh, kết xuất carousel hoặc tải ảnh nguồn tới dịch vụ.

## 4. Áp dụng quyết định duyệt

Đọc quyết định mới của người dùng. Ghi ngày, ID, phiên bản và phạm vi. Ý kiến chỉ duyệt caption giữ bài ở trạng thái `chờ duyệt` đối với brief. Nếu yêu cầu sửa, cập nhật mục bị ảnh hưởng và tăng phiên bản rồi trình lại. Khi tiếp tục mà chưa có quyết định, trình trạng thái hiện tại. Chỉ chuyển sang sản xuất các bài đã có duyệt bám đúng phiên bản cho cả caption và brief, kể cả xác nhận định dạng chỉ chữ.

## 5. Tạo visual, xuất bài và đồng bộ dashboard

1. Xác nhận quyền ảnh và công cụ trước khi sản xuất. Với ảnh cá nhân, dùng ảnh được duyệt hoặc tạo biến thể trong phạm vi cho phép. Với infographic, dựng nền theo [mẫu](../../reference/infographic-style.md) rồi đặt chữ tiếng Việt bằng lớp văn bản có thể soát. Với carousel, chạy `carousel-creation` từ storyboard đã duyệt. Bản chỉ chữ có thể xuất trực tiếp.
2. Kiểm tra tệp mở được, thứ tự slide, dấu tiếng Việt, khung cắt, alt text và khớp brief. Nếu dịch vụ lỗi, thiếu ảnh hoặc công cụ, giữ lô ở `chờ visual`, ghi việc cần xử lý và tiếp tục các bài đã đủ điều kiện.
3. Lưu theo `posts/post-template.md`, đặt các visual đã kiểm tra cùng bài trong `visuals/`. Cấp và ghi lại ID bài trước khi xuất. Dùng cùng thư mục nếu chạy lại, giữ bài sẵn có nếu cùng ID và phiên bản đã được xuất. Dùng thư mục khác nếu ID trùng với một bài khác. Nếu có lỗi lúc ghi, phục hồi từ bản nháp trước khi đánh dấu `đã xuất`.
4. Đổi trạng thái nháp thành `đã xuất` và dùng `sẵn sàng` cho bài hoàn chỉnh. Cập nhật dòng lô, tổng số và dòng bài theo ID ngay sau từng bài thành công. Không đổi sang `đã đăng` trước khi có xác nhận đăng và URL.
5. Kiểm tra bài và visual bằng `node scripts/check-posts.mjs` nếu có Node.js, hoặc kiểm tra thủ công. Mở các liên kết mới trên dashboard để xác nhận chúng trỏ đúng lô và bài. Trả link dashboard và thống kê bài đã xuất, bài còn mở cùng lý do.
