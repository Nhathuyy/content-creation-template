# Bản nháp, duyệt và dashboard

Mỗi lô nằm trong `drafts/<ma-lo>.md` và có một dòng riêng trên dashboard. Chọn mã `YYYY-MM-DD-<slug>` còn trống. Khi tiếp tục lô cũ, giữ nguyên mã lô, ID nháp và ID bài đã cấp. Đối chiếu trạng thái với tệp trên đĩa trước khi ghi tiếp.

| Trạng thái nháp | Khi dùng |
| --- | --- |
| `chờ duyệt` | Có caption và brief, chưa được phép tạo visual |
| `cần sửa` | Người dùng yêu cầu thay đổi hoặc có dữ kiện cần xác minh |
| `đã duyệt` | Người dùng đã duyệt phiên bản caption và brief |
| `chờ visual` | Đã duyệt nhưng còn thiếu tệp, quyền hoặc công cụ |
| `đã xuất` | Bài và visual đã kiểm tra nằm trong `posts/` |
| `bỏ qua` | Người dùng bỏ ý tưởng hoặc hoãn ngoài lô |

Trong nháp, ghi mỗi lần duyệt theo ID, phiên bản, phạm vi và ngày. Sửa nội dung hoặc brief đã duyệt thì đưa mục bị ảnh hưởng trở lại `chờ duyệt`. Bài hoàn chỉnh dùng `sẵn sàng`. Chuyển sang `đã đăng` khi đã có xác nhận đăng và URL bài.

Sửa đúng dòng có cùng mã lô hoặc ID bài trên dashboard. “Còn mở” tính các nháp đang chờ duyệt, cần sửa, đã duyệt hoặc chờ visual. Liên kết từ dashboard tới bài và bản nháp bằng đường dẫn tương đối. Giữ quyết định và ghi chú của lô khi cập nhật thống kê.
