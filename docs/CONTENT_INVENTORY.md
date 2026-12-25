# Content Inventory — Kiểm kê nguồn, bằng chứng & trạng thái biên tập

> Trạng thái: **Bản đề xuất để phê duyệt** · Chưa triển khai tiếp giao diện · **Chỉ đọc `@BaiTap`, tuyệt đối không sửa đổi**.
> Phạm vi kiểm kê: `Baitap/` (6 file gốc), `work_extract/` (bản trích text/ảnh), `Portfolio/assets/` (bản sao đã chuẩn bị cho website), `Portfolio/docs/` (tài liệu kiến trúc nội dung).

---

## 1. Kiểm kê file gốc trong `@BaiTap`

| # | File trong `Baitap/` | Định dạng | Kích thước | Đọc được? | Nội dung chính | PDF website (`assets/docs/`) |
|---|---|---|---|---|---|---|
| 1 | `Bai1_25032852_tranngocyen.docx` | DOCX | 1.41 MB | Có | B1–B11 thao tác File Explorer | `Bai1_25032852_tranngocyen.pdf` (6 trang, chuyển từ DOCX) |
| 2 | `Bai2_danh-gia-do-tin-cay-cac-nguon-tai-lieu-ve-cai-chet-trong-van-hoc.pdf` | PDF | 141 KB | Có | Bảng 10 nguồn × 5 tiêu chí, nhận xét, 4 vấn đề | Giữ nguyên bản gốc (2 trang) |
| 3 | `Bai3_25032852_tran-ngoc-yen.pdf` | PDF | 644 KB | Có | 3 tác vụ × 3 cấp prompt, 10 nguyên tắc, 8 ảnh | Giữ nguyên bản gốc (6 trang) |
| 4 | `Bai4_25032852_tran-ngoc-yen_cong-nghe-so.docx` | DOCX | 1.19 MB | Có | 4 công cụ cộng tác, nhật ký 7 ngày, 3 thách thức | `Bai4_25032852_tran-ngoc-yen_cong-nghe-so.pdf` (9 trang) |
| 5 | `Bai5_tran-ngoc-yen-25032852.docx` | DOCX | 1.87 MB | Có | Số hóa thổ cẩm H’Mông, 3 giao diện AI, 5 ảnh | `Bai5_tran-ngoc-yen-25032852.pdf` (6 trang) |
| 6 | `Bai6_tranngocyen-25032852-bao_cao_bt4_su_dung_ai_co_trach_nhiem.docx` | DOCX | 601 KB | Có | 3 lớp chính sách, 4 prompt, 3 mục đạo đức, 6 nguyên tắc, infographic | `Bai6_tranngocyen-25032852-bao_cao_bt4_su_dung_ai_co_trach_nhiem.pdf` (11 trang) |

**Tổng: 6/6 file đọc được, 0 file lỗi, 6 PDF sẵn sàng trong `Portfolio/assets/docs/` (~10.51 MB toàn bộ assets).**
Phương pháp chuyển DOCX → PDF: trích paragraph + inline image theo đúng thứ tự từ gói DOCX, render bằng PyMuPDF; đã kiểm tra trang đầu của cả 6 PDF khớp nội dung gốc. `@BaiTap` không bị ghi đè hay chỉnh sửa.

---

## 2. Kiểm kê ảnh minh chứng

| Bài | Thư mục `assets/` | Số ảnh | Nguồn | Mô tả | Trạng thái |
|---|---|---|---|---|---|
| 1 | `assets/bai1/` | 13 | `work_extract/images/Bai1_...` (trích từ DOCX) | `image1.png` – `image13.png`, thao tác B1–B11 | Đã copy, chưa gán nhãn chi tiết từng ảnh (đang dùng nhãn suy theo thứ tự B1–B11) |
| 2 | *(chưa có)* | 0 | — | Cần ảnh chụp kết quả tìm kiếm & toán tử | **Thiếu — khung chờ do bạn tự thêm** |
| 3 | `assets/bai3/` | 8 | Trích trực tiếp từ PDF gốc (`pymupdf.extract_image`) | `evidence-01-p1.png`, `evidence-02-p1.png`, `evidence-03-p2.jpeg`, `evidence-04-p2.jpeg`, `evidence-05-p3.png`, `evidence-06-p3.jpeg`, `evidence-07-p3.jpeg`, `evidence-08-p4.jpeg` | Đã copy; **chưa đọc nội dung từng ảnh để gán `alt`/chú thích đúng** |
| 4 | `assets/bai4/` | 9 | `work_extract/images/Bai4_...` | `image1.png` – `image9.png`, Trello/Docs/Drive/Chat | Đã copy, chưa gán nhãn chi tiết |
| 5 | `assets/bai5/` | 5 | `work_extract/images/Bai5_...` | `image1.png` – `image5.png`, Hình 1–5 đúng chú thích báo cáo | Đã copy, có chú thích theo báo cáo |
| 6 | `assets/bai6/` | 1 | `work_extract/images/Bai6_...` | Infographic trích từ DOCX (2666×1500) | Đã copy; **thiếu file riêng `infographic-ai-hoc-thuat.png/.svg`** → khung chờ |

**Tổng ảnh hiện có: 36** (13 + 0 + 8 + 9 + 5 + 1).

---

## 3. Kiểm kê nội dung theo 7 trường bắt buộc của mỗi bài

| Bài | Tên & mục tiêu | Bối cảnh / vấn đề | Quá trình | Công cụ | Sản phẩm đầu ra | Minh chứng | Kết quả & bài học | Nguồn tham khảo |
|---|---|---|---|---|---|---|---|---|
| 1 | Có | Có (biên tập) | Có (B1–B11) | Có (File Explorer) | Có | Có (13 ảnh) | Có (biên tập) | Không có trong báo cáo → **không bịa** |
| 2 | Có | Có (biên tập) | Có (chấm 5 tiêu chí) | **Không ghi công cụ tìm kiếm** | Có (bảng 10 nguồn) | **Thiếu ảnh/toán tử** | Có (4 vấn đề cần xử lý) | Có (10 nguồn được liệt kê) |
| 3 | Có | Có (biên tập) | Có (3 cấp × 3 tác vụ) | AI **không nêu tên mô hình** | Có (báo cáo + 10 nguyên tắc) | Có (8 ảnh, chờ gán nhãn) | Có (kết luận gốc) | Có (Pastötter & Bäuml 2014) |
| 4 | Có | Có (đề tài + vai trò) | Có (nhật ký 7 ngày) | Có (4 công cụ) | Có | Có (9 ảnh) | Có (3 thách thức + bảng ưu/nhược) | Không có mục riêng → **không bịa** |
| 5 | Có | Có (phạm vi nội dung số) | Có (3 cửa sổ AI) | Có (Claude, AI Chat, Firefly/Gemini 3.1) | Có (bài viết tổng hợp) | Có (5 ảnh) | Có (so sánh + giới hạn đạo đức) | Có (VME, UNESCO, WIPO) |
| 6 | Có | Có (3 lớp chính sách) | Có (4 prompt + đầu ra + chỉnh sửa) | Có (Claude Sonnet 5.5, công bố rõ) | Có (6 nguyên tắc + infographic) | Có (1 ảnh + khung chờ file riêng) | Có (3 mục đạo đức + kết luận) | Có (8 mục `[1]`–`[8]`) |

---

## 4. Phân loại tài liệu theo loại định dạng

| Loại | Số lượng | Vị trí |
|---|---|---|
| DOCX | 6 → 4 đã convert PDF + 2 PDF gốc | `Baitap/` (chỉ đọc) · `Portfolio/assets/docs/` |
| PDF (báo cáo) | 6 | `Portfolio/assets/docs/` |
| Ảnh PNG/JPEG minh chứng | 36 | `Portfolio/assets/bai1, bai3, bai4, bai5, bai6/` |
| Video / PPTX / link ngoài | 0 | Không có trong `@BaiTap` |
| File infographic riêng | 0 | **Thiếu** (chỉ có 1 ảnh nhúng trong DOCX Bài 6) |

---

## 5. Nội dung đã có / còn thiếu / cần xác nhận

### Đã có (dùng được ngay)
- 6 báo cáo gốc đọc toàn bộ; 6 PDF website; 36 ảnh minh chứng.
- Thông tin cá nhân do bạn xác nhận: **Trần Ngọc Yến**, MSSV 25032852, **Ngành Văn học**, K70 Văn học B, thích **hoa, đọc sách, ngoại ngữ, gothic style**.
- Hướng thị giác **Moonlit Screenprint** đã duyệt (bao gồm telemetry Impeccable đã bật theo lựa chọn "Yes").
- 3 tài liệu kiến trúc nội dung trong `docs/`.

### Còn thiếu (không tự bịa)
1. **Bài 2**: toán tử tìm kiếm nâng cao & ảnh chụp kết quả tìm kiếm → khung chờ trong `bai2.html`.
2. **Bài 6**: file `infographic-ai-hoc-thuat.png` hoặc `.svg` riêng → khung chờ trong `bai6.html` (đã có 1 ảnh trong DOCX để hiển thị thay thế nếu bạn đồng ý).
3. **Trang Tổng kết**: cảm nhận cá nhân & định hướng tương lai đã hoàn chỉnh (xem `CONTENT_ARCHITECTURE.md` mục 2.4).
4. **Bài 1**: phần giải thích quy tắc đặt tên & lý do thiết kế cấu trúc (báo cáo gốc không có).
5. **Bài 3**: nội dung 8 ảnh để gán chú thích chính xác.

### Cần bạn xác nhận trước khi triển khai tiếp giao diện
| # | Câu hỏi | Mặc định nếu bạn không nói gì |
|---|---|---|
| 1 | Duyệt sitemap 9 trang + các section bổ sung (Hero, Featured Work, Skills Index, Project Statistics, Learning Journey)? | Giữ nguyên đề xuất |
| 2 | Cho phép mượn quy tắc `TenNoiDung_PhienBan_Ngay` từ Bài 4 + viết giải thích thiết kế cho Bài 1 để hướng tới Mức 4 rubric? | Giữ sát báo cáo gốc, không mở rộng |
| 3 | Bài 2: có toán tử/ảnh tìm kiếm thật để cung cấp không, hay giữ khung chờ? | Giữ khung chờ, không bịa |
| 4 | Trang Tổng kết: cảm nhận cá nhân đã viết hoàn chỉnh; bạn có muốn chỉnh giọng không? | Giữ nguyên văn bản |
| 5 | Xác nhận câu "định hướng phát triển" đề xuất ở `index.html`? | Giữ nguyên đề xuất đã viết |
| 6 | Có đồng ý dùng 1 ảnh infographic trích từ DOCX Bài 6 (thay cho file riêng chưa có)? | Có |

### Ghi chú trạng thái giao diện
Trước khi nhận yêu cầu lập tài liệu này, đã có các file nháp `index.html`, `projects.html`, `bai1.html`, `styles.css`, `app.js`, `summary.html` (bản skeleton cũ). Theo yêu cầu **"Chưa triển khai giao diện"**, mình **dừng không chỉnh sửa tiếp** và chờ bạn duyệt 3 tài liệu trong `docs/`.
