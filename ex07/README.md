# Bài 07 – Trang chương trình khuyến mãi dầu gội Double Rich

Trang tĩnh quảng bá chương trình khuyến mãi dầu gội Double Rich, xây dựng bằng HTML5 và CSS Grid theo đề bài Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa.

## Demo

![Giao diện trang khuyến mãi dầu gội Double Rich](../docs/screenshots/ex07.png)

## Mô tả

Trang gồm dải tiêu đề chính nền đỏ, dải tiêu đề phụ nền hồng nhạt và phần thân chia hai cột có vạch kẻ dọc ở giữa:

- **Cột trái:** ảnh sản phẩm DoubleRich.jpg nổi góc phải trên, kèm hai mục **Sản phẩm khuyến mãi** và **Đối tượng tham gia**.
- **Cột phải:** mục **Cách thức nhận giải** với điều kiện đổi quà và gửi phiếu trúng thưởng.

## Cấu trúc thư mục

```
ex07/
├── index.html
├── css/
│   └── style.css
├── images/
│   └── DoubleRich.jpg
└── README.md
```

## Cách chạy

Mở trực tiếp `ex07/index.html` bằng trình duyệt hiện đại (Chrome, Edge, Firefox, Safari), không cần cài thêm thư viện hay công cụ build.

Hoặc chạy bằng VS Code + extension Live Server: chuột phải vào `index.html` → **Open with Live Server**.

Hoặc dùng server tĩnh tại thư mục gốc repository:

```bash
git clone https://github.com/atusn2712/cse122-2551271230.git
cd cse122-2551271230
python -m http.server 8000
# mở http://localhost:8000/ex07/
```

## Nội dung kỹ thuật

- Bố cục hai cột bằng CSS Grid `grid-template-columns: 1fr 1px 1fr`, vạch phân cách dọc 1px ở cột giữa.
- Ảnh sản phẩm `float: right`, có thuộc tính `width="98" height="122"`, `loading="lazy"` và `decoding="async"`.
- Danh sách lồng nhau: mục tiêu đề ký hiệu vuông `□` chứa danh sách gạch đầu dòng bên dưới.
- Nhấn mạnh ngữ nghĩa bằng `<strong>` thay cho `<b>`.
- Cấu trúc HTML5: `main`, `article`, `header`, `section` với `aria-labelledby`.
- Biến CSS trong `:root` cho màu sắc, khoảng cách và cỡ chữ.
- Responsive: dưới 768px chuyển về một cột và ẩn vạch kẻ dọc.

## Tác giả

- **Tuấn** – sinh viên học phần Phát triển ứng dụng web cơ bản (CSE122), MSSV: 2551271230.
- GitHub: [atusn2712](https://github.com/atusn2712)
