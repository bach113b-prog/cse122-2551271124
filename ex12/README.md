# Bài 12 – In lịch

Ứng dụng web cho phép nhập Ngày / Tháng / Năm rồi bấm **In lịch** để hiển thị tờ lịch (năm, tháng, số ngày cỡ `52px`, thứ cỡ `18px`) và lời chào theo giờ hệ thống.

## Cấu trúc & kỹ thuật

- `index.html`: Form nhập liệu semantic và vùng hiển thị lịch (`aria-live="polite"`).
- `css/style.css`: Nền `images/Nen.gif` lặp, biến CSS `:root`, responsive và dark mode.
- `js/script.js`: Xử lý sự kiện `submit` bằng `addEventListener`, dùng `Date` (`getDay()`, `getMonth()`, `getHours()`), hỗ trợ chính xác cả năm `1`–`99` bằng `setFullYear()`, kiểm tra ngày hợp lệ (kể cả năm nhuận).
- `images/Nen.gif`: Ảnh nền trang.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server.
