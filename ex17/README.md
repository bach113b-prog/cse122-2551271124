# Bài 17 – Kiểm tra biểu mẫu bằng JavaScript

Form đăng ký tài khoản kiểm tra dữ liệu hoàn toàn bằng JavaScript trước khi gửi.

## Cấu trúc & kỹ thuật

- `index.html`: Form có `novalidate` để JS chủ động kiểm soát và hiển thị lỗi dưới từng ô; hỗ trợ `autocomplete`, `aria-describedby`, `role="status"`.
- `css/style.css`: Khung trắng viền `#fed7aa` bo góc `12px`, tiêu đề/nút `#c2410c`, viền và thông báo lỗi `#dc2626`, hợp lệ `#16a34a`, biến CSS `:root`, responsive.
- `js/script.js`: Kiểm tra họ tên không trống, email đúng định dạng bằng regex (đã `.trim()` và chặn `..`), mật khẩu `≥ 6` ký tự (không chỉ khoảng trắng), xác nhận mật khẩu không rỗng và khớp mật khẩu; tự động kiểm tra lại khi người dùng chỉnh sửa sau lần bấm gửi đầu tiên.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server.

## Mô tả bài tập

Bài tập kiểm tra form đăng ký tài khoản bằng JavaScript. Form kiểm tra họ tên, email, mật khẩu và xác nhận mật khẩu, hiển thị lỗi dưới từng trường và kiểm tra lại khi người dùng sửa dữ liệu.
