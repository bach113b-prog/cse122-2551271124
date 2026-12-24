# Bài 13 – Đồng hồ số

Đồng hồ số `hh:mm:ss` tự động cập nhật mỗi giây bằng ảnh chữ số GIF (`00.gif`–`09.gif`) và `haicham.gif`, kèm lời chào theo giờ hệ thống.

## Cấu trúc & kỹ thuật

- `index.html`: Vùng đồng hồ `role="timer"` và lời chào.
- `css/style.css`: Nền đồng hồ `#000000`, ảnh cao `52px`, biến CSS `:root`, responsive.
- `js/script.js`: Dùng `Date` và `setInterval`, tách hàm đổi mỗi số thành cặp 2 ảnh (hàng chục + hàng đơn vị), tái sử dụng node `<img>` và gán `width`/`height` theo đúng tỷ lệ gốc (`16×21` → `40×52`).
- `images/`: Bộ ảnh `00.gif` → `09.gif` và `haicham.gif`.

> Lưu ý: Đề chữ ghi lời chào bên cạnh nhưng hình minh họa PDF xếp lời chào bên dưới đồng hồ — bài làm bố trí theo hình minh họa để rõ ràng trên cả desktop và mobile.

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server.

## Mô tả bài tập

Bài tập tạo đồng hồ số theo định dạng giờ, phút, giây. Mỗi chữ số được ghép từ ảnh GIF riêng, đồng hồ cập nhật mỗi giây và lời chào thay đổi theo buổi trong ngày.
