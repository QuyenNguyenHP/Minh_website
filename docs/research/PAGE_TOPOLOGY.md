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
