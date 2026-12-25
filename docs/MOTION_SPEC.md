# Motion Specification — Xưởng in nửa đêm

> Trạng thái: **Để phê duyệt · CHƯA triển khai website**.
> Căn cứ: `docs/ART_DIRECTION.md`, `DESIGN.md`, Taste Skill 2.6 (`references/motion.md`), Impeccable 4.13.20.
> Nguyên tắc: **chuyển động có chủ đích, một ngôn ngữ cho cả site, không animation đồng loạt lên mọi thành phần.**

---

## 1. Animation hierarchy

| Cấp | Vai trò | Phạm vi | Có / Không |
|---|---|---|---|
| **1. Khoảnh khắc lớn (Peak)** | Chuyển trang giữa 9 trang như lật một bản in mới | Hai màn mực đêm khép rồi mở, chữ hiện sau khi mở | **Có**, duy nhất ở cấp này; chiếm toàn màn hình, 1 lần mỗi lần đổi trang |
| **2. Mở đầu (Hero entrance)** | Đặt tác phẩm lên bàn in rồi hiện tên | Ảnh/tác phẩm settling từ `1.04` + fade; `<h1>` rise `24px`; câu định vị & nút lần lượt | **Có**, 1 lần khi tải trang, kết thúc trong ~900ms |
| **3. Reveal theo nhịp** | Dẫn mắt qua những đoạn mang nhịp | **Chỉ ~1/3 số section** (mở đầu, danh mục 6 bài, bản in lớn); chữ rise `16px`, ảnh fade + rise `14px` | **Có có chọn lọc**; bảng, danh sách dài, chú thích, footer đứng yên |
| **4. Micro-interaction** | Xác nhận thao tác | Nút đổi màu, gạch dưới trượt, tab đổi trạng thái, mốc timeline, lệch mực `1–2px` khi hover bản in | **Có**, 180ms |
| **5. Parallax nhẹ** | Chiều sâu có mục đích | **Chỉ 1 lớp giấy nền** ở mở đầu, dịch ≤ `24px` theo cuộn | **Có**, duy nhất; không áp dụng cho ảnh minh chứng |

Không dùng: bounce, vòng lặp vô hạn, xoay/spin, clip-path trang trí, glow, hiệu ứng giống nhau trên mọi card.

---

## 2. Duration, easing, stagger

| Token | Giá trị | Áp dụng |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22, 1, .36, 1)` | Hero entrance, reveal, hover, mở rộng |
| `--ease-curtain` | `cubic-bezier(.76, 0, .24, 1)` | Chuyển trang mực |
| `--dur-fast` | `180ms` | Hover / focus / đổi tab |
| `--dur-press` | `90ms` | Press (`scale(.97)`) |
| `--dur-text` | `600ms` | Reveal chữ |
| `--dur-image` | `600ms` | Ảnh fade + rise 14px |
| `--dur-hero` | `900ms` | Hero entrance trọn vẹn |
| `--dur-curtain-close` | `420ms` | Màn mực khép |
| `--dur-curtain-open` | `380ms` | Màn mực mở |
| `--dur-dialog` | `220ms` | Mở/đóng lightbox |
| `--stagger` | `70ms` | Giữa phần tử cùng nhóm; **tổng tối đa `240ms`** để không ai chờ vô hình |

Chỉ animate `transform`, `opacity`, `background-color`, `border-color`, `clip-path` của màn chuyển trang. Không animate `height`, `top`, `box-shadow`.

---

## 3. Stagger & scroll trigger

| Đối tượng | Trigger | Stagger | Ghi chú |
|---|---|---|---|
| Hero `library` | Load trang (`DOMContentLoaded`) | `70ms`: ảnh → tên → câu định vị → nút | Ảnh bắt đầu trước, cùng nhịp với tên; reduced-motion hiện ngay |
| Section mang nhịp | `IntersectionObserver`, `threshold: 0.15`, `rootMargin: '0px 0px -8% 0px'` | `70ms` giữa các phần tử trong cùng nhóm | Chạy **1 lần duy nhất**, rồi `unobserve`; không reset khi cuộn ngược |
| Ảnh trong gallery | Fade + rise `14px`, `600ms` | `70ms`, tối đa 3 ảnh cùng lúc | Ảnh thứ 4 trở đi hiện theo nhóm sau; không clip/scale |
| Bảng, danh sách dài, chú thích | **Không trigger** | — | Đứng yên để dễ đọc và dễ đối chiếu rubric |
| Parallax 1 lớp giấy nền | `requestAnimationFrame` trên scroll, chỉ ≥768px | — | Dịch `0 → 24px` trong phạm vi hero; tự tắt dưới 768px |

Một phần tử chỉ nhận **một** hiệu ứng: không lồng `data-reveal` bên trong khối đã tự reveal (tránh cộng dồn chuyển động).

---

## 4. Page transition

| Bước | Hành vi | Thời lượng |
|---|---|---|
| 1 | Click link nội bộ (không phải `target="_blank"`, không download, không neo `#`) → thêm lớp `.is-closing` lên `#page-veil`, hai màn mực đêm khép từ hai cạnh | `420ms`, `--ease-curtain` |
| 2 | Khi khép kín → `location.href = đích` | — |
| 3 | Trang mới tải → `#page-veil` bắt đầu ở trạng thái khép, thêm `.is-opening` → hai màn mở sang hai bên, để lộ nội dung đã sẵn sàng | `380ms`, `--ease-curtain` |
| 4 | Hero entrance chạy ngay khi màn mở | `900ms`, `--ease-out` |

Bàn phím: `Enter` trên link hoạt động như click; `Ctrl/Cmd+click`, middle-click, link ngoài, link PDF và `download` **bỏ qua veil**. Nếu JS lỗi hoặc tắt JS, trang vẫn điều hướng bình thường (veil mặc định ẩn).

---

## 5. Reduced-motion behavior

Khi `prefers-reduced-motion: reduce`:

- `#page-veil` **không hiển thị**, chuyển trang thẳng (không đóng/mở màn mực).
- Mọi `@keyframes`, `transition`, `animation` đặt `none !important`.
- Reveal: phần tử có `.reveal` ở ngay `opacity: 1; transform: none` từ đầu; không cần đợi `IntersectionObserver`.
- Parallax: không gắn listener.
- Hover: chỉ đổi màu, không dịch, không `scale(.97)`.
- Lightbox / tab / timeline: mở, đóng, chuyển trạng thái **tức thì**, vẫn giữ focus trap và điều hướng bàn phím đầy đủ.

---

## 6. Kiểm chứng khi triển khai

| Kiểm tra | Cách |
|---|---|
| Thời lượng & easing | Đối chiếu CSS với bảng mục 2; không có giá trị lạ ngoài token |
| Số section có reveal | Đếm trên mỗi trang ≤ ~1/3 số section; bảng/danh sách dài không có `.reveal` |
| Điều hướng bàn phím | Tab qua header, nút, tab B3, gallery; `Esc` đóng lightbox/menu |
| Reduced-motion | Bật chế độ giảm chuyển động trong trình duyệt → không veil, mọi nội dung hiện ngay |
| Hiệu năng | Chỉ dùng `transform`/`opacity`; `requestAnimationFrame` cho parallax; không thư viện animation |
