# Bài 15 – Máy tính đơn giản

Ứng dụng máy tính gồm màn hình 2 dòng (phép tính nhỏ + kết quả lớn) và bàn phím lưới `4×5`.

## Cấu trúc & kỹ thuật

- `index.html`: Khung máy tính và màn hình hiển thị đồng thời biểu thức và kết quả.
- `css/style.css`: Vỏ `#111827` bo góc `16px`, màn hình `#022c22` chữ `#4ade80`, tách biệt nền trang để thấy rõ bóng đổ, biến CSS `:root`, responsive và dark mode.
- `js/script.js`: Bộ phân tích và tính biểu thức an toàn (không dùng `eval`/`Function`), hỗ trợ `+ − × ÷`, `%`, ngoặc lồng `()`, nhân ngầm, xử lý chia cho `0`, tránh lỗi số thực dấu phẩy động và hỗ trợ nhập từ bàn phím (`Enter`, `Backspace`, `Escape`).

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server.
