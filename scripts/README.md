# Script kiểm tra bài đã xuất

Từ thư mục dự án, chạy bằng Node.js.

```sh
node scripts/check-posts.mjs
```

Script kiểm tra `post.md` trong từng thư mục bài, ID khớp tên thư mục, placeholder còn sót, và tệp được liệt kê trong bảng visual. Giữ bảng từ mẫu bài, với cột đầu chứa đường dẫn tương đối dạng `visuals/cover.png` hoặc liên kết Markdown chỉ tới đường dẫn đó. Bài chỉ chữ ghi `chỉ chữ` thay cho hàng mẫu. Script báo đường dẫn lỗi và kết thúc có lỗi nếu phát hiện vấn đề.

Script đọc file tại chỗ. Dashboard được cập nhật theo quy trình trong [output](../output/README.md). Kiểm tra nội dung, tính mở được của ảnh và dấu tiếng Việt trên ảnh cần thực hiện lúc duyệt.
