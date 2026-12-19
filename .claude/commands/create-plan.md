---
description: Lập kế hoạch biên tập theo kỳ, mục tiêu, ICP và nguồn lực đã xác nhận.
argument-hint: "[kỳ hoặc mục tiêu]"
disable-model-invocation: true
---

# Tạo kế hoạch nội dung

Brief — $ARGUMENTS

1. Đọc `CLAUDE.md`, `context/strategy.md`, `context/icp.md`, `context/business.md`, `context/metrics.md` và dashboard. Xác định kỳ, múi giờ, mục tiêu và nhịp. Nếu thiếu kỳ, dùng tuần kế tiếp theo múi giờ dự án và ghi giả định. Khi thiếu nền tảng hoặc mục tiêu và việc suy ra sẽ ảnh hưởng cả lịch, hỏi ngắn trước khi chốt.
2. Rà bài đã làm, nháp, lịch cũ và số liệu để tìm trụ cột thiếu, giờ/ngày đã dùng và thử nghiệm đang chạy. Dùng `content-ideation` để chọn vấn đề phù hợp ICP, bài có bằng chứng và góc chưa trùng.
3. Phân bổ theo ưu tiên nền tảng và năng lực sản xuất. Mỗi dòng có ID, ngày giờ, kênh, trụ cột, đối tượng, hook, luận điểm, CTA, visual, KPI và hạn duyệt. Với chủ đề chưa có ngày, dùng `backlog` và ghi điều kiện lên lịch.
4. Ghi mốc nền, mục tiêu và một thử nghiệm có biến cùng cửa sổ đo. Nếu analytics chưa có, đánh dấu việc thu thập dữ liệu trước khi đánh giá.
5. Lưu theo `plans/plan-template.md`. Dùng ngày đầu kỳ làm tiền tố. Cập nhật lịch có sẵn nếu brief nhắm tới đúng lịch đó và giữ ID. Trả liên kết, vài mốc quan trọng và các ID phù hợp để đưa vào `/create-10-posts`. Lệnh này dừng ở kế hoạch biên tập.
