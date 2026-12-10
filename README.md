# Portfolio Minh K.

Portfolio một trang bằng tiếng Anh, dùng Next.js và xuất được thành website tĩnh.

## Chạy local

```sh
npm ci
npm run dev
```

Mở http://localhost:3000. Chạy `npm run build` để xuất bản build vào `out/`.

## Cập nhật trước khi đưa lên mạng

- `app/content.ts` chứa thông tin liên hệ và danh sách dự án. Đặt poster và MP4 đã được phép công khai vào `public/media/`, rồi cập nhật tên, mô tả, poster, alt và đường dẫn `video` cho từng dự án. Dự án có video sẽ hiện trình phát khi mở thẻ.
- Điền `contactEmail` để mở ứng dụng email với brief đã soạn. Khi địa chỉ này còn trống, form cho khách sao chép brief và mở Upwork để gửi. Website không lưu hoặc gửi dữ liệu tự động.
- Xác nhận lại số liệu và nhận xét Upwork trong `app/page.tsx` trước khi đăng. Bản hiện tại dùng các số liệu trong PDF người dùng cung cấp và báo giá theo brief.
- Ảnh WebP trong `public/media/` là ảnh minh họa. Ảnh được tạo bằng imagegen từ prompt yêu cầu bộ ảnh 2×2 gồm phòng dựng, chai nước hoa trên nền cam, laptop trên nền xanh cobalt và cảnh podcast ánh tím, rồi cắt và nén thành từng ảnh riêng.
