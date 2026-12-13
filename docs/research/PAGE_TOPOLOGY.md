# Bố cục tham chiếu

Nguồn khảo sát là https://www.editsbytony.com, khảo sát lại ngày 10/12/2026 bằng Chromium headless ở 1440, 768 và 390 px. Trang của Tony đã đổi sang giao diện V2: nền be cát, thẻ kính mờ, tiêu đề serif nâu đậm, nhấn cam. Ảnh tham chiếu mới nằm ở `docs/design-references/tony-1440.jpg` và `tony-390.jpg`. Giá trị CSS chi tiết nằm trong `docs/research/components/warm-glass-theme.spec.md`.

Trang của Minh giữ nội dung riêng và theo thứ tự phần của Tony:

| Edits by Tony | Portfolio Minh K. | Mô hình tương tác |
| --- | --- | --- |
| Nền cố định `.bgfx` (ánh sáng mờ, z-index -1) | Nền cố định với hai quầng sáng trôi chậm | thời gian |
| Header sticky dạng viên thuốc kính, logo giữa | Header sticky dạng viên thuốc kính, logo "minh k." giữa | cuộn (đổi bóng sau khi cuộn) |
| Hero căn giữa, h1 serif hai dòng hai màu, hai nút | Hero căn giữa "Good footage. / Better edits.", khung minh họa trình dựng bên dưới | tĩnh + hiện dần |
| Carousel Before and After, dải số liệu kính | Gallery có bộ lọc, thanh so sánh màu, dải số liệu Upwork | click |
| Track record: ba thẻ đánh giá | Hai thẻ đánh giá Upwork | tĩnh + hiện dần |
| Ticker chạy ngang | Ticker liệt kê loại video và kỹ năng của Minh | thời gian, dừng khi hover |
| What you get: thẻ kính có biểu tượng tròn màu đồng | What I edit: bốn thẻ dịch vụ cùng kiểu | hover |
| How it works: ba bước, đường ray sáng theo cuộn | Ba bước của Minh, cùng đường ray | cuộn |
| Pricing: nút chuyển hai nhóm có nền trượt | Booking options: One-off / Ongoing, cùng nút chuyển | click |
| FAQ căn giữa | FAQ căn giữa | click (details) |
| Form hai cột | Form chuẩn bị brief hai cột | nhập liệu |
| Footer nâu đậm | Footer nâu đậm | hover |
| Nút CTA dính đáy trên điện thoại | Nút "Get a quote" dính đáy dưới 860 px | cuộn |

Những phần của Tony không đưa vào trang Minh: thanh coupon, màn intro, tường video khuôn mặt khách hàng, carousel vòng cung, banner cookie. Chúng phụ thuộc vào nội dung và tài sản riêng của Tony.

## Cập nhật 12/12/2026: ghép ba phần từ Rivok Studio

Nguồn: https://rivok-studio.framer.media (template Framer bán $29), khảo sát bằng Chrome headless ở 1440, 768 và 390 px. Ảnh tham chiếu ở `docs/design-references/rivok/`, ảnh kiểm tra bản dựng ở `docs/design-references/qa/`, spec ở `docs/research/components/rv-*.spec.md`.

Thứ tự trang mới:

| Thứ tự | Phần | Nguồn | Mô hình tương tác |
| --- | --- | --- | --- |
| 0 | Header viên thuốc kính | Minh (link: About, Work, Process, Services, Reviews) | cuộn |
| 1 | About (`app/rv-about.tsx`) | bố cục Rivok About, lời của Minh, ảnh của Minh | tĩnh |
| 2 | Work (`app/rv-work.tsx`) | coverflow 3D của Rivok, video demo của Minh | kéo + bật về thẻ gần nhất; chạm thẻ giữa mở video có tiếng |
| 3 | Process (`app/rv-process.tsx`) | chữ PROCESS + dòng thời gian 5 bước của Rivok, 5 bước của Minh | chữ lớn trồi lên khi cuộn tới (một lần) |
| 4… | Số liệu Upwork, Before/after, Reviews, Ticker, Services, Booking, FAQ, Contact, Footer | trang Minh hiện có | như trước |

Đã bỏ: hero "Good footage. Better edits." (About thay vai trò mở đầu), carousel vòng cung `work-arc.tsx` (Work mới thay), process 3 bước cũ (Process mới thay).

Không dùng tài sản của Rivok: ảnh chân dung, video stock, ảnh PNG chữ PROCESS và số. Chữ PROCESS và số được dựng lại bằng font Anton; màu nhấn rgb(79, 5, 30) của Rivok được đổi sang đồng đậm `--rv-accent: #8A4A26` cho hợp nền be. Rivok dùng Lenis cho cuộn mượt; trang Minh không thêm vì các phần còn lại giữ cách cuộn hiện tại.

## Cập nhật 13/12/2026: bảng màu Forest Exhale

Chủ trang chọn bảng màu này cho toàn bộ website: Deep Teal `#0F3F3F` (chữ, nút tối, footer), Celadon `#B6D298` (nút chính, chấm nhấn, quầng sáng nền), Beige `#DCE2C8` (nền). Màu sage `#62886B` (pha 50% teal và 50% celadon) dùng cho dấu tick, sao và chữ nghiêng nhấn vì celadon quá nhạt trên nền beige. Biến màu nằm ở đầu `app/globals.css`. Các giá trị màu nâu và đồng trong `warm-glass-theme.spec.md` không còn dùng.
