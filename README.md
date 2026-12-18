# CSE122 – Bài tập HTML5, CSS và JavaScript

Repository chứa các bài thực hành môn **Phát triển ứng dụng web cơ bản (CSE122)**, gồm chương 1 (HTML5 cơ bản & thẻ ngữ nghĩa), chương 2 (Lập trình tương tác với JavaScript) và chương 3 (CSS3 hiện đại — bố cục & hiệu ứng nâng cao). Mỗi thư mục `exNN` là một bài độc lập, dùng HTML5, CSS thuần và JavaScript thuần, không dùng thư viện ngoài.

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
├── ex14/          6 kỳ quan thiên nhiên Việt Nam
├── ex15/          Máy tính bỏ túi đơn giản
├── ex16/          Danh sách việc cần làm
├── ex17/          Kiểm tra dữ liệu biểu mẫu
├── ex18/          Bông điên điển & Hương vị miền Nam
├── ex19/          Mũi Né – Huyền bí và quyến rũ
├── ex20/          Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG
├── ex21/          Cổng thông tin 4 vùng CSS Grid Areas
├── ex22/          Chuyển đổi giao diện Sáng / Tối
├── ex23/          Thư viện ảnh Hover Zoom
├── ex24/          Bảng giá khoá học 3 gói
└── .gitignore
```

Mỗi bài có `exNN/index.html`, `exNN/css/style.css`, cùng `exNN/images/` nếu dùng ảnh. Các bài ex12–ex17 và ex22 có thêm `exNN/js/script.js`; ex18–ex21, ex23–ex24 dùng HTML/CSS thuần theo đề.

Máy tính ex15 phân tích biểu thức theo thứ tự ưu tiên, không dùng `eval` hay `Function`; phím `%` là phép chia lấy dư. Các bài ex14–ex24 dùng tài nguyên gốc được cung cấp và giữ nguyên tên ảnh theo đề, kể cả chữ hoa/chữ thường. Ex24 giữ đúng nội dung “Bootstrap 6” nhưng không nạp thư viện Bootstrap.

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

- Thư mục và tệp mã nguồn đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang; tên ảnh giữ đúng tên được chỉ định trong đề.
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
| **ex13** | **ex14** | **ex15** |
| ![ex13](docs/screenshots/ex13.png) | ![ex14](docs/screenshots/ex14.png) | ![ex15](docs/screenshots/ex15.png) |
| **ex16** | **ex17** | **ex18** |
| ![ex16](docs/screenshots/ex16.png) | ![ex17](docs/screenshots/ex17.png) | ![ex18](docs/screenshots/ex18.png) |
| **ex19** | **ex20** | **ex21** |
| ![ex19](docs/screenshots/ex19.png) | ![ex20](docs/screenshots/ex20.png) | ![ex21](docs/screenshots/ex21.png) |
| **ex22** | **ex23** | **ex24** |
| ![ex22](docs/screenshots/ex22.png) | ![ex23](docs/screenshots/ex23.png) | ![ex24](docs/screenshots/ex24.png) |

## Tác giả

- **Tuấn** – sinh viên CSE122, MSSV: 2551271230.
- GitHub: [@atusn2712](https://github.com/atusn2712)
- Email: tuanpanh27@gmail.com
