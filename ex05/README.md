# Bài 05 – Trang giới thiệu Công ty Hoa tươi Nhân Ái

Trang tĩnh giới thiệu Công ty Hoa tươi Nhân Ái, xây dựng bằng HTML5 và CSS Grid theo đề bài Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa.

## Demo

![Hoa hồng Nhân Ái](images/Rose.gif)

## Cấu trúc dự án

```
ex05/
├── index.html
├── css/
│   └── style.css
└── images/
    └── Rose.gif
```

## Yêu cầu

- Trình duyệt hiện đại (Chrome, Edge, Firefox, Safari).
- Không cần cài đặt thêm thư viện hay công cụ build.

## Cài đặt và chạy

1. Tải hoặc clone repository.
2. Giữ nguyên cấu trúc thư mục `ex05/` như trên.
3. Mở `ex05/index.html` trực tiếp bằng trình duyệt.

Hoặc chạy bằng VS Code + extension Live Server: chuột phải vào `index.html` → **Open with Live Server**.

## Sử dụng

Trang gồm hai cột: cột trái là ảnh hoa hồng, cột phải gồm mục **Giới thiệu** (danh sách ký hiệu vuông), mục **Liên hệ** (danh sách ký hiệu tròn) và dòng bản quyền căn giữa.

## Nội dung kỹ thuật

- Bố cục 2 cột bằng `display: grid` với `grid-template-columns: 220px 1fr` và `gap: 24px`.
- Tiêu đề công ty màu hồng đậm `#C2185B`, cỡ 26px, căn giữa.
- Nhãn mục nền hồng `#FFC0CB` bằng biến CSS `--hong`.
- Danh sách vuông (`list-style-type: square`) và tròn rỗng (`list-style-type: circle`), `line-height: 1.9`.
- Dòng bản quyền màu xanh `#0000EE`, gạch chân, căn giữa.
- Cấu trúc ngữ nghĩa HTML5: `header`, `main`, `section`, `figure`, `footer`.
- Responsive: dưới 640px chuyển về một cột, ảnh căn giữa.

## Tác giả

- **Tuấn** – sinh viên học phần Phát triển ứng dụng web cơ bản (CSE122), MSSV: 2551271230.
- GitHub: [atusn2712](https://github.com/atusn2712)
