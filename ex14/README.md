# Bài 14 – 6 kỳ quan thiên nhiên Việt Nam

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam theo bố cục lưới nhiều cột, ảnh chữ so le và tiêu đề đánh số `1`–`6`.

## Cấu trúc & kỹ thuật

- `index.html`: Dải tiêu đề, đoạn dẫn nhập tách riêng, lưới 6 thẻ `<article>` chứa `<figure>`/`<figcaption>` với thuộc tính `width`/`height` theo đúng kích thước gốc từng ảnh, `loading="lazy"` cho ảnh hàng dưới và `<footer>` ghi thông tin sinh viên/nguồn tư liệu.
- `css/style.css`: Dải tiêu đề nền `#2E7D32` chữ `#FFEB3B`, ảnh viền 4 cạnh `#2E7D32` bo góc `6px`, CSS Grid `3 → 2 → 1` cột, đảo vị trí ảnh/chữ so le bằng `:nth-child(even)`, biến CSS `:root` và dark mode.
- `images/`: 6 ảnh kỳ quan (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`).

> Ghi chú: Độ cao Fansipan sử dụng số liệu đo đạc chính thức hiện hành (`3.143 m`).

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server.
