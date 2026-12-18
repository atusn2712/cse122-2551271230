# CSE122 – Bài tập HTML5 và CSS

Repository chứa các bài thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)**, gồm chương 1 (HTML5 cơ bản & thẻ ngữ nghĩa) và chương 2 (Lập trình tương tác với JavaScript). Mỗi thư mục `exNN` là một bài độc lập, dùng HTML5, CSS thuần và JavaScript thuần, không dùng thư viện ngoài.

## Cấu trúc thư mục

```
cse122-<ma-sinh-vien>/
├── ex01/          Trang thơ "Bốn mùa"
├── ex02/          Quảng cáo tour du lịch Hành trình Trung Hoa
├── ex03/          Trang giới thiệu di sản Vịnh Hạ Long
├── ex04/          Trang giới thiệu thành phố Đà Nẵng
├── ex05/          Trang giới thiệu Công ty Hoa tươi Nhân Ái
├── ex06/          Bảng danh sách các món ngon Hà Nội
├── ex07/          Trang quảng cáo dầu gội Double Rich
├── ex08/          Trang hỏi đáp "Ai? Cái gì? Ở đâu?"
├── ex09/          Hồ sơ cá nhân
├── ex10/          Trang liên hệ
├── ex11/          Thư viện ảnh Việt Nam
├── ex12/          Ứng dụng in lịch tờ theo Ngày – Tháng – Năm
├── ex13/          Đồng hồ số điện tử thời gian thực
└── .gitignore
```

Mỗi bài giữ đúng cấu trúc bắt buộc: `exNN/index.html`, `exNN/css/style.css`, `exNN/images/` nếu bài có ảnh; từ `ex12` có thêm `exNN/js/script.js`.

## Cách chạy

Mở trực tiếp tệp `index.html` của từng bài bằng trình duyệt:

```bash
# ví dụ mở bài 04
start ex04/index.html          # Windows
# hoặc chạy server tĩnh tại thư mục gốc
python -m http.server 8000
# rồi mở http://localhost:8000/ex04/
```

Có thể dùng VS Code + extension **Live Server**: chuột phải vào `exNN/index.html` → *Open with Live Server*.

## Kiểm tra tĩnh

```bash
# quét các bài được chọn (bỏ trống tham số sẽ quét tất cả exNN)
node tools/check-exercises.mjs ex08 ex09 ex10 ex11
# xuất kết quả dạng JSON để đối chiếu
node tools/check-exercises.mjs --json ex08 ex09 ex10 ex11
```

## Bài 12 – In lịch tờ theo Ngày – Tháng – Năm

- Tờ lịch bloc 4 dòng: Năm (đỏ `#C62828`, 14px), Tháng (xanh `#1565C0`, 18px), Số ngày (đỏ `#C62828`, 52px, in đậm), Thứ trong tuần (xanh `#1565C0`, 18px).
- Thứ được tính từ `new Date(year, monthIndex, day)` và định dạng bằng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Lời chào in nghiêng màu `#C62828` theo giờ máy: sáng (trước 12h), chiều (12h–17h), tối (từ 18h).
- Biểu mẫu viền xanh 2px `#1565C0` gồm 3 ô nhập số và nút “In lịch”; sự kiện `submit` dùng `event.preventDefault()` nên cập nhật ngay mà không tải lại trang.
- Ngày không tồn tại (ví dụ 31/02) bị chặn bằng thông báo lỗi thay vì tự cuộn sang tháng sau.

## Công nghệ

- HTML5: thẻ ngữ nghĩa `header`, `main`, `article`, `section`, `figure`, `footer`.
- CSS3: Flexbox, CSS Grid, biến CSS (`:root`), `float`, `object-fit`, media query.
- JavaScript thuần (ES6): `Date`, `Intl.DateTimeFormat`, xử lý sự kiện `submit` với `preventDefault()`.
- Không dùng framework hay thư viện ngoài.

## Quy ước

- Thư mục và tệp đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang.
- Mỗi bài một thư mục `exNN`, ảnh đặt trong `exNN/images/`.
- Commit theo Conventional Commits: `feat:`, `style:`, `fix:`, `docs:`.

## Ảnh giao diện

| | | |
|:--:|:--:|:--:|
| **ex01** | **ex02** | **ex03** |
| ![ex01](docs/screenshots/ex01.png) | ![ex02](docs/screenshots/ex02.png) | ![ex03](docs/screenshots/ex03.png) |
| **ex04** | **ex05** | **ex06** |
| ![ex04](docs/screenshots/ex04.png) | ![ex05](docs/screenshots/ex05.png) | ![ex06](docs/screenshots/ex06.png) |
| **ex07** | **ex08** | **ex09** |
| ![ex07](docs/screenshots/ex07.png) | ![ex08](docs/screenshots/ex08.png) | ![ex09](docs/screenshots/ex09.png) |
| **ex10** | **ex11** | **ex12** |
| ![ex10](docs/screenshots/ex10.png) | ![ex11](docs/screenshots/ex11.png) | ![ex12](docs/screenshots/ex12.png) |
| **ex13** | | |
| ![ex13](docs/screenshots/ex13.png) | | |

## Tác giả

- **Tuấn** – sinh viên CSE122, MSSV: 2551271230.
- GitHub: [@atusn2712](https://github.com/atusn2712)
- Email: tuanpanh27@gmail.com
