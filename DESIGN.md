# Design System — Xưởng in nửa đêm (Moonlit Screenprint)

> Trạng thái: **Design System để phê duyệt · CHƯA triển khai website**.
> Căn cứ: `docs/ART_DIRECTION.md` (đã phê duyệt), `PRODUCT.md`, Taste Skill 2.6, Impeccable 4.13.20 (`context` + `detect --json`).
> Ngôn ngữ giao diện: tiếng Việt. Mode: **Experience** (portfolio, tác phẩm dẫn, chrome lùi).

---

## 1. Design tokens

### 1.1 Color tokens

**Nền & bề mặt (primary / secondary / surface)**

| Token | Hex | Vai trò |
|---|---|---|
| `--color-primary` | `#121019` | Nền đêm chủ đạo, vùng mở đầu, thanh điều hướng |
| `--color-secondary` | `#1a1723` | Nền phụ, vùng chuyển nhịp, pager, footer |
| `--color-surface` | `#e9e2d4` | Tấm giấy mộc: nội dung dài, bảng, gallery, PDF preview |
| `--color-surface-deep` | `#ded5c3` | Giấy sâu: lề bản in, khung ảnh, tầng chồng không dùng shadow |
| `--color-surface-raised` | `#f3ede1` | Giấy sáng nhất cho ô nhập/đọc nổi bật |
| `--color-border` | `#3a3245` | Viền trên nền đêm |
| `--color-border-on-paper` | `#b9ad9b` | Viền trên giấy |
| `--color-border-strong` | `#6d6078` | Viềnfocus / viền tương tác rõ |

**Chữ (text)**

| Token | Hex | Dùng trên | Tỷ lệ tương phản |
|---|---|---|---|
| `--color-text` | `#1c1722` | `--color-surface` / `--color-surface-raised` | ~12.7:1 |
| `--color-text-muted` | `#51485a` | Giấy mộc | ~6.4:1 |
| `--color-text-on-dark` | `#eae3d6` | `--color-primary` / `--color-secondary` | ~14.4:1 |
| `--color-text-on-dark-muted` | `#b7aebf` | Nền đêm | ~8.6:1 |

**Sáu accent (spot-color, mỗi bài một màu)**

| Token | Hex | Bài | Dùng làm chữ trên giấy? | Dùng làm chữ trên nền đêm? |
|---|---|---|---|---|
| `--pass-blue` | `#8fb6cf` | Bài 1 | Không (thấp) | **Có** (~9.1:1 trên `#121019`) |
| `--pass-rose` | `#b85a72` | Bài 2 | Chỉ làm gạch/viền, **không làm chữ trắng đè** (`#fff` trên `#b85a72` = 4.4:1 < AA) | **Có** (~5.2:1) |
| `--pass-amber` | `#d6a45c` | Bài 3 | Không | **Có** (~9.5:1) |
| `--pass-violet` | `#9c87b8` | Bài 4 | Không | **Có** (~6.7:1) |
| `--pass-moss` | `#8fa07c` | Bài 5 | Không | **Có** (~6.9:1) |
| `--pass-clay` | `#c07d63` | Bài 6 | Không | **Có** (~6.5:1) |

> **Quy tắc tương phản bắt buộc (sửa lỗi Impeccable `low-contrast`):** spot-color luôn là **mực in làm gạch, viền, nền dải màu có chữ `--color-text`**, hoặc **chữ đặt trên nền đêm**. Tuyệt đối không đặt `#ffffff` lên `--pass-rose` hay `#eae3d6` lên `--color-surface`. Nếu cần nút nền hồng rượu, dùng chữ `#121019` (~5.6:1) hoặc đổi nền sang `#9e485e` với chữ trắng (~6.1:1).

### 1.2 Typography scale

| Cấp | Font | Cỡ | Line-height | Letter-spacing | Dùng |
|---|---|---|---|---|---|
| `display` | `Noto Serif Display` 600 | `clamp(2.6rem, 6.4vw, 6.2rem)` | `0.98` | `-0.025em` | Tên chủ sở hữu, tiêu đề mở đầu |
| `h2` | `Noto Serif Display` 500 | `clamp(1.55rem, 2.8vw, 2.6rem)` | `1.14` | `-0.015em` | Tiêu đề section |
| `h3` | `Noto Serif Display` 500 | `clamp(1.2rem, 1.8vw, 1.65rem)` | `1.25` | `-0.01em` | Tiêu đề bài, tiêu đề khối |
| `lead` | `Be Vietnam Pro` 400 | `clamp(1.0625rem, 1.35vw, 1.25rem)` | `1.6` | `0` | Đoạn dẫn mở đầu |
| `body` | `Be Vietnam Pro` 400 | `1.0625rem` (17px) | `1.68` | `0` | Nội dung chính, tối đa `68ch` |
| `small` | `Be Vietnam Pro` 400 | `0.9375rem` (15px) | `1.55` | `0` | Chú thích ảnh, ghi chú lề |
| `meta` | `Be Vietnam Pro` 500 | `0.8125rem` (13px) | `1.4` | `0.02em` | Breadcrumb, nhãn, số trang — **không uppercase tracked caps** |

> Không dùng `01 / 02` eyebrow hay kicker tracked-caps phía trên heading (Impeccable `hero-eyebrow-chip`, `kicker-above-heading`). Thông tin điều hướng như "Bài 1 · mục 1.4" đặt trong **breadcrumb** hoặc gộp vào câu tiêu đề.

### 1.3 Spacing scale

Cơ sở 4px: `--space-1: 4px`, `--space-2: 8px`, `--space-3: 12px`, `--space-4: 16px`, `--space-5: 24px`, `--space-6: 32px`, `--space-7: 48px`, `--space-8: 64px`, `--space-9: 96px`, `--space-10: 128px`.
Lề ngoài: `--gutter: clamp(1.25rem, 4vw, 5rem)`. Inset tối thiểu trong mọi khung có nền/viền: **`--inset: clamp(1rem, 2.4vw, 2rem)`** (sửa `cramped-padding`).

### 1.4 Border radius

| Token | Giá trị | Dùng |
|---|---|---|
| `--radius-none` | `0` | Tấm giấy, bảng, ảnh, khung bản in (mặc định) |
| `--radius-sm` | `2px` | Nút, ô nhỏ, thanh điểm |
| `--radius-md` | `6px` | Lightbox, hộp thoại |

> Góc vuông là đặc trưng bản in; bo tròn chỉ cho điều khiển tương tác. Không bo tròn thẻ nội dung.

### 1.5 Shadow & elevation

| Token | Giá trị | Dùng |
|---|---|---|
| `--elevation-0` | `none` | Mặc định cho mọi tấm giấy, card, bảng |
| `--elevation-1` | `0 1px 0 rgba(28,23,34,.14)` | Đường gáy mỏng giữa các tầng giấy chồng |
| `--elevation-dialog` | `0 24px 64px rgba(0,0,0,.55)` | Chỉ `<dialog>` lightbox/PDF preview |

Không dùng shadow nổi cho hover, không glassmorphism, không gradient trang trí.

### 1.6 Container & grid

- `--container-max: 1280px`, căn giữa, lề `--gutter`.
- Lưới biên tập 12 cột (`grid-template-columns: repeat(12, minmax(0, 1fr))`, gap `clamp(1rem, 2vw, 2rem)`); cho phép cột lệch 5/7, 7/5, 4/8, và chồng lớp có chủ đích.
- Bảng rộng (`bai2`, `bai3`, `bai4`, `bai6`) nằm trong `.table-scroll { overflow-x: auto; }` có nhãn cuộn trên mobile.
- Chiều cao mở đầu `min-height: min(92svh, 860px)` trên desktop; `auto` trên mobile.

### 1.7 Breakpoints

| Tên | Khoảng | Hành vi chính |
|---|---|---|
| `xs` | 320–375px | Một cột, nav gập, bảng cuộn ngang, chữ display `clamp(2rem, 9vw, 2.6rem)` |
| `sm` | 390–430px | Một cột, hero giữ ảnh + tên, gallery 1 ảnh + phần tiếp theo ló |
| `md` | 768px | Lưới 2 cột (5/7), dải contact sheet 3 cột, timeline ngang cuộn được |
| `lg` | 1024px | Lưới 12 cột đầy đủ, bảng so sánh 3 cột, dv chồng lệch |
| `xl` | ≥ 1440px | Lề rộng tối đa, khoảng trắng tăng, không tăng cỡ chữ body quá 17px |

### 1.8 Motion duration & easing

| Token | Giá trị | Dùng |
|---|---|---|
| `--ease-out` | `cubic-bezier(.22, 1, .36, 1)` | Reveal, hover, mở rộng |
| `--ease-curtain` | `cubic-bezier(.76, 0, .24, 1)` | Chuyển trang mực |
| `--dur-fast` | `180ms` | Hover, focus, đổi tab |
| `--dur-base` | `520ms` | Reveal chữ, thanh điểm |
| `--dur-image` | `600ms` | Ảnh fade + rise 14px |
| `--dur-curtain` | `420ms` / `380ms` | Đóng / mở màn mực |
| `--stagger` | `70ms` | Giữa các phần tử cùng nhóm (tối đa 240ms tổng) |

---

## 2. Component specification

Mỗi component được định nghĩa đúng một vai trò; **không ép mọi section vào cùng một kiểu card**.

| # | Component | Cấu trúc & biến thể | Bề mặt / màu |
|---|---|---|---|
| 1 | **Header / Navigation** | Thanh cố định, 3 mục `Giới thiệu · Dự án · Tổng kết`, `aria-current="page"`; mobile gập thành nút `Menu` mở `<dialog>`/panel | `--color-primary` + chữ `--color-text-on-dark`; gạch dưới màu spot-color của bài đang xem |
| 2 | **Hero** | Biến thể `library`: tên lớn + một câu định vị cạnh một tác phẩm đại diện phóng to; biến thể `script` cho `summary.html`: một câu lệch giữa + tên hơi to hơn | Nền `--color-primary`; tác phẩm trên tấm `--color-surface` lệch góc, không bo tròn |
| 3 | **Buttons** | Ba biến thể: `.btn-ink` (nền `--color-surface`, chữ `--color-text`), `.btn-outline` (viền `--color-text-on-dark`, chữ sáng trên nền đêm), `.btn-text` (gạch dưới trượt). Nút tải PDF luôn kèm số trang | Không dùng nền spot-color làm nền nút có chữ trắng |
| 4 | **Section headings** | `<h2>` serif, không kicker; nếu cần ngữ cảnh thì đưa vào câu tiêu đề hoặc breadcrumb phía trên trang | Chữ `--color-text` trên giấy hoặc `--color-text-on-dark` trên đêm |
| 5 | **Project cards** | Không lặp một khuôn: (a) *bản in phóng to* cho bài mở đầu; (b) *dải contact sheet* cho `projects.html`; (c) *dòng mục lục* có gáy màu spot-color cho Featured Work. Mỗi mục có tên bài, một câu mô tả, số ảnh/PDF | Giấy mộc, gáy trái 4px đúng spot-color của bài |
| 6 | **Project detail layouts** | 6 bố cục riêng theo `ART_DIRECTION.md`: B1 cây thư mục + dải ảnh; B2 bảng xếp hạng trên giấy + khung chờ có nhãn; B3 tab 3 cột so sánh; B4 dòng thời gian 7 ngày; B5 ba cửa sổ AI + bài viết; B6 ba tờ chính sách chồng lệch + 6 nguyên tắc | Xen kẽ nền đêm (mở đầu/chuyển) và giấy (nội dung/bảng) |
| 7 | **Media gallery** | Dải ảnh giữ tỉ lệ gốc, chú thích ngay dưới, mở `<dialog>` lightbox có `←` `→` `Esc`, đếm `3 / 13` | Khung `--color-surface-deep`, nút điều khiển tối giản |
| 8 | **PDF preview** | Khung xem trước `<iframe>` / ảnh trang đầu + thanh thông tin (tên bản, số trang) + hai hành động rõ: *Xem bản gốc* / *Tải PDF* | Nền `--color-primary`, thanh thông tin `--color-secondary`; không nút "Download" trần |
| 9 | **Before/After comparison** | B3: tab `Tóm tắt / Giải thích / TOEIC` + 3 cột `Căn bản / Cải tiến / Nâng cao`, mỗi ô có tiêu chí, đầu ra, nhận xét, ảnh minh chứng gắn đúng | Cột "Cải tiến" có gạch dưới `--pass-amber`; tab dùng `role="tablist"` |
| 10 | **Timeline** | B4: trục ngang 09/11 → 15/11, mốc ngày là gạch + chữ, nội dung dưới mốc; cuộn ngang trên mobile, có nút `←` `→` | Giấy mộc, mốc `--pass-violet` |
| 11 | **Footer** | Tên, MSSV, ngành, link 3 trang chính + repo GitHub, một dòng ghi nguồn tài liệu gốc | `--color-secondary`, chữ mờ đạt AA |
| 12 | **Loading / Empty states** | Không có spinner trang (tĩnh, tải tức thì). Khi ảnh/PDF chưa sẵn: **khung bản in có nhãn rõ nội dung cần bổ sung**, kích thước ổn định để không dịch layout; không `<img>` rỗng `src` | Viền nét đứt `--color-border-on-paper`, nền `--color-surface`, chữ `--color-text-muted` |

> **Sửa lỗi Impeccable `broken-image`:** mọi khung chờ (Bài 2 toán tử/ảnh, Bài 6 infographic riêng) là `<figure>`/`<div>` có nhãn, **không dùng `<img src="">`**. Chỉ render `<img>` khi có đường dẫn ảnh thật.

---

## 3. Interaction specification

| Component | Default | Hover | Focus | Active | Disabled | Transition | Mobile |
|---|---|---|---|---|---|---|---|
| Header link | Chữ `--color-text-on-dark-muted` | Chuyển `--color-text-on-dark`, gạch dưới màu bài | `:focus-visible` viền 2px `--pass-amber`, offset 3px | `aria-current="page"` giữ màu sáng + gạch dưới | — | `180ms var(--ease-out)` | Nút `Menu` mở panel; chạm vùng ngoài/ Esc đóng |
| `.btn-ink` | Nền giấy, chữ mực | Nền `--color-surface-deep`, gạch dưới trượt | Viền 2px `--pass-amber` | `transform: scale(.97)` 90ms | `opacity: .5`, `cursor: not-allowed` | `180ms` màu + `90ms` press | Diện tích chạm ≥ 44×44px |
| `.btn-outline` | Viền mờ, chữ sáng | Viền sáng, nền `--color-primary` đậm hơn | Viền 2px `--pass-amber` | `scale(.97)` | Như trên | `180ms` | Như trên |
| `.btn-text` | Gạch dưới mảnh | Gạch dưới đậm + màu sáng hơn | Viền 2px | — | — | `180ms` | Như trên |
| Ảnh gallery | Sắc nét, tỉ lệ gốc | Gạch viền `--color-surface-deep` đổi màu, không lift/shadow | Viền focus rõ | Mở lightbox | — | `180ms` | Chạm mở lightbox; vuốt trái/phải chuyển ảnh |
| Lightbox | Ảnh + chú thích + `← → Esc` | Nút điều khiển đổi màu | Focus trap trong dialog | Đóng bằng Esc/nút X | — | Mở `220ms` | Vuốt chuyển ảnh, nút đóng ≥ 44px |
| Tab B3 (`role="tablist"`) | Tab hiện tại gạch dưới `--pass-amber` | Tab khác đổi màu chữ | Viền focus 2px | `aria-selected="true"` | — | `180ms` | Tab cuộn ngang, không bẻ dòng |
| PDF preview | Khung + thanh thông tin | Nút *Mở bản gốc* đổi nền | Viền focus | — | — | `180ms` | Mở PDF trong tab mới thay vì iframe trên mobile nhỏ |
| Timeline B4 | Mốc và nội dung tĩnh | Mốc hiện tại tô `--pass-violet` | Nút cuộn focus rõ | — | — | `180ms` | Cuộn ngang có nút `←` `→`, không bắt buộc kéo chuột |
| Empty state | Khung nhãn tĩnh | Không hover (không phải link) | — | — | — | Không | Giữ nguyên nhãn đầy đủ, không bị cắt |

> Không dùng `transform: translateY(-Npx)` khi hover thẻ hay nút (Impeccable/Taste: không lift, không shadow).

---

## 4. Motion specification

| Cấp | Đối tượng | Chuyển động | Thời lượng / Easing | Stagger | Trigger |
|---|---|---|---|---|---|
| **Một khoảnh khắc lớn** | Chuyển trang (giữa 9 trang) | Hai màn mực đêm khép rồi mở, chữ hiện sau khi mở | `420ms` đóng + `380ms` mở, `--ease-curtain` | — | Click link nội bộ; bàn phím vẫn hoạt động |
| **Hero entrance** | Mở đầu `library` | Ảnh/tác phẩm settling từ `1.04` + fade, tiêu đề rise `24px` | `900ms`, `--ease-out` | `70ms` (ảnh → tên → câu → nút) | Lần đầu tải trang |
| **Reveal có nhịp** | Chỉ ~1/3 section mang nhịp (mở đầu, danh mục, các bản in lớn) | Chữ rise `16px` + fade; ảnh fade + rise `14px` | `600–800ms`, `--ease-out` | `70ms`, tối đa `240ms` mỗi nhóm | `IntersectionObserver`, `threshold: 0.15`, chạy 1 lần |
| **Micro-interaction** | Nút, gạch dưới, tab, mốc timeline | Đổi màu / trượt gạch / lệch mực in `1–2px` | `180ms`, `--ease-out` | — | Hover, focus, active |
| **Parallax nhẹ** | Chỉ 1 lớp giấy nền ở mở đầu | Dịch ≤ `24px` theo cuộn | `requestAnimationFrame` | — | Scroll, chỉ `no-preference` |
| **Không motion** | Bảng, danh sách dài, chú thích, footer | Đứng yên | — | — | — |

**Reduced-motion (`prefers-reduced-motion: reduce`):** tắt page-veil (đi thẳng), tắt reveal/parallax, mọi phần tử ở trạng thái cuối ngay từ đầu, hover chỉ đổi màu không dịch, lightbox vẫn mở/đóng tức thì. Không có animation vô hạn, không bounce, không hiệu ứng trang trí không có mục đích.

---

## 5. Responsive specification

| Breakpoint | Header | Hero / mở đầu | Nội dung & component |
|---|---|---|---|
| **320–375px** | Nút `Menu` + tên rút gọn; panel tràn chiều rộng | 1 cột: tên → câu định vị → ảnh vừa màn hình → nút; display `clamp(2rem, 9vw, 2.6rem)` | Inset ≥ 12px; bảng cuộn ngang có nhãn; gallery 1 cột; tab B3 cuộn ngang; timeline cuộn ngang; nút ≥ 44px; không chữ tràn |
| **390–430px** | Như trên | 1 cột, ảnh giữ tỉ lệ, chừa khoảng thở 24px giữa khối | Contact sheet 2 cột nhỏ + 1 bản lớn; chú thích ảnh 15px; PDF mở tab mới |
| **768px** | 3 link điều hướng nằm ngang | Lưới 5/7, tên và ảnh cạnh nhau | Contact sheet 3 cột; bảng so sánh B3 3 cột thu hẹp hoặc xếp dọc nếu nội dung dài; timeline ngang |
| **1024px** | Thanh cố định đầy đủ | Lưới 5/7, lề `--gutter`, tỉ lệ bản in lớn | 12 cột đầy đủ; cột chồng lệch; bảng rộng vừa khung |
| **≥ 1440px** | Như trên, căn giữa `--container-max` | Lề rộng, khoảng trắng tăng | Không phóng body quá 17px; giữ `68ch` cho đoạn dài; gallery 3 cột |

---

## 6. Tích hợp Impeccable — review trước khi code

Đã chạy thực tế trong `Portfolio`:
- `.cursor/skills/impeccable/scripts/impeccable.cmd context` → `RESOLVED_CONTEXT` (web, `PRODUCT.md`, `hasVisualImplementation: true`).
- `.cursor/skills/impeccable/scripts/impeccable.cmd detect . --json` → **9 cảnh báo + 3 advisory** trên 3 file nháp cũ `index.html`, `projects.html`, `bai1.html`.

| Nhóm review | Phát hiện từ Impeccable / đánh giá | Cách Design System xử lý |
|---|---|---|
| **Hierarchy** | `hero-eyebrow-chip` (3 file), `kicker-above-heading` (2 file) | Bỏ eyebrow/chip/kicker tracked-caps; thông tin ngữ cảnh chuyển sang breadcrumb hoặc gộp vào tiêu đề; `h2` đứng một mình (mục 1.2, 2.4) |
| **Typography** | Cỡ nhỏ + letter-spacing trên nhãn tạo cảm giác SaaS mẫu | `meta` 13px, letter-spacing `0.02em`, không uppercase; display serif chỉ cho tên/tiêu đề; body 17px / 1.68 / `68ch` |
| **Color contrast** | `low-contrast` **1.0:1** `#eae3d6` trên `#e9e2d4` (`index.html:57`); advisory `:hover` **4.4:1** `#fff` trên `#b85a72` | Tách nghiêm ngặt chữ sáng ↔ nền đêm, chữ mực ↔ giấy; cấm `#fff` trên `--pass-rose`; mọi cặp màu mới đạt ≥ 4.5:1 (mục 1.1) |
| **Component consistency** | `broken-image` (`<img>` không có `src`) ở `bai1.html:95`, `projects.html:82`; `cramped-padding` `.moon-plate` (`index.html:40`); `em-dash-overuse` 9 dấu ở `projects.html` | Khung chờ dùng `<figure>` có nhãn, không `<img src="">`; inset tối thiểu `--inset`; rải dấu gạch ngang lại khi viết copy (mục 2.12, 6 copy) |
| **Accessibility** | Các quy tắc cần parsed page chưa chạy do mới scan regex | Khi triển khai: `skip-link`, `:focus-visible`, `aria-current`, `role="tablist"`, lightbox focus trap, `alt` mô tả, `prefers-reduced-motion`; chạy lại detect trên HTML thật |
| **Motion & interaction** | `app.js` nháp có page-veil + reveal áp dụng đồng loạt | Thu hẹp reveal tới ~1/3 section, stagger 70ms, không lift/shadow, reduced-motion về trạng thái cuối (mục 3, 4) |

**Kết luận review:** 3 file nháp cũ **không đạt** để nộp (1 lỗi tương phản 1.0:1, 2 ảnh gãy, 5 eyebrow/kicker, 1 padding sát viền). Design System trên sửa triệt để từng phát hiện trước khi viết HTML mới.

---

## 7. Tài liệu kèm theo

- `docs/COMPONENT_SPEC.md` — chi tiết từng component, state và markup mẫu.
- `docs/MOTION_SPEC.md` — chi tiết animation hierarchy, timing, reduced-motion.
