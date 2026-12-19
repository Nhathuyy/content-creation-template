---
name: image-organization
description: Kiểm kê, lập bảng đổi tên và phân loại ảnh cá nhân cho sản xuất nội dung, giữ ảnh gốc và ghi quyền sử dụng.
---

# Đổi tên và phân loại ảnh

Đầu vào gồm thư mục nguồn, ảnh ứng viên, danh mục `context/images/README.md` và phạm vi thao tác người dùng đã yêu cầu. Đầu ra gồm bảng ánh xạ, bộ ảnh làm việc và danh mục quyền đã cập nhật.

1. Kiểm kê file ảnh trong phạm vi dự án. Ghi tên cũ, phần mở rộng, ngày chụp đáng tin cậy nếu có và nhóm dự kiến. Dùng metadata ngày chụp khi phù hợp. Ngày sửa file chỉ là tín hiệu tham khảo. Dùng `khong-ro-ngay` khi ngày chưa rõ.
2. Chọn ứng viên `me.<ext>` có mặt rõ, đủ sáng, đúng tác giả. Khi chưa biết ảnh chuẩn, trình ứng viên để người dùng chọn. Một ảnh chuẩn nằm ở thư mục gốc ảnh. Đưa ảnh bối cảnh vào `event/`, `lifestyle/` hoặc `work/`. Dùng `unclassified/` khi chưa rõ nội dung hoặc quyền.
3. Đặt tên dạng `YYYY-MM-DD-chu-de-01.ext` với slug viết thường, không dấu, giữ định dạng thật. Đối chiếu đường dẫn đích, trường hợp tên trùng khi bỏ qua hoa/thường và file đã có. Xác nhận các đường dẫn đã phân giải thuộc thư mục được phép. Bổ sung số thứ tự hoặc tái sử dụng ảnh giống hệt khi đã xác minh bằng hash.
4. Trình bảng cũ → mới, nhóm, mục đích và quyền. Mặc định sao chép từ kho gốc bên ngoài vào thư mục dự án. Áp dụng di chuyển hoặc thay ảnh chuẩn khi đã có chỉ dẫn cho thao tác đó, giữ phương án khôi phục. Khi có lỗi, dừng mục bị lỗi và ghi kết quả từng mục để chạy lại.
5. Kiểm tra tệp đích mở được rồi cập nhật danh mục và mọi đường dẫn đã đổi tên trong dự án. Ghi phạm vi đăng, chỉnh sửa AI và tải lên dịch vụ riêng từng ảnh. Chỉ mô tả người, địa điểm hoặc sự kiện khi đã biết và được phép ghi.
6. Gợi ý cách dùng theo giọng thương hiệu. Chọn ảnh thật phù hợp tình huống của caption và ghi mô tả tiếng Việt có dấu, trung tính, cùng alt text. Khi dùng cho infographic hoặc carousel, ghi vị trí đặt ảnh và việc cần crop trong brief, giữ phần chữ ở lớp văn bản riêng. Chỉ sử dụng ảnh mặt chuẩn cho biến thể tạo sinh khi quyền sử dụng bao gồm thao tác đó.

Báo số ảnh theo nhóm, ảnh đã chọn làm `me`, file trùng, mục chưa rõ và vị trí danh mục.
