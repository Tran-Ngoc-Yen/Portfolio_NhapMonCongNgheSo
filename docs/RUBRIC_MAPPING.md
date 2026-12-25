# Rubric Mapping — Đối chiếu tiêu chí đánh giá với nội dung & bằng chứng

> Trạng thái: **Bản đề xuất để phê duyệt** · Chưa triển khai giao diện · Không sửa đổi `@BaiTap`.
> Căn cứ: bảng Rubric trong `De_bai_Portfolio.md` (8 tiêu chí, tổng 10 điểm), 6 báo cáo gốc trong `Baitap/`, `docs/CONTENT_ARCHITECTURE.md`.
> Nguyên tắc: mỗi tiêu chí được gắn tới **section cụ thể** và **bằng chứng cụ thể**; không tính điểm trước, không khẳng định đạt Mức 4 khi bằng chứng chưa có.

---

## 1. Bảng đối chiếu tổng thể

| STT | Tiêu chí | Tối đa | Section / trang | Bằng chứng cụ thể | Mức 4 (Xuất sắc) yêu cầu | Trạng thái bằng chứng |
|---|---|---|---|---|---|---|
| 1 | Thiết kế & cấu trúc Portfolio | 3 | Toàn bộ 9 trang: nav cố định, hero, featured work, breadcrumb, pager, summary | `index.html`, `projects.html`, `bai1..6.html`, `summary.html`; hướng **Moonlit Screenprint** đã duyệt; lightbox ảnh, responsive, `prefers-reduced-motion`, chuyển trang mực in | Sáng tạo, độc đáo; tích hợp đa phương tiện; tối ưu UX | Hướng đã duyệt; **chưa triển khai xong giao diện** |
| 2 | Nhiệm vụ 1 — Quản lý tệp & thư mục | 1 | `bai1.html` → *Cấu trúc đã thiết lập*, *Quy tắc đặt tên*, *Minh chứng quá trình* | Cây `thuchanh_TranNgocYen/` + `TaiLieu/`; 13 ảnh `assets/bai1/image1..13.png`; thao tác B1–B11 | Cấu trúc khoa học; quy tắc đặt tên sáng tạo; mô tả thể hiện hiểu sâu tổ chức dữ liệu | Ảnh đầy đủ; **quy tắc & lý do thiết kế không có trong báo cáo gốc** → xem mục 2 |
| 3 | Nhiệm vụ 2 — Tìm kiếm & đánh giá thông tin | 1 | `bai2.html` → *Chiến lược tìm kiếm*, *Bảng 10 nguồn*, *Nhận xét từng nguồn*, *Việc cần xử lý* | Bảng 5 tiêu chí × 10 nguồn (thang 1–5, tối đa 25), xếp hạng Carroll 22 Cao → Trần Nho Thìn 9 Thấp; 4 vấn đề cần xử lý; khung chờ ảnh chụp | Linh hoạt >4 toán tử (`site:`, `filetype:`…); ảnh rõ; phân tích sâu chiến lược & đánh giá | **Bảng phân tích mạnh**, nhưng **chưa có toán tử và ảnh chụp kết quả tìm kiếm** → xem mục 3 |
| 4 | Nhiệm vụ 3 — Viết Prompt hiệu quả | 1 | `bai3.html` → *3 tác vụ*, *Bảng so sánh 3 cấp độ*, *10 nguyên tắc*, *Minh chứng đầu ra* | Bảng Căn bản / Cải tiến / Nâng cao cho 3 tác vụ (tóm tắt, giải thích, TOEIC); 10 nguyên tắc; 8 ảnh `assets/bai3/evidence-01..08` | Áp dụng thành thạo Prompt Engineering; so sánh rất sâu cơ chế hoạt động của AI | Nội dung đạt Mức 4; **cần đọc/gán nhãn 8 ảnh** cho đúng ô so sánh → xem mục 4 |
| 5 | Nhiệm vụ 4 — Hợp tác trực tuyến | 1 | `bai4.html` → *Vai trò & 4 công cụ*, *Trello / Docs / Drive / Chat*, *Nhật ký 7 ngày*, *3 thách thức* | 5 danh sách Trello, nhãn, checklist, deadline; Comments/Suggesting/Version history; cây Drive `DA_NGOAI_NHOM_SINH_VIEN/` + `TenNoiDung_PhienBan_Ngay` + phân quyền; Space/Chat thread >10 lượt; 9 ảnh `assets/bai4/image1..9.png` | Tích hợp tính năng nâng cao; mô tả chi tiết tối ưu quy trình nhóm | **Đạt Mức 4** (đầy đủ cả công cụ, phân công, tiến độ, ảnh) |
| 6 | Nhiệm vụ 5 — Sáng tạo nội dung với AI | 1 | `bai5.html` → *3 giao diện AI*, *Nội dung bài viết*, *So sánh & đánh giá*, *Đạo đức & giới hạn* | 5 ảnh `assets/bai5/image1..5.png` (Hình 1–5); nội dung bài viết về số hóa thổ cẩm H’Mông; bảng so sánh Claude / AI Chat / Firefly; 3 nguồn kiểm chứng (VME, UNESCO, WIPO) | Sản phẩm rất chuyên nghiệp, sáng tạo; tận dụng tối đa công cụ AI | Đạt Mức 3–4; **giữ trung thực giới hạn tự nêu** (chưa phải infographic hoàn chỉnh, lỗi chữ Firefly, chưa xác nhận DALL·E) → xem mục 6 |
| 7 | Nhiệm vụ 6 — AI có trách nhiệm | 1 | `bai6.html` → *3 lớp chính sách*, *Nhật ký 4 prompt*, *Phân tích đạo đức*, *6 nguyên tắc cá nhân*, *Infographic*, *Tài liệu tham khảo* | Thông tư 49/2026/TT-BGDĐT + 5 đơn vị ĐHQGHN + đối sánh NEU/ĐHQG-HCM; 4 prompt kèm đầu ra & cách xử lý; 3 mục đạo đức; **6 nguyên tắc** (trong khoảng 5–7); 1 ảnh infographic `assets/bai6/`; 8 nguồn `[1]`–`[8]` | Bộ nguyên tắc chi tiết; tư duy phản biện cao; đề xuất giải pháp cho thách thức đạo đức | **Đạt Mức 4**; file infographic riêng do bạn tự thêm sau (để khung chờ) |
| 8 | Tổng kết & đánh giá bản thân | 1 | `summary.html` → *Kiến thức & kỹ năng*, *Điểm tâm đắc*, *Thách thức*, *Định hướng áp dụng* | Chuỗi 6 năng lực suy từ báo cáo; thách thức có thật từ Bài 4 & Bài 6; **cảm nhận cá nhân & định hướng tương lai đã hoàn chỉnh** | Phân tích sâu sự trưởng thành và cách áp dụng kỹ năng trong tương lai | **Văn bản sẵn sàng để nộp** |

---

## 2. Chi tiết Tiêu chí 2 (Bài 1) — phần còn thiếu

| Yêu cầu rubric | Có trong tài liệu gốc? | Vị trí đề xuất trên `bai1.html` |
|---|---|---|
| Ảnh chụp minh họa | **Có** — 13 ảnh | *Minh chứng quá trình* (gallery lightbox) |
| Cấu trúc thư mục logic | **Có** — `thuchanh_TranNgocYen/` + `TaiLieu/` | *Cấu trúc đã thiết lập* |
| Quy tắc đặt tên nhất quán | **Không có trong Bài 1**; có trong **Bài 4** (`TenNoiDung_PhienBan_Ngay`) | *Quy tắc đặt tên* — đề xuất mượn từ Bài 4 và ghi rõ nguồn |
| Giải thích lý do thiết kế / hiểu sâu tổ chức dữ liệu | **Không có** | *Mục tiêu & thiết kế* — đề xuất viết mới, **cần bạn xác nhận** |

> Quyết định cần bạn: (a) cho phép biên tập mở rộng phần giải thích + mượn quy tắc từ Bài 4 để hướng tới Mức 4, hay (b) giữ sát 100% báo cáo gốc Bài 1 (chấp nhận Mức 2–3).

---

## 3. Chi tiết Tiêu chí 3 (Bài 2) — khoảng trống lớn nhất

| Yêu cầu rubric | Có trong PDF gốc? | Cách xử lý |
|---|---|---|
| Toán tử tìm kiếm nâng cao (`site:`, `filetype:`…) | **Không ghi nhận** (báo cáo chỉ nêu thang chấm và khuyến nghị kiểm tra trên Google Scholar / Scopus) | Để section *Chiến lược tìm kiếm* với khung chờ; **không tự bịa toán tử** |
| Ảnh chụp kết quả tìm kiếm | **Không có** (PDF 2 trang, 0 ảnh) | Khung `<figure>` chờ bạn tự chèn ảnh |
| Bảng đánh giá nguồn & phân tích | **Có, rất đầy đủ** — 10 nguồn, 5 tiêu chí, nhận xét từng nguồn, 4 vấn đề | Trình bày nguyên vẹn, trung thực |

> Đây là tiêu chí duy nhất **không thể đạt Mức 4 nếu thiếu ảnh/toán tử**. Bạn đã nói sẽ tự thêm ảnh sau — mình giữ sẵn chỗ và ghi rõ nhãn ảnh trong `docs/CONTENT_INVENTORY.md`.

---

## 4. Chi tiết Tiêu chí 4 (Bài 3) — 8 ảnh cần gán nhãn

8 ảnh đã trích từ `Bai3_25032852_tran-ngoc-yen.pdf`:

| File | Trang gốc | Cần xác minh nội dung |
|---|---|---|
| `assets/bai3/evidence-01-p1.png` | 1 | Ảnh minh chứng cho Tác vụ 1 (tóm tắt) hay tiêu đề? |
| `assets/bai3/evidence-02-p1.png` | 1 | Ảnh minh chứng Tác vụ 1 |
| `assets/bai3/evidence-03-p2.jpeg` | 2 | Ảnh minh chứng Tác vụ 2 (giải thích khái niệm) |
| `assets/bai3/evidence-04-p2.jpeg` | 2 | Ảnh minh chứng Tác vụ 2 |
| `assets/bai3/evidence-05-p3.png` | 3 | Ảnh minh chứng Tác vụ 3 (TOEIC) |
| `assets/bai3/evidence-06-p3.jpeg` | 3 | Ảnh minh chứng Tác vụ 3 |
| `assets/bai3/evidence-07-p3.jpeg` | 3 | Ảnh minh chứng Tác vụ 3 |
| `assets/bai3/evidence-08-p4.jpeg` | 4 | Ảnh bảng so sánh / kết luận? |

> Trước khi viết `bai3.html`, mình sẽ đọc từng ảnh để gán `alt` và chú thích đúng. Không đoán nội dung ảnh chỉ qua tên file.

---

## 5. Chi tiết Tiêu chí 6 (Bài 5) — giữ đúng giới hạn để không vi phạm Tiêu chí 7

| Chi tiết | Báo cáo gốc khẳng định | Tránh ghi trên website |
|---|---|---|
| Mô hình AI Chat | Giao diện **không xác định rõ mô hình** | Không nói "dùng DALL·E" |
| Adobe Firefly | Giao diện ghi **Gemini 3.1** | Không nói "dùng mô hình Firefly của Adobe" |
| Sản phẩm | Bài viết tổng hợp + mô tả hình, **chưa phải infographic hoàn chỉnh** | Không gọi là "infographic hoàn chỉnh" |
| Chất lượng ảnh | Firefly tạo chữ dù prompt cấm; AI Chat chỉ trả văn bản | Không tuyên bố so sánh được chất lượng ảnh giữa hai công cụ |
| Phạm vi | Xây nội dung số; **không khảo sát/chụp hiện vật thực địa** | Không ghi "đã đi thực địa / chụp thổ cẩm thật" |

> Cách trình bày này **cộng điểm Tiêu chí 7** (tư duy phản biện, trung thực) thay vì bị trừ liêm chính học thuật.

---

## 6. Liên kết chéo & điểm cộng toàn Portfolio

| Liên kết | Ý nghĩa với rubric |
|---|---|
| Bài 1 (cấu trúc thư mục) ↔ Bài 4 (cây Drive + quy tắc tên) | Thể hiện tính nhất quán của tư duy tổ chức dữ liệu (Tiêu chí 2 & 5) |
| Bài 2 (đánh giá nguồn) ↔ Bài 3 (kiểm tra chính xác, kiểm soát hallucination) ↔ Bài 6 (không tin nguồn do mô hình đưa) | Chuỗi "kiểm chứng" xuyên suốt 6 bài (Tiêu chí 3, 4, 7) |
| Bài 3 (10 nguyên tắc prompt) ↔ Bài 6 (nhật ký 4 prompt/đầu ra/chỉnh sửa) | Lý thuyết ↔ thực hành (Tiêu chí 4 & 7) |
| Bài 4 (nhật ký 7 ngày) ↔ Bài 6 (3 lớp chính sách) | Kỷ luật ghi chép và đối chiếu (Tiêu chí 5 & 7) |
| Bài 5 (đạo đức số hóa văn hóa) ↔ Bài 6 (sở hữu trí tuệ, tri thức truyền thống) | Gắn liêm chính với bối cảnh văn học của chủ sở hữu (Tiêu chí 6 & 7) |

---

## 7. Tóm tắt những nội dung đã có / còn thiếu / cần xác nhận

| Nhóm | Nội dung |
|---|---|
| **Đã có** | 6 báo cáo gốc (đọc toàn bộ); 6 PDF trong `assets/docs/`; 36 ảnh (`bai1`: 13, `bai3`: 8, `bai4`: 9, `bai5`: 5, `bai6`: 1); thông tin cá nhân (tên, MSSV, ngành Văn học, K70 Văn học B, thích hoa/sách/ngoại ngữ/gothic style); hướng thị giác **Moonlit Screenprint** đã duyệt; 7/8 tiêu chí có nền bằng chứng |
| **Còn thiếu** | Bài 2: toán tử & ảnh chụp kết quả tìm kiếm; Bài 6: file infographic riêng `.png/.svg` (đã có 1 ảnh trong DOCX); Bài 1: giải thích thiết kế & quy tắc đặt tên |
| **Cần xác nhận** | (1) Cho phép mượn quy tắc `TenNoiDung_PhienBan_Ngay` + viết giải thích mở rộng cho Bài 1 không? (2) Có toán tử/ảnh tìm kiếm cho Bài 2 không, hay giữ khung chờ? (3) Cảm nhận cá nhân đã hoàn chỉnh (bạn chỉnh lại trực tiếp trên website nếu muốn); (4) Câu "định hướng phát triển" đề xuất trong `index.html`; (5) Duyệt 3 tài liệu này trước khi triển khai tiếp giao diện |
