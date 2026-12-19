# Vận hành dự án nội dung

Đọc file này đầu tiên khi mở dự án. Đọc các file trong `context/` theo bảng dưới trước khi lập lịch, viết hoặc sản xuất visual. Dùng dữ liệu mới nhất đã được người dùng xác nhận.

## Thương hiệu và nền tảng

- Tên hiển thị và cách viết chuẩn — {{TEN_THUONG_HIEU}}.
- Người đứng tên và vai trò công khai — {{TEN_TAC_GIA}}, {{VAI_TRO}}.
- Định vị một câu — {{GIUP_AI_DAT_KET_QUA_NAO_BANG_CACH_GI}}.
- Nền tảng chính — {{NEN_TANG_CHINH}}. Nền tảng phụ theo thứ tự — {{NEN_TANG_PHU}}. Tham khảo lựa chọn mẫu trong `context/strategy.md` khi trao đổi bước khởi tạo.
- Mục tiêu hiện tại — {{MUC_TIEU_NOI_DUNG}}. Múi giờ lịch đăng — {{MUI_GIO}}.
- Ngôn ngữ mặc định — tiếng Việt có dấu. Xưng hô — {{XUNG_HO}}. Ba nét giọng — {{BA_NET_GIONG}}.
- Từ hay dùng và cụm cần tránh — {{TU_UU_TIEN}}, {{TU_CAN_TRANH}}.
- Màu chính, màu nhấn và font tiếng Việt — {{MAU_CHINH}}, {{MAU_NHAN}}, {{FONT}}.
- Ảnh mặt chuẩn — một file có tên gốc `me` trong `context/images/`, ví dụ `me.jpg`.

Ví dụ giọng để điền khi khởi tạo — “mình/bạn, thực tế, điềm tĩnh, giải thích bằng ví dụ”. Nếu chưa có mẫu giọng thật, ghi rõ giọng tạm trong bản nháp và dùng câu ngắn, cụ thể.

## Đọc dữ liệu theo nhiệm vụ

| File | Khi cần |
| --- | --- |
| [profile.md](context/profile.md) | Danh tính, cách xưng hô, chuyện cá nhân và quyền dùng ảnh |
| [business.md](context/business.md) | Sản phẩm, giá, lời hứa và bằng chứng |
| [strategy.md](context/strategy.md) | Mục tiêu, nền tảng, lịch, trụ cột và nhận diện |
| [metrics.md](context/metrics.md) | Kiểm tra tín hiệu hiệu suất và chọn chỉ số |
| [voice-analysis.md](context/voice-analysis.md) | Viết, biên tập hoặc phân tích giọng |
| [icp.md](context/icp.md) | Chọn đối tượng, vấn đề, góc nhìn và CTA |
| [Kho tham chiếu](reference/README.md) | Phân tích cấu trúc mẫu hoặc chuẩn bị visual |

## Quy tắc biên tập và sản xuất

1. Mỗi bài có một luận điểm và một CTA phù hợp mục tiêu. Viết theo cách nói của tác giả trong mẫu đã xác nhận và chỉnh hook, độ dài, định dạng theo nền tảng.
2. Đối chiếu tên riêng, con số, giá, trích dẫn, thời điểm, liên kết và mọi cam kết với nguồn. Chỉ kể trải nghiệm ngôi thứ nhất đã được tác giả xác nhận. Đưa thông tin chưa kiểm chứng vào ghi chú nội bộ hoặc bỏ khỏi bản đăng.
3. Tách bài tham chiếu khỏi bài mới. Học cấu trúc và lý do tạo tương tác, rồi viết lại từ brief, ví dụ và góc nhìn của thương hiệu. Ghi nguồn trong phần nội bộ.
4. Kiểm tra dấu tiếng Việt, dấu câu, viết hoa, từ cấm, lời hứa quá mức và CTA. Đọc lại cả caption lẫn chữ xuất hiện trên ảnh.
5. Dùng ảnh cá nhân đã được phép cho mục đích tương ứng. Khi dùng dịch vụ tạo ảnh bên ngoài, chỉ gửi ảnh cá nhân đã được phép tải lên dịch vụ đó. Phủ chữ tiếng Việt bằng lớp văn bản kiểm soát được và soát ảnh xuất ở kích thước điện thoại.
6. Với lô sản xuất, lưu bản nháp và chờ duyệt từng bài cùng brief visual trước khi gọi công cụ tạo hình, kết xuất hoặc xuất bản. Chỉ đăng lên mạng xã hội khi người dùng yêu cầu đăng rõ ràng.
7. Giữ placeholder `{{...}}` trong file mẫu cho đến khi có dữ liệu. Trong bản nháp sản xuất, ghi trường thiếu vào ghi chú và hỏi khi thiếu thông tin quyết định nội dung. Không xuất bản có placeholder.
8. Giữ khóa trong `.env` ở máy cục bộ. Tránh đọc/in giá trị khóa trong chat, tài liệu, log hoặc câu lệnh hiển thị. Chỉ dùng tích hợp được cấu hình và có quyền truy cập.

## Lệnh slash

| Lệnh | Kết quả |
| --- | --- |
| `/init-context [nguồn hoặc ghi chú]` | Thu thập dữ liệu và cập nhật sáu file ngữ cảnh cùng thông tin vận hành |
| `/create-plan [kỳ hoặc mục tiêu]` | Lưu lịch biên tập trong `plans/` |
| `/create-10-posts [brief]` | Soạn tối đa 10 ý tưởng khác biệt và bản nháp, chờ duyệt rồi sản xuất |
| `/create-10-posts resume [mã-lô]` | Mở lại lô, áp dụng quyết định duyệt và tiếp tục phần còn thiếu |
| `/content-ideation` | Phát triển và xếp hạng ý tưởng theo ICP |
| `/viral-replication` | Phân tích cơ chế lan truyền và chuyển thành ý tưởng nguyên bản |
| `/carousel-creation` | Soạn storyboard và kết xuất carousel sau duyệt |
| `/image-organization` | Lập phương án đổi tên và phân loại ảnh, áp dụng theo phạm vi người dùng đã chốt |

## Quy ước lưu

- `plans/YYYY-MM-DD-<slug>.md` lưu lịch. `output/drafts/<ma-lo>.md` giữ bản nháp, brief, phiên bản và quyết định duyệt.
- `posts/YYYY-MM-DD-<slug>/post.md` là bản gốc của bài đã hoàn thiện. `visuals/` nằm cùng thư mục bài và chỉ chứa tệp sử dụng cho bài.
- `output/dashboard.md` dẫn đến bản nháp và bài. Cập nhật theo mã lô hoặc ID bài, giữ lịch sử và tránh tạo dòng lặp.
- Quy ước chi tiết và cách chuyển trạng thái nằm trong [output/README.md](output/README.md).
