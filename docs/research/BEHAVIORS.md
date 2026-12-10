# Hành vi tham chiếu

Khảo sát lại ngày 10/12/2026 trên giao diện V2 của Tony.

- **Hiện dần khi cuộn:** phần tử `[data-rv]` bắt đầu ở opacity 0, dịch xuống 26px, rồi về vị trí gốc với `opacity .8s cubic-bezier(.65,0,.35,1)` và `transform 1s cubic-bezier(.15,0,.2,1)`. Các phần tử cùng nhóm trễ nhau 90ms. IntersectionObserver dùng threshold 0.12 và rootMargin `0px 0px -6% 0px`. Hiệu ứng chỉ bật khi JS gắn `html.mo`, và tắt khi người dùng chọn giảm chuyển động.
- **Header:** dạng viên thuốc kính cao 62px. Sau khi cuộn, nền từ `rgba(255,255,255,.42)` lên `.58` và bóng đậm hơn, chuyển trong .4s. Dưới 860px ẩn các liên kết, chỉ còn logo và nút.
- **Ba bước:** đường ray dọc tô dần theo tiến độ cuộn. Mỗi bước sáng lên khi qua khoảng 60% chiều cao màn hình: số đổi từ vòng viền sang hình tròn màu đồng và phóng từ .86 lên 1 trong .6s.
- **Ticker:** chạy ngang 38s một vòng, tuyến tính, dừng khi hover.
- **Pricing:** nền tối trượt sang nút được chọn trong .7s; chữ đổi màu trong .5s.
- **Hover:** thẻ kính sáng lên từ `rgba(255,255,255,.38)` lên `.55`. Nút vàng nhích lên 1px, bóng đậm hơn và có vệt sáng lướt qua trong .9s. Mũi tên trong nút dịch 3px sang phải.
- **FAQ:** dùng details; dấu + màu cam xoay 45 độ khi mở.
- **Điện thoại:** dưới 860px có nút CTA dính đáy với nền chuyển từ trong suốt sang màu nền. Trang Minh chỉ hiện nút này giữa phần mở đầu và form.
- Không có thư viện cuộn mượt; trang dùng `scroll-behavior: smooth`.
