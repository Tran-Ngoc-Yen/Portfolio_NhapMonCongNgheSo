# Art Direction — Xưởng in nửa đêm (Moonlit Screenprint)

> Trạng thái: **Bản để phê duyệt · CHƯA CODE**.
> Chủ sở hữu đã chọn: Phương án **A** · Stack **HTML5 + CSS3 + Vanilla JS thuần, GitHub Pages (root `main`)**.
> Căn cứ: `PRODUCT.md`, `docs/CONTENT_ARCHITECTURE.md`, `docs/RUBRIC_MAPPING.md`, `docs/CONTENT_INVENTORY.md`, `De_bai_Portfolio.md` (8 tiêu chí), Taste Skill 2.6 (`design-taste-frontend` + `taste-copywriting`, fitted layouts `library` / `proofs` / `script`, subskills `index` / `print`).

---

## 1. Concept xuyên suốt

**Một tập bản in tay của Trần Ngọc Yến, được phối màu trong xưởng lúc nửa đêm.**

Mỗi bài tập không phải một "card dự án", mà là **một lần đưa giấy vào máy in với một màu mực riêng (spot-color pass)**. Sáu bài = sáu bản in cùng hệ giấy, cùng quy tắc căn lề, nhưng mỗi bản có một sắc mực nhận diện riêng. Chất *gothic nhẹ* nằm ở nền mực tím đêm, độ tương phản cao giữa giấy và bóng, và nhịp đọc chậm, tĩnh — không nằm ở biểu tượng nặng hay màu đỏ rực. Chất *Văn học + hoa* nằm ở lề rộng, chữ serif có nét cắt sắc, và cách trưng bày ảnh như những mẫu tiêu bản được dán lên trang.

Concept này phục vụ trực tiếp Rubric Tiêu chí 1 Mức 4: có ý tưởng gốc, nhất quán nhưng không nhàm chán, tích hợp đa phương tiện có mục đích.

---

## 2. Visual Identity

### 2.1 Hệ màu có cấu trúc (không ngẫu nhiên)

| Vai trò | Token | Hex | Dùng ở đâu |
|---|---|---|---|
| Nền đêm (chủ đạo) | `--ground` | `#121019` | Toàn site, vùng mở đầu, nhưng nền tối làm 36 ảnh chụp nổi bật |
| Nền phụ | `--ground-soft` | `#1a1723` | Khu vực chuyển nhịp, thanh điều hướng, pager |
| Giấy mộc (trung tính sáng) | `--plate` | `#e9e2d4` | Bề mặt nội dung dài, bảng đánh giá, gallery, PDF preview |
| Giấy sâu | `--plate-deep` | `#ded5c3` | Lề bản in, khung ảnh, phân tầng không dùng shadow |
| Mực chữ trên giấy | `--ink` | `#1c1722` | Nội dung chính (tương phản > 12:1 trên `--plate`) |
| Mực phụ trên giấy | `--ink-muted` | `#51485a` | Chú thích, nhãn, ghi chú lề (≥ 5.5:1) |
| Chữ trên nền đêm | `--on-dark` | `#eae3d6` | Tiêu đề & nội dung trên nền tối |
| Chữ phụ trên nền đêm | `--on-dark-muted` | `#b7aebf` | Phụ đề, breadcrumb (≥ 7:1) |

**Sáu màu mực spot-color — phân biệt thị giác 6 bài:**

| Bài | Tên bản in | Spot-color | Hex | Gắn với bản chất bài |
|---|---|---|---|---|
| 1 | Bản xanh bạc · Tổ chức | `--pass-blue` | `#8fb6cf` | ánh sáng màn hình File Explorer, trật tự thư mục |
| 2 | Bản hồng rượu · Phản biện | `--pass-rose` | `#b85a72` | chủ đề cái chết trong văn học, thang điểm nguồn |
| 3 | Bản hổ phách nến · Thử nghiệm | `--pass-amber` | `#d6a45c` | ba cấp prompt như ba lần thắp sáng thử lửa |
| 4 | Bản tím mờ · Điều phối | `--pass-violet` | `#9c87b8` | nhật ký 7 ngày, bốn công cụ cộng tác |
| 5 | Bản rêu khô · Thổ cẩm | `--pass-moss` | `#8fa07c` | hoa văn H’Mông, chất liệu tự nhiên được số hóa |
| 6 | Bản đất son · Trách nhiệm | `--pass-clay` | `#c07d63` | liêm chính học thuật, đất và mực in thủ công |

**Quy tắc dùng màu:** spot-color chỉ tô tiêu đề bản in, gáy trang, một đường kẻ dưới mục và nhãn bài — **không tô nền toàn trang, không trộn nhiều spot-color trong cùng một màn hình**. Màu lấy cảm hứng từ mực in và ánh nến, không dùng tím neon hay gradient. Mọi văn bản đặt trên spot-color đều kiểm tra WCAG AA (≥ 4.5:1); nếu không đạt thì dùng spot-color làm viền/gạch, chữ vẫn là `--ink` hoặc `--on-dark`.

### 2.2 Typography

| Cấp | Font | Việt hóa | Cỡ / nhịp | Ghi chú |
|---|---|---|---|---|
| Display | `Noto Serif Display` (fallback `Prata`, Georgia) | Có đầy đủ dấu tiếng Việt | `clamp(2.6rem, 6.4vw, 6.2rem)`, line-height `0.98` | Chỉ dùng cho tên bản in & tiêu đề mở đầu; không lạm dụng in nghiêng |
| Section | `Noto Serif Display` 500 | Có | `clamp(1.5rem, 2.8vw, 2.6rem)` | Tiêu đề section, tách bằng khoảng trắng thay vì gạch ngang trang trí |
| Body | `Be Vietnam Pro` 400 | Thiết kế riêng cho tiếng Việt | `1.0625rem`, line-height `1.68`, max `68ch` | Nội dung dài, bảng, chú thích; dùng tabular figures cho số điểm/ngày |
| Meta / nhãn | `Be Vietnam Pro` 500 | Có | `0.8125rem`, letter-spacing `0.04em`, không uppercase mono | Nhãn bài, chú thích ảnh, breadcrumb — **bỏ eyebrow `01/02` và uppercase mono** theo Taste Skill |

Tải font qua Google Fonts (`display=swap`), có sẵn fallback hệ thống nên site vẫn đọc được khi offline. Không dùng font chữ trang trí làm khó đọc dấu tiếng Việt.

---

## 3. Layout & nhịp điệu

**Nguyên tắc:** đổi tỉ lệ và khoảng trắng giữa các section; không lặp một khuôn card cho mọi nội dung. Lề ngoài `clamp(1.25rem, 4vw, 5rem)`, nội dung tối đa `1280px`, lề bản in bên trái dành cho số mục nhỏ đặt lệch (không gắn badge).

| Trang | Cấu trúc & nhịp | Tham chiếu Taste |
|---|---|---|
| `index.html` | **8 section riêng** (đáp ứng tối thiểu 8 section của Taste Skill cho portfolio trọn vẹn): (1) Mở đầu `library` — một tác phẩm lớn cạnh tên Trần Ngọc Yến & một câu định vị; (2) Về bản thân — cột chữ hẹp + cột sở thích (hoa, sách, ngoại ngữ, gothic nhẹ); (3) Mục tiêu học tập — chuỗi 6 năng lực dạng dòng chảy, không card; (4) Định hướng phát triển — văn bản hoàn chỉnh; (5) Mục tiêu Portfolio — bối cảnh GitHub Pages thay WordPress; (6) Featured Work — danh sách 6 bản in theo `index`, đổi độ lớn ở bài đầu; (7) Project Statistics — số đếm kiểm chứng được; (8) Lối vào & tín hiệu — link dự án, kho lưu trữ GitHub, ghi công bản thân. | `library` + `index` |
| `projects.html` | Mở đầu bằng **dải contact sheet `proofs`** (một bản phóng to + 5 bản nhỏ xếp lệch); tiếp theo mục lục đúng mục V.2 đề bài; bảng 6 PDF dạng **phiếu mượn tài liệu** (mỗi dòng: tên bản, số trang, mở xem trước, tải gốc — không 6 nút giống nhau); Skills Index; Project Statistics. | `proofs` + `index` |
| `bai1.html` | Cây thư mục vẽ bằng cấu trúc HTML ngữ nghĩa (không ảnh SVG trang trí) cạnh lời giải thích; sau đó dải 13 ảnh theo trình tự B1–B11, phóng to được. | `proofs` |
| `bai2.html` | Bảng 10 nguồn × 5 tiêu chí trên **tấm giấy sáng** rộng, có thanh xếp hạng màu hồng rượu; khung chờ ảnh chụp toán tử được trình bày như **ô trống có nhãn trong bản in** (thành thật, không giả); 4 vấn đề cần xử lý dạng ghi chú lề. | `proofs` + marginalia |
| `bai3.html` | Bố cục **so sánh 3 cột lệch** (Căn bản / Cải tiến / Nâng cao) cho từng trong 3 tác vụ, có tab chuyển tác vụ; 8 ảnh minh chứng gắn đúng ô sau khi đọc nội dung; 10 nguyên tắc dạng danh mục đánh số chữ cái. | `afterimage` |
| `bai4.html` | Nhật ký 7 ngày dạng **dòng thời gian ngang** trên nền giấy; 4 công cụ trình bày bằng 4 khổ khác nhau (Trello = bảng 5 danh sách, Docs = trích đoạn cộng tác, Drive = cây thư mục + quy tắc tên, Chat = chuỗi thread); gallery 9 ảnh. | `exploded` + `proofs` |
| `bai5.html` | Ba cửa sổ AI xếp như **ba bản thảo trên bàn làm việc**; sản phẩm bài viết chiếm cột rộng dễ đọc; 5 ảnh Hình 1–5 kèm chú thích đúng báo cáo; phần giới hạn đạo đức đặt trong khung ghi chú lề riêng. | `script` + `proofs` |
| `bai6.html` | Ba lớp chính sách xếp chồng như **ba tờ giấy lệch góc**; nhật ký 4 prompt dạng bảng Prompt / Đầu ra / Cách xử lý; 6 nguyên tắc cá nhân là tâm điểm trang; infographic phóng to được; 8 nguồn `[1]`–`[8]` cuối trang. | `exploded` + `afterimage` |
| `summary.html` | Trải nghiệm kể theo nhịp chậm, một ý mỗi đoạn; Learning Journey B1→B6 như chuỗi năng lực; thách thức & bài học; cảm nhận cá nhân và định hướng tương lai như nội dung hoàn chỉnh; liên kết mở lại Dự án. | `script` |

---

## 4. Motion & Interaction

| Hiệu ứng | Cách làm | Easing / thời lượng | Mục đích |
|---|---|---|---|
| Chuyển trang | Hai màn mực đêm khép rồi mở sang trái (`#page-veil`), chữ hiện sau khi mở | `cubic-bezier(.76,0,.24,1)`, 420ms + 380ms | Giữ cảm giác lật bản in; không chặn điều hướng bàn phím |
| Scroll reveal | `IntersectionObserver` thêm `.is-visible`, stagger 60–90ms theo phần tử trong cùng một nhóm | `cubic-bezier(.22,1,.36,1)`, 520ms, dịch Y ≤ 18px | Dẫn mắt theo trình tự đọc, không nhấp nháy |
| Hover bản in | Dịch lớp spot-color 1–2 px (lệch mực in), đường gạch dưới trượt dài ra | `ease-out`, 200ms | Micro-interaction có nghĩa, nhất quán với concept |
| Gallery / PDF | `<dialog>` lightbox ảnh, phím `←` `→` `Esc`, focus trap; PDF mở trong khung xem trước kèm nút mở bản gốc | mở 220ms | Trưng bày đa phương tiện thay vì chỉ nút tải |
| Parallax nhẹ | Chỉ 1 lớp giấy nền trên mở đầu, dịch ≤ 24px theo cuộn | `requestAnimationFrame`, chỉ khi `no-preference` | Tạo chiều sâu có giá trị, không gây chóng mặt |
| Smooth scroll | `scroll-behavior: smooth` cho neo nội trang, tắt khi reduced-motion | — | Điều hướng mượt trong trang dài |

**Reduced-motion fallback (`prefers-reduced-motion: reduce`):** mọi transition/animation đặt `none`, không dùng page-veil (chuyển thẳng), reveal hiện ngay trạng thái cuối, tắt parallax, lightbox vẫn mở được ngay. Không dùng animation vô hạn.

---

## 5. Multimedia & Component Style

| Loại tài sản | Cách trưng bày | Tránh |
|---|---|---|
| 36 ảnh minh chứng | Gallery theo nhóm thao tác + lightbox có chú thích & phím mũi tên; ảnh giữ tỉ lệ gốc, không crop méo | Không ép mọi ảnh vào cùng một khung vuông |
| 6 PDF báo cáo | Trang Dự án: phiếu mượn (xem trước / tải gốc); trang chi tiết: nút mở bản gốc đặt cạnh kết luận, có số trang | Không 6 nút "Download" y hệt nhau |
| Bảng 10 nguồn (B2) | Bảng ngữ nghĩa `<table>` trên giấy sáng, thanh điểm màu hồng rượu, có `<caption>` | Không biến bảng thành card |
| So sánh 3 cấp prompt (B3) | Tab chọn tác vụ + 3 cột đối chiếu, ảnh minh chứng gắn đúng cấp | Không chỉ đưa 1 prompt "trước/sau" |
| Nhật ký 7 ngày (B4) | Dòng thời gian ngang, cuộn được trên mobile, mốc ngày rõ | Không gộp thành một đoạn văn |
| Sản phẩm B5 & infographic B6 | Phóng to trong lightbox, kèm chú thích trung thực về giới hạn | Không gọi sản phẩm B5 là "infographic hoàn chỉnh" |

**Component tối giản:** nút dạng dấu mực (`.ts-button`), đường kẻ mỏng thay viền hộp dày, không shadow nổi, không glassmorphism, không gradient trang trí, không badge/eyebrow lặp lại, không biểu tượng màu sắc rời rạc. Mỗi spot-color chỉ xuất hiện ở đúng bản in tương ứng.

---

## 6. Nguyên tắc chữ (Taste Copywriting)

- Mở đầu đọc được trong 3 giây: **tên + ngành + một sự thật ảnh không kể được**, tối đa một đoạn ngắn, nút đi vào Dự án rõ ràng.
- Nhãn nút 2–4 từ, gọi đúng hành động: *Xem sáu bài*, *Mở báo cáo PDF*, *Phóng to ảnh*.
- Một ý mới mỗi section; bảng và số liệu đặt gần nội dung giải thích; chú thích ảnh nằm ngay dưới ảnh.
- Giữ nguyên các giới hạn đã ghi trong báo cáo (B2 thiếu toán tử/ảnh, B3 không nêu tên mô hình, B5 chưa phải infographic hoàn chỉnh, B6 không gộp quy định đơn vị thành quy chế ĐHQGHN).
- Cảm nhận cá nhân và định hướng tương lai ở `summary.html` được trình bày như văn bản hoàn chỉnh, không gắn nhãn nháp.

---

## 7. Kiểm soát chất lượng

| Kiểm tra | Tiêu chuẩn |
|---|---|
| Tương phản | WCAG AA ≥ 4.5:1 cho chữ thường, ≥ 3:1 cho tiêu đề lớn & viền điều khiển; chạy `impeccable detect` sau khi code |
| Đa thiết bị | Desktop ≥ 1280px, tablet 768px, mobile 390px; bảng rộng cuộn ngang có nhãn; nav gập gọn |
| Bàn phím | Skip link, `:focus-visible` rõ, lightbox `Esc`/mũi tên, tab so sánh B3 dùng ARIA tablist |
| Bộ lọc Taste | Không dashboard template, không card trios lặp, không `01/02` eyebrow, không glow, không gradient, không hiệu ứng trang trí vô mục đích |
| Hiệu năng | Không framework, không build step; ảnh nén hợp lý; font `display=swap`; JS < 5 KB |

---

## 8. Điểm chốt chờ phê duyệt

1. Concept **Xưởng in nửa đêm** + 6 spot-color phân biệt 6 bài.
2. Stack **HTML5 + CSS3 + Vanilla JS thuần, GitHub Pages**.
3. Nhịp 8 section ở trang Giới thiệu và cách kể riêng cho từng bài.
4. Chuyển trang mực + reveal + reduced-motion.
5. Xử lý chỗ thiếu (B2 toán tử/ảnh, B6 infographic riêng) bằng khung có nhãn, không tạo minh chứng giả.

> **Dừng ở đây — chưa code, chưa sửa `styles.css`/`app.js`/HTML nháp cũ.** Khi bạn duyệt, mình sẽ dọn bản nháp cũ theo Art Direction này rồi triển khai đủ 9 trang, kiểm tra tương phản/mobile/link và đẩy lên `origin main`.
