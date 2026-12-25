# Component Specification — Xưởng in nửa đêm

> Trạng thái: **Để phê duyệt · CHƯA triển khai website**.
> Căn cứ: `docs/ART_DIRECTION.md`, `DESIGN.md`, Taste Skill 2.6, Impeccable 4.13.20 (`detect`).
> Quy tắc chung: không ép mọi section vào cùng một kiểu card; không lift/shadow khi hover; mọi trạng thái đều phải đạt WCAG AA.

---

## 1. Header / Navigation

| Thuộc tính | Đặc tả |
|---|---|
| Cấu trúc | `<header class="site-header">` cố định `top: 0`, nền `--color-primary`, chiều cao `64px`, trong `<nav aria-label="Điều hướng chính">` có 3 link: `Giới thiệu` (`index.html`), `Dự án` (`projects.html`), `Tổng kết` (`summary.html`). Trang hiện tại có `aria-current="page"` |
| Nhận diện bài | Khi ở `baiN.html`, link `Dự án` giữ `aria-current="page"` + gạch dưới màu `--pass-*` của bài đó; breadcrumb `Dự án / Bài N` nằm dưới header, **không phải eyebrow tiêu đề** |
| Màu | Nền `#121019`; chữ mặc định `#b7aebf`; hiện tại/sáng `#eae3d6`; gạch dưới `--pass-*` |
| State | Default / Hover (chữ sáng + gạch dưới, 180ms) / Focus (viền 2px `--pass-amber`, offset 3px) / Active (`aria-current`) |
| Mobile ≤ 767px | 3 link gập vào nút `Menu` ≥ 44×44px; mở panelFull-width dưới header; Esc hoặc chạm ngoài đóng; focus quay lại nút Menu |

---

## 2. Hero

| Biến thể | Dùng ở | Cấu trúc |
|---|---|---|
| `library` | `index.html`, `projects.html`, `bai1..6.html` | Lưới 5/7 trên ≥768px: cột trái tên/tiêu đề + một câu định vị + nút; cột phải một tác phẩm đại diện (ảnh tiêu biểu của bài hoặc bản in phóng to) trên tấm giấy `--color-surface`, lệch nhẹ so với lề. Không eyebrow phía trên `<h1>` |
| `script` | `summary.html` | Một câu đặt hơi lệch giữa ở cỡ đọc được, tên Trần Ngọc Yến hơi to hơn, link đi tiếp gần tên; cạnh xa để trống |

Mọi hero chỉ có **một câu định vị ngắn** (≤ 2 dòng trên desktop) và **một hành động chính**; chi tiết dời xuống section sau.

---

## 3. Buttons

| Biến thể | Default | Hover | Focus | Active | Disabled |
|---|---|---|---|---|---|
| `.btn-ink` | Nền `--color-surface`, chữ `--color-text`, radius `2px`, padding `12px 20px` | Nền `--color-surface-deep`; gạch dưới mực trượt | Viền 2px `--pass-amber`, offset 3px | `scale(.97)` 90ms | `opacity: .5`, `cursor: not-allowed` |
| `.btn-outline` | Viền 1px `--color-border-strong`, chữ `--color-text-on-dark`, nền trong suốt | Viền `--color-text-on-dark`, nền `#1a1723` | Như trên | `scale(.97)` | Như trên |
| `.btn-text` | Chữ `--color-text-on-dark`, gạch dưới 1px mờ | Gạch dưới đậm | Như trên | — | — |

Nhãn 2–4 từ, gọi đúng hành động: *Xem sáu bài*, *Mở báo cáo PDF*, *Phóng to ảnh*, *Bài tiếp theo*. Nút PDF luôn kèm số trang (`Mở báo cáo · 6 trang`). Không gắn chữ trắng lên `--pass-rose`.

---

## 4. Section headings

- `<h2>` `Noto Serif Display` 500, cỡ `clamp(1.55rem, 2.8vw, 2.6rem)`, không kicker, không chip, không gạch trang trí.
- Nếu cần ngữ cảnh (ví dụ "Mục tiêu học tập"), chính tiêu đề chứa cụm đó, hoặc ngữ cảnh nằm trong câu mở đầu phía dưới.
- Giữ khoảng trắng `48–96px` trước mỗi `<h2>` để đổi nhịp giữa các khối.

---

## 5. Project cards (3 biến thể, không lặp khuôn)

| Biến thể | Vị trí | Hình thái |
|---|---|---|
| **Bản in phóng to** | Bài đầu tiên trong Featured Work, mở đầu `projects.html` | Ảnh đại diện chiếm ~55% chiều ngang, tên bài đặt cạnh cạnh dưới, gáy trái `--pass-*` 4px |
| **Dải contact sheet** | `projects.html` | Một bản lớn + năm bản nhỏ xếp lệch theo thứ tự B2–B6; mỗi ô có tên bài + số ảnh, hover đổi màu gáy |
| **Dòng mục lục** | Featured Work (`index.html`) | Một dòng = một bài: gáy màu 4px + tên bài + một câu mô tả + `13 ảnh · 6 trang`; không viền hộp, chỉ gạch ngăn mỏng |

Trạng thái: hover đổi màu gáy/tên (180ms), focus viền 2px `--pass-amber`, active (đang mở) giữ gáy đậm. Không lift, không shadow.

---

## 6. Project detail layouts

| Bài | Bố cục riêng | Thành phần đặc thù |
|---|---|---|
| 1 | Cây thư mục + dải 13 ảnh | Cây `thuchanh_TranNgocYen/` bằng HTML ngữ nghĩa (`<ul>`), không SVG trang trí; gallery B1–B11 |
| 2 | Bảng xếp hạng + khung chờ | `<table>` 10 nguồn × 5 tiêu chí trên `--color-surface`; thanh điểm màu `--pass-rose`; khung chờ toán tử/ảnh là `<figure>` có nhãn |
| 3 | Tab 3 cột so sánh | `role="tablist"` 3 tác vụ; 3 cột Căn bản / Cải tiến / Nâng cao; 8 ảnh gắn đúng ô |
| 4 | Dòng thời gian 7 ngày | Trục ngang 09/11 → 15/11; bảng 4 công cụ mỗi khổ một dạng; gallery 9 ảnh |
| 5 | Ba cửa sổ AI + bài viết | Ba khối cạnh nhau (Claude / AI Chat / Firefly) + cột bài viết rộng `68ch`; 5 ảnh Hình 1–5 |
| 6 | Ba tờ chính sách + 6 nguyên tắc | Ba khối giấy lệch góc; bảng 4 prompt/đầu ra/xử lý; 6 nguyên tắc là tâm điểm; infographic + 8 nguồn |

Mỗi trang chi tiết có breadcrumb, pager `← Bài trước / Bài tiếp theo →`, và một nút mở PDF gốc cạnh phần kết luận.

---

## 7. Media gallery

| Thuộc tính | Đặc tả |
|---|---|
| Cấu trúc | `<figure class="media-item">` chứa `<img loading="lazy" alt="...">` + `<figcaption>` ngay dưới; bọc trong `<div class="gallery" data-gallery>` |
| Bố cục | Giữ tỉ lệ gốc, không crop méo; desktop 2–3 cột tùy nhóm, mobile 1 cột + phần ảnh tiếp theo ló ra |
| Hover | Đổi màu khung `--color-surface-deep`, không lift/shadow |
| Click | Mở `<dialog>` lightbox: ảnh phóng to + chú thích + bộ đếm `3 / 13` + nút `←` `→` `Đóng` |
| Bàn phím | `←` `→` chuyển ảnh, `Esc` đóng, focus trap trong dialog, trả focus về ảnh đã click |
| Mobile | Chạm mở; vuốt trái/phải chuyển ảnh; nút đóng ≥ 44×44px |

---

## 8. PDF preview

| Thuộc tính | Đặc tả |
|---|---|
| Cấu trúc | Khung `.pdf-preview` gồm thanh thông tin (tên bản, số trang, kích thước) + vùng xem trước (ảnh trang đầu hoặc `<iframe>`) + hai nút: **Xem bản gốc** (`target="_blank" rel="noopener"`) và **Tải PDF** (`download`) |
| Màu | Viền `--color-border`, thanh thông tin `--color-secondary`, chữ `--color-text-on-dark` |
| Mobile < 768px | Ẩn iframe, chỉ hiện ảnh trang đầu + nút *Xem bản gốc* để tránh tải PDF nặng trên di động |
| Trạng thái | Default / Hover nút đổi nền / Focus viền `--pass-amber`; không spinner (tài sản tĩnh) |

---

## 9. Before/After comparison (B3)

| Thuộc tính | Đặc tả |
|---|---|
| Cấu trúc | `<div role="tablist">` với 3 tab `Tóm tắt học thuật` / `Giải thích khái niệm` / `Tạo câu hỏi TOEIC`; mỗi panel có 3 cột `Căn bản` / `Cải tiến` / `Nâng cao` |
| Nội dung mỗi ô | Mức ràng buộc, trích đoạn prompt, điểm mạnh, hạn chế, đánh giá, ảnh minh chứng (nếu có) |
| Điểm nhấn | Cột `Cải tiến` có gạch dưới `--pass-amber` (không tô nền cả cột) |
| State | Tab `aria-selected="true"` gạch dưới `--pass-amber`; hover đổi màu chữ; focus viền 2px; `←` `→` đổi tab |
| Mobile | Tab cuộn ngang; 3 cột xếp dọc, giữ thứ tự đọc |

---

## 10. Timeline (B4)

| Thuộc tính | Đặc tả |
|---|---|
| Cấu trúc | Trục ngang 7 mốc `09/11` → `15/11/2026`, mỗi mốc gồm ngày, công cụ chính, hoạt động, ảnh liên quan (nếu có) |
| Màu | Gạch trục `--color-border-on-paper`, mốc `--pass-violet`, chữ `--color-text` |
| Điều hướng | Cuộn ngang tự nhiên + hai nút `←` `→` rõ ràng trên mọi kích thước; trên 320px mỗi mốc chiếm ~85% chiều rộng |
| State | Mốc hover đổi dày nét, focus nút cuộn viền `--pass-amber` |

---

## 11. Footer

- Nền `--color-secondary`, chữ `--color-text-on-dark-muted`, link sáng hơn khi hover.
- Nội dung: *Trần Ngọc Yến · MSSV 25032852 · K70 Văn học B*, link `Giới thiệu`, `Dự án`, `Tổng kết`, link repo GitHub, một dòng dẫn nguồn 6 báo cáo gốc.
- Không thêm badge, không đếm lượt xem, không biểu tượng mạng xã hội trang trí.

---

## 12. Loading & Empty states

| Trường hợp | Xử lý |
|---|---|
| Tải trang | Không spinner: HTML tĩnh hiện ngay; font `display=swap`, ảnh `loading="lazy"` có `width`/`height` để không dịch layout |
| Bài 2: toán tử & ảnh chụp kết quả tìm kiếm chưa có | `<figure class="slot-empty">` kích thước ổn định, viền nét đứt `--color-border-on-paper`, nền `--color-surface`, nhãn: *"Khung dành cho ảnh chụp kết quả tìm kiếm và toán tử nâng cao (chưa có trong báo cáo gốc)"* |
| Bài 6: file infographic riêng chưa có | Hiện 1 ảnh infographic trích từ DOCX (đã có thật); dưới đó khung `.slot-empty` nhãn *"Khung dành cho bản infographic riêng (.png/.svg) nếu bạn muốn thay thế"* |
| Không dùng | `<img src="">`, `src="#"`, ảnh placeholder xám vô nghĩa (Impeccable `broken-image`) |

> Chỉ những chỗ **thực sự thiếu dữ liệu/ảnh** mới có ghi chú chờ bổ sung. Mọi đoạn văn tự sự, cảm nhận, mô tả quy trình do bạn giao viết hộ đều trình bày như nội dung hoàn chỉnh, không gắn nhãn nháp.
