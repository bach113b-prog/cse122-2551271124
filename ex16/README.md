# Bài 16 – Danh sách việc cần làm

Ứng dụng To-do cho phép thêm việc, bấm vào việc (hoặc ô đánh dấu) để gạch ngang hoàn thành, xoá việc và tự động cập nhật số việc chưa hoàn thành.

## Cấu trúc & kỹ thuật

- `index.html`: Thẻ ứng dụng kèm form nhập, vùng thông báo lỗi, danh sách và bộ đếm việc còn lại.
- `css/style.css`: Khung rộng `600px`, tiêu đề `#6d28d9`, kẻ nét đứt `#ede9fe`, checkbox tùy chỉnh viền `#a78bfa` / hoàn thành `#6d28d9`, nút xoá `#fde2e2` chữ `#b91c1c`, biến CSS `:root`, responsive và dark mode.
- `js/script.js`: Thao tác DOM bằng `addEventListener`, chặn chuỗi toàn khoảng trắng, khởi tạo sẵn 3 việc mẫu giống hình minh họa và cập nhật bộ đếm tức thì.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server.
