# Bài 14 – 6 kỳ quan thiên nhiên Việt Nam

Trang giới thiệu 6 kỳ quan thiên nhiên Việt Nam theo bố cục lưới nhiều cột và tiêu đề đánh số `1`–`6`.

## Cấu trúc & kỹ thuật

- `index.html`: Dải tiêu đề, đoạn dẫn nhập tách riêng, lưới 6 thẻ `<article>` chứa `<figure>`/`<figcaption>` với thuộc tính `width`/`height` theo đúng kích thước gốc từng ảnh và `loading="lazy"` cho ảnh hàng dưới.
- `css/style.css`: Dải tiêu đề nền `#2E7D32` chữ `#FFEB3B`, ảnh viền 4 cạnh `#2E7D32` bo góc `6px`, CSS Grid `3 → 2 → 1` cột, biến CSS `:root`.
- `images/`: 6 ảnh kỳ quan (`1-vinh-ha-long.jpg` đến `6-phong-nha.jpg`).

> Ghi chú: Độ cao Fansipan sử dụng số liệu đo đạc chính thức hiện hành (`3.143 m`).

## Cách chạy

Mở `index.html` trực tiếp bằng trình duyệt hoặc qua Live Server.

- js/script.js: Tệp JavaScript tối thiểu theo cấu trúc repo, vì Bài 14 không yêu cầu xử lý tương tác bằng JavaScript.

## Mô tả bài tập

Bài tập giới thiệu sáu kỳ quan thiên nhiên Việt Nam bằng CSS Grid. Mỗi thẻ gồm ảnh, số thứ tự, tiêu đề và mô tả, có bố cục responsive. File `js/script.js` được bổ sung để đáp ứng cấu trúc bắt buộc của hệ thống nộp bài, dù bài không yêu cầu xử lý tương tác.
