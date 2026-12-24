# CSE122 – Bài thực hành Lập trình Web

Repository lưu trữ các bài thực hành môn **Lập trình Web (CSE122)** – Trường Đại học Thủy lợi (TLU), sử dụng HTML5, CSS3 và JavaScript thuần (không dùng build tool hay `package.json`).

## Cấu trúc thư mục

```text
cse122-2551271124/
├── .gitignore
├── README.md
├── ex01/ ... ex11/     # Chương 1: HTML5 & CSS3
├── ex12/ ... ex17/     # Chương 2: JavaScript & DOM
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js    # (các bài có xử lý JavaScript)
│   ├── images/         # Tài nguyên ảnh hoặc .gitkeep
│   └── README.md
└── ex18/ ... ex30/     # Các chương tiếp theo
```

## Danh sách bài tập Chương 2

| Thư mục | Tên bài | Nội dung & kỹ thuật chính |
| :--- | :--- | :--- |
| `ex12` | Bài 12 – In lịch | Nhập Ngày/Tháng/Năm, đối tượng `Date` (`getDay`, `getMonth`, `getHours`), sự kiện `addEventListener`, hiển thị lịch và lời chào theo buổi |
| `ex13` | Bài 13 – Đồng hồ số | Đồng hồ `hh:mm:ss` cập nhật mỗi giây bằng `setInterval`, hàm tách số thành 2 ảnh GIF (`00.gif`–`09.gif`), dấu `haicham.gif`, lời chào theo giờ |
| `ex14` | Bài 14 – 6 kỳ quan thiên nhiên Việt Nam | CSS Grid 3 cột responsive, thẻ `<figure>`/`<figcaption>`, ảnh viền `#2E7D32` bo góc `6px` |
| `ex15` | Bài 15 – Máy tính đơn giản | Bàn phím lưới 4×5, parser biểu thức an toàn (không dùng `eval`/`Function`), hỗ trợ `%`, ngoặc lồng `()`, bàn phím vật lý, hiển thị đồng thời phép tính và kết quả |
| `ex16` | Bài 16 – Danh sách việc cần làm | Thêm, xoá, đánh dấu hoàn thành (bấm cả nhãn công việc), kiểm tra chuỗi rỗng, cập nhật bộ đếm việc còn lại tức thì |
| `ex17` | Bài 17 – Kiểm tra biểu mẫu | Form đăng ký dùng `novalidate` + JavaScript validation, regex email chặt chẽ, kiểm tra mật khẩu và xác nhận khớp, hỗ trợ ARIA |

## Ảnh chụp minh họa Chương 2

| Bài 12 – In lịch | Bài 13 – Đồng hồ số |
| :---: | :---: |
| ![Bài 12 - In lịch](docs/screenshots/ex12.png) | ![Bài 13 - Đồng hồ số](docs/screenshots/ex13.png) |

| Bài 14 – 6 kỳ quan thiên nhiên Việt Nam | Bài 15 – Máy tính đơn giản |
| :---: | :---: |
| ![Bài 14 - 6 kỳ quan thiên nhiên Việt Nam](docs/screenshots/ex14.png) | ![Bài 15 - Máy tính đơn giản](docs/screenshots/ex15.png) |

| Bài 16 – Danh sách việc cần làm | Bài 17 – Kiểm tra biểu mẫu |
| :---: | :---: |
| ![Bài 16 - Danh sách việc cần làm](docs/screenshots/ex16.png) | ![Bài 17 - Kiểm tra biểu mẫu](docs/screenshots/ex17.png) |

## Cách chạy

1. Mở trực tiếp `exXX/index.html` bằng trình duyệt (Chrome, Edge, Firefox).
2. Hoặc mở thư mục dự án bằng VS Code và chạy **Live Server**.
3. Các bài Chương 2 không cần kết nối mạng hay cài đặt thư viện ngoài.

## Quy ước chất lượng

- Khai báo biến màu bằng CSS Custom Properties (`:root`).
- Hỗ trợ responsive trên desktop/tablet/mobile (`@media`).
- Hỗ trợ giao diện tối (`@media (prefers-color-scheme: dark)`).
- Khai báo `width`/`height` theo đúng tỷ lệ gốc cho thẻ `<img>` và dùng HTML5 ngữ nghĩa.
- Lịch sử commit tuân theo chuẩn Conventional Commits (`feat`, `style`, `docs`, `chore`).

## Tác giả

- **Họ và tên:** Trần Xuân Bách
- **MSSV:** 2551271124
- **GitHub:** https://github.com/bach113b-prog/cse122-2551271124
## Danh sách bài tập Chương 3

| Thư mục | Tên bài | Nội dung chính |
| :--- | :--- | :--- |
| `ex18` | Bài 18 – Trang bài viết kèm danh sách | Drop cap, ảnh nổi và danh sách 2 cột |
| `ex19` | Bài 19 – Trang giới thiệu địa danh | Ảnh nổi, viền nét đứt và `text-shadow` |
| `ex20` | Bài 20 – Hiệu ứng ảnh với CSS Filter | 13 hiệu ứng CSS Filter/Transform và JavaScript |
| `ex21` | Bài 21 – Bố cục trang 4 vùng | CSS Grid, menu, nội dung và quảng cáo responsive |
| `ex22` | Bài 22 – Chế độ Sáng / Tối | CSS Variables, class `.toi` và JavaScript |
| `ex23` | Bài 23 – Thư viện ảnh hiệu ứng Hover | CSS Grid, gradient overlay và phóng to ảnh |
| `ex24` | Bài 24 – Bảng giá 3 gói | Ba thẻ giá và gói Pro nổi bật |

## Mô tả phạm vi bài tập

Chương 2 tập trung vào thao tác DOM, sự kiện, đối tượng `Date`, đồng hồ GIF, máy tính, danh sách việc và kiểm tra biểu mẫu. Chương 3 mở rộng sang CSS Grid, Flexbox, CSS Filter, SVG filter, CSS Variables, hiệu ứng Hover và bố cục bảng giá responsive.
