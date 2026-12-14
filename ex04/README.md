# Bài 04 – Trang giới thiệu thành phố Đà Nẵng

Trang tĩnh giới thiệu Đà Nẵng – "thành phố đáng sống", xây dựng bằng HTML5 và CSS thuần theo đề bài Chương 1: HTML5 Cơ Bản & Thẻ Ngữ Nghĩa.

## Demo

![Toàn cảnh Đà Nẵng về đêm bên sông Hàn](images/da-nang.jpg)

## Cấu trúc dự án

```
ex04/
├── index.html
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Yêu cầu

- Trình duyệt hiện đại (Chrome, Edge, Firefox, Safari).
- Không cần cài đặt thêm thư viện hay công cụ build.

## Cài đặt và chạy

1. Tải hoặc clone repository.
2. Giữ nguyên cấu trúc thư mục `ex04/` như trên.
3. Mở `ex04/index.html` trực tiếp bằng trình duyệt.

Hoặc chạy bằng dòng lệnh:

```bash
git clone https://github.com/atusn2712/cse122-2551271230.git
cd cse122-2551271230
python -m http.server 8000
# mở http://localhost:8000/ex04/
```

Hoặc chạy bằng VS Code + extension Live Server: chuột phải vào `index.html` → **Open with Live Server**.

## Nội dung kỹ thuật

- Tiêu đề 2 dòng bằng `<h1>` kết hợp `<span>` (`display: block`), dòng 2 nhỏ hơn với `font-size: 0.7em`.
- Ảnh banner toàn chiều rộng bài viết, cao tối đa 280px, `object-fit: cover`, bo góc 8px.
- Chữ cái đầu mỗi đoạn kiểu drop cap màu đỏ `#C62828` bằng `p::first-letter`.
- Thanh tiêu đề phụ nền `#1565C0`, chữ trắng, căn phải.
- Bố cục responsive với `@media (max-width: 640px)`.
- Hiệu ứng `transform: scale(1.02)` khi rê chuột lên ảnh banner.
- Cấu trúc ngữ nghĩa HTML5: `header`, `main`, `article`, `section`, `figure`, `footer`.

## Tác giả

- **Tuấn** – sinh viên học phần Phát triển ứng dụng web cơ bản (CSE122), MSSV: 2551271230.
- GitHub: [atusn2712](https://github.com/atusn2712)
