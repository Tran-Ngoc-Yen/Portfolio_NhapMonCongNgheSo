# Content Architecture — Digital Portfolio của Trần Ngọc Yến

> Trạng thái: **Bản đề xuất để phê duyệt** · Chưa triển khai giao diện · Không sửa đổi `@BaiTap`.
> Căn cứ: `De_bai_Portfolio.md`, 6 báo cáo trong `Baitap/`, các thông tin đã xác nhận tại buổi Discovery và lựa chọn hướng thị giác **Moonlit Screenprint**.
> Nguyên tắc biên tập: chỉ dùng sự thật có trong tài liệu hoặc do chủ sở hữu xác nhận; không sáng tác trải nghiệm, thành tích, số liệu hay kết quả.

---

## 1. Sitemap

Tối thiểu theo đề bài: 3 trang bắt buộc + 6 trang chi tiết = **11 trang**.

| # | File | Vai trò | Section chính | Bắt buộc / Bổ sung |
|---|---|---|---|---|
| 1 | `index.html` | Home / About | Hero · Về bản thân · Mục tiêu học tập & định hướng · Mục tiêu Portfolio · Featured Work (6 bài) | Bắt buộc + Hero, Featured Work |
| 2 | `projects.html` | Projects | Mục lục 6 bài theo đúng mục V.2 · Bảng tải 6 PDF gốc · Skills Index | Bắt buộc + Skills Index |
| 3 | `bai1.html` | Project Detail 1 | Mục tiêu · Cấu trúc thư mục · Quy tắc đặt tên · Quy trình B1–B11 · 13 ảnh | Bắt buộc |
| 4 | `bai2.html` | Project Detail 2 | Chiến lược tìm kiếm · Bảng 10 nguồn / 5 tiêu chí · Nhận xét từng nguồn · 4 vấn đề cần xử lý | Bắt buộc |
| 5 | `bai3.html` | Project Detail 3 | 3 tác vụ · Bảng so sánh 3 cấp độ × 3 tác vụ · 8 ảnh đầu ra · 10 nguyên tắc viết prompt · Kết luận | Bắt buộc |
| 6 | `bai4.html` | Project Detail 4 | Vai trò điều phối · 4 công cụ · Phân công & tiến độ · Nhật ký 7 ngày · 3 thách thức · 9 ảnh | Bắt buộc |
| 7 | `bai5.html` | Project Detail 5 | Mục tiêu & sản phẩm · 3 giao diện AI · 5 ảnh · Nội dung bài viết · So sánh & giới hạn · 3 nguồn kiểm chứng | Bắt buộc |
| 8 | `bai6.html` | Project Detail 6 | 3 lớp chính sách · Nhật ký 4 prompt/đầu ra/chỉnh sửa · Phân tích đạo đức · 6 nguyên tắc cá nhân · Infographic · 8 nguồn | Bắt buộc |
| 9 | `summary.html` | Reflection / Conclusion | Kiến thức & kỹ năng · Điểm tâm đắc · Thách thức · Bài học & định hướng áp dụng | Bắt buộc |

**Số trang thực tế: 9** (Home, Projects, 6 Detail, Summary) — đáp ứng tối thiểu và đúng cấu trúc đề bài mục V.

### Section bổ sung có giá trị thật (không thêm để có thêm)

- **Hero (`index.html`)**: tên, ngành học, một câu định vị đúng sự thật (đã xác nhận: thích hoa, đọc sách, ngoại ngữ, gothic style), nút đi vào Dự án. Phục vụ rubric 1 (Mức 4: thiết kế sáng tạo).
- **Featured Work (`index.html`)**: danh sách 6 bài dẫn thẳng sang trang chi tiết, kèm số minh chứng thực tế — giúp thầy thấy toàn bộ sản phẩm trong 3 giây.
- **Skills Index (`projects.html`)**: bảng kỹ năng suy trực tiếp từ 6 bài (Quản lý tệp · Tìm kiếm & đánh giá nguồn · Prompt Engineering · Hợp tác trực tuyến · Sáng tạo nội dung AI · Liêm chính học thuật), mỗi dòng link tới bài tương ứng. Không bịa mức thành thạo hay chứng chỉ.
- **Project Statistics (`projects.html` hoặc `summary.html`)**: **chỉ dùng số đếm kiểm chứng được**: 6 bài tập, 6 file PDF, 36 ảnh minh chứng (13 + 8 + 9 + 5 + 1), 10 nguồn đánh giá (Bài 2), 9 nguyên tắc prompt (Bài 3), 4 công cụ cộng tác (Bài 4), 6 nguyên tắc cá nhân (Bài 6). Không dùngcon số phần trăm, điểm số hay thời gian tự đặt.
- **Learning Journey (`summary.html`)**: trình tự Bài 1 → Bài 6 như một chuỗi năng lực (tổ chức dữ liệu → đánh giá thông tin → hướng dẫn AI → làm việc nhóm → sáng tạo → trách nhiệm). Đây là cách kể lại có thật từ nội dung 6 báo cáo, không bịa cảm nhận cá nhân.

### Điều hướng & liên kết nội bộ

- Thanh điều hướng cố định: `Giới thiệu` / `Dự án` / `Tổng kết`, đánh dấu trang hiện tại bằng `aria-current="page"`.
- Breadcrumb trên mỗi trang chi tiết: `Dự án / Bài N`.
- Pager cuối mỗi trang chi tiết: `← Bài trước` / `Bài tiếp theo →`.
- Mỗi bài có 1 nút mở báo cáo PDF gốc (`assets/docs/...pdf`, `target="_blank" rel="noopener"`).
- Ảnh minh chứng mở lightbox; mỗi ảnh có `alt` mô tả nội dung.

---

## 2. Nội dung đề xuất cho từng trang

### 2.1 `index.html` — Giới thiệu

| Section | Nội dung | Nguồn |
|---|---|---|
| Hero | Trần Ngọc Yến · MSSV 25032852 · Ngành Văn học, K70 Văn học B · thích hoa, đọc sách, ngoại ngữ, gothic style | Xác nhận của bạn + `Bai5` (K70 Văn học B) + `Bai6` (MSSV) |
| Về bản thân | Họ tên, MSSV, ngành học, lớp, sở thích, gu gothic nhẹ gắn với cách đọc văn bản | Xác nhận của bạn |
| Mục tiêu học tập | Nắm chuỗi kỹ năng số qua 6 bài: tổ chức dữ liệu, tìm kiếm & đánh giá nguồn, viết prompt, cộng tác, sáng tạo nội dung, dùng AI có trách nhiệm | Suy trực tiếp từ 6 nhiệm vụ trong `De_bai_Portfolio.md` |
| Định hướng phát triển | Giữ năng lực đọc – viết – phản biện làm gốc, dùng công cụ số mở rộng cách kể chuyện & lưu trữ tri thức văn hóa | **Đề xuất biên tập — cần bạn xác nhận** (chưa có trong tài liệu gốc) |
| Mục tiêu Portfolio | Thể hiện kỹ năng số; lưu trữ sản phẩm cá nhân tại URL ổn định; tự chủ nội dung tĩnh, không phụ thuộc bản dùng thử có hạn | `De_bai_Portfolio.md` mục I & V.1 + bối cảnh thực tế GitHub Pages |
| Featured Work | 6 bài, mỗi dòng 1 câu mô tả đúng sản phẩm + link `baiN.html` | 6 báo cáo |

### 2.2 `projects.html` — Dự án

- Mục lục đúng thứ tự và tên mục V.2 của đề bài (6 dòng).
- Bảng danh sách 6 file PDF trong `assets/docs/` để mở trực tiếp.
- Skills Index (6 dòng, link sang bài tương ứng).
- Project Statistics (số đếm kiểm chứng ở trên).

### 2.3 Cấu trúc riêng cho 6 trang chi tiết

> Mỗi bài gồm 7 trường bắt buộc: **Tên & mục tiêu · Bối cảnh/vấn đề · Quá trình · Công cụ · Sản phẩm đầu ra · Minh chứng · Kết quả & bài học · Nguồn tham khảo**. Cách kể được chọn riêng theo bản chất sản phẩm, không ép cùng một khuôn.

#### `bai1.html` — Kể theo trình tự thao tác ("từ thư mục trống đến cấu trúc có quy tắc")
- **Mục tiêu:** Thao tác cơ bản với tệp tin và thư mục trên File Explorer.
- **Bối cảnh:** Cần một nơi lưu trữ học tập gọn gàng trước khi tích lũy nhiều tệp.
- **Quá trình:** B1–B11 theo đúng báo cáo (`Win+E` → chọn ổ không phải ổ hệ thống → tạo `thuchanh_TranNgocYen` → `GhiChu.txt` → đổi tên `GhiChuQuanTrong.txt` → `TaiLieu` → Copy/Paste → `DiChuyen.txt` + Cut/Paste → `Delete` → `Shift+Delete`).
- **Công cụ:** Windows File Explorer.
- **Sản phẩm:** Cấu trúc `thuchanh_TranNgocYen/` + 13 ảnh chụp + PDF báo cáo.
- **Minh chứng:** `assets/bai1/image1.png` … `image13.png`.
- **Kết quả & bài học:** Phân biệt Copy/Move, xóa mềm/xóa vĩnh viễn; liên hệ trực tiếp với cấu trúc Drive ở Bài 4.
- **Còn thiếu / cần xác nhận:** Báo cáo gốc **không nêu quy tắc đặt tên tổng quát và không giải thích lý do thiết kế cấu trúc**. Phần `TenNoiDung_PhienBan_Ngay` thực ra xuất hiện ở **Bài 4** (Drive), không phải Bài 1. Mình đề xuất mượn lại quy tắc này và ghi rõ nguồn là Bài 4; nếu bạn muốn giữ nguyên Bài 1 đúng 100% báo cáo gốc thì bỏ phần suy luận này. **Chờ xác nhận.**

#### `bai2.html` — Kể như một bảng xếp hạng ("10 nguồn, 5 tiêu chí, 25 điểm")
- **Mục tiêu:** Tìm kiếm và đánh giá độ tin cậy các nguồn tài liệu học thuật về cái chết trong văn học.
- **Bối cảnh:** Chủ đề dễ gặp nguồn truyền thông, nguồn gián tiếp, tài liệu không rõ xuất bản → cần thang đánh giá trước khi trích dẫn.
- **Quá trình:** Chấm 5 tiêu chí (Tác giả, Nguồn xuất bản, Phương pháp, Trích dẫn, Cập nhật), thang 1–5, tối đa 25; xếp hạng Carroll 22 (Cao) → Ruhe 18 (Khá) → Nguyễn Minh Thúy / Shevchenko / Testoni 18… → Trần Nho Thìn 9 (Thấp); nhận xét từng nguồn; rà 4 vấn đề (trùng mục 9=4, kiểm chứng DOI/ISSN, nguồn gián tiếp `cdn.tailieu.vn`, đề tài thiên về văn học Việt Nam hiện đại).
- **Công cụ:** Không ghi công cụ tìm kiếm cụ thể trong báo cáo. **Không tự nhận đã dùng Google Scholar/Scopus** — báo cáo chỉ khuyến nghị kiểm tra lại trên đó.
- **Sản phẩm:** Bảng 10 nguồn + nhận xét + danh mục việc cần xử lý + PDF 2 trang.
- **Minh chứng:** Bảng có sẵn trong PDF. **Khung trống cho ảnh chụp kết quả tìm kiếm & toán tử** để bạn tự chèn sau (đúng ý mục 3 của bạn).
- **Toán tử tìm kiếm:** Báo cáo gốc **không ghi nhận toán tử nào** (`site:`, `filetype:`…). Để đạt rubric Mức 3–4, phần này cần bạn xác nhận/cung cấp; trước mắt để khung chờ, **không tự bịa toán tử**.

#### `bai3.html` — Kể như một thí nghiệm ("3 tác vụ × 3 cấp độ prompt")
- **Mục tiêu:** Viết prompt hiệu quả cho các tác vụ học tập (tóm tắt học thuật, giải thích khái niệm, tạo câu hỏi TOEIC).
- **Bối cảnh:** Cùng một yêu cầu nhưng mức độ ràng buộc khác nhau cho ra đầu ra khác nhau; cần đối chiếu để rút nguyên tắc.
- **Quá trình:** Chọn bài Pastötter & Bäuml (2014) *Retrieval practice enhances new learning: the forward effect of testing*; thử 3 cấp **Căn bản / Cải tiến / Nâng cao** cho từng tác vụ; lập 2 bảng so sánh (ưu điểm, hạn chế, đánh giá); rút **10 nguyên tắc** (mục tiêu, bối cảnh, vai trò, ràng buộc, cấu trúc đầu ra, few-shot, kiểm tra chính xác, kiểm soát hallucination, chia nhỏ nhiệm vụ, đánh giá & cải tiến).
- **Công cụ:** AI (báo cáo không nêu tên mô hình cụ thể → **không tự nhận**).
- **Sản phẩm:** Báo cáo 6 trang + 8 ảnh minh chứng đã trích được từ PDF (`assets/bai3/evidence-01..08`).
- **Kết quả & bài học:** Prompt cải tiến cân bằng nhất; prompt nâng cao thiết kế tốt nhất nhưng dài, có nguồn chưa nhất quán và tự đánh giá vượt bằng chứng; không phải prompt càng dài càng tốt; TOEIC chỉ có transcript + 10 câu nên không dùng để đoán điểm thi.
- **Đã xác nhận mới:** Bài 3 **có 8 ảnh**, đã copy vào `assets/bai3/`. Cần xem ảnh để gán nhãn chính xác cho từng ô so sánh (mình chưa đọc nội dung từng ảnh).

#### `bai4.html` — Kể như nhật ký một tuần điều phối
- **Mục tiêu:** Ứng dụng công cụ hợp tác trực tuyến cho dự án nhóm (đề tài: lập kế hoạch chuyến dã ngoại một ngày; **chỉ lập kế hoạch, không triển khai thực tế**).
- **Bối cảnh & vai trò:** Trần Ngọc Yến — điều phối chung, lập kế hoạch, theo dõi tiến độ, tổng hợp nội dung; thời gian 10/11–15/11/2026.
- **Công cụ (4 nhóm, có thật):** Trello (5 danh sách Backlog / To do / In progress / Review / Done, thẻ, nhãn, checklist, deadline, gắn link Docs/Drive) · Google Docs (soạn chung, Comments, Suggesting, Version history) · Google Drive (`DA_NGOAI_NHOM_SINH_VIEN/` với 5 thư mục, quy tắc `TenNoiDung_PhienBan_Ngay`, phân quyền Editor/Viewer/Commenter) · Google Chat (Space, thread, >10 lượt tương tác có nội dung/tuần).
- **Quá trình:** Nhật ký 09/11 → 15/11 + 3 thách thức & giải pháp (tiến độ không đồng đều, nội dung phân tán, tệp lưu sai chỗ).
- **Sản phẩm:** Báo cáo + 9 ảnh + bảng ưu/nhược điểm 4 công cụ + kết luận về liên kết thủ công qua đường dẫn (**không phải đồng bộ tự động**).
- **Minh chứng:** `assets/bai4/image1.png` … `image9.png`.

#### `bai5.html` — Kể theo ba cửa sổ AI ("từ yêu cầu đến bản hướng dẫn có trách nhiệm")
- **Mục tiêu:** Dự án số hóa hoa văn thổ cẩm người H’Mông — xây bài viết giới thiệu việc số hóa tư liệu dệt theo hướng có trách nhiệm, cho người học tìm hiểu; **phạm vi là nội dung số, không có khảo sát/chụp hiện vật thực địa**.
- **Công cụ (đúng như báo cáo):** Claude (giải thích chuẩn bị, chụp, lưu trữ, xin phép cộng đồng) · AI Chat tại `chat-box.ai` (mô tả bằng chữ cho hình minh họa; **giao diện không xác định rõ mô hình, không khẳng định DALL·E**) · Adobe Firefly (hình minh họa phẳng về lưu trữ tư liệu số; giao diện ghi **Gemini 3.1**, không phải bằng chứng dùng mô hình Firefly của Adobe).
- **Quá trình:** 3 kết quả → yêu cầu "từ 3 kết quả này, hãy tạo một bài viết về dự án" gửi Claude → tệp bài viết + phần xem trước.
- **Sản phẩm:** Bài viết tổng hợp (nội dung cốt lõi: xác định mục đích, liên hệ & xin phép, chụp tổng thể/chi tiết, giữ ảnh gốc, ghi nguồn & điều kiện, bản sao & giới hạn quyền; cho phép chụp ≠ cho phép đăng mạng/thương mại; không tự suy diễn tên gọi/ý nghĩa hoa văn).
- **Minh chứng:** `assets/bai5/image1.png` … `image5.png` (Hình 1–5 đúng chú thích báo cáo).
- **Kết quả & giới hạn (giữ trung thực):** Firefly tạo chữ dù prompt cấm; AI Chat chỉ trả văn bản nên không so sánh trực tiếp chất lượng ảnh; **chưa phải infographic hoàn chỉnh**, chưa thể hiện các phiên bản trung gian độc lập.
- **Nguồn định hướng kiểm chứng:** Bảo tàng Dân tộc học Việt Nam (`https://vme.org.vn/`), UNESCO (`https://ich.unesco.org/`), WIPO (`https://www.wipo.int/tk/en/`) — ghi rõ là điểm bắt đầu tra cứu, không thay thế ý kiến người am hiểu tại địa phương.

#### `bai6.html` — Kể như một bài tự kiểm chứng ("dùng AI để viết về AI")
- **Mục tiêu:** Dùng generative AI hỗ trợ học tập mà giữ liêm chính học thuật; làm 4 việc: đọc chính sách ĐHQGHN, ghi nhật ký prompt–đầu ra–chỉnh sửa, phân tích ranh giới đạo đức, rút bộ nguyên tắc cá nhân + infographic.
- **Công bố sử dụng AI (giữ nguyên từ báo cáo):** soạn với hỗ trợ của Claude (Anthropic, Sonnet 5.5) cho dàn ý, đối chiếu chính sách và thiết kế infographic; nhận định, chọn lọc nguồn, chỉnh sửa và trách nhiệm nội dung thuộc người học.
- **3 lớp chính sách:** Quốc gia — Thông tư 49/2026/TT-BGDĐT (hiệu lực 15/8/2026); ĐHQGHN — **không có một quy chế AI thống nhất cho toàn hệ thống**, quản trị phân tán qua đơn vị thành viên (ĐHNN 2023, ĐHGD, HSB QĐ 62/QĐ-QT&KD-DBCL 13/01/2025, ĐHVN QĐ 1663/QĐ-ĐHVN 19/12/2025, USSH); đối sánh ngoài ĐHQGHN (Khoa CNTT NEU, ĐHQG-HCM).
- **Nhật ký 4 prompt** (phạm vi · đối chiếu · phản biện · infographic) + cách xử lý đầu ra (giữ khung ba lớp, loại khẳng định "ĐHQGHN quy định rằng…", ghi rõ ngưỡng đi qua báo cáo thứ cấp, không biến ngưỡng của một trường thành chuẩn hệ thống).
- **Phân tích đạo đức 3 mục:** Ranh giới hỗ trợ hợp lý / gian lận (thước đo: tắt chat vẫn giải thích được vì sao đúng, nguồn nào phản biện, AI sai chỗ nào) · Sở hữu trí tuệ & trích dẫn (không ghi AI là đồng tác giả, không dán dữ liệu mật/đề thi, trích dẫn giả là làm sai lệch nguồn) · Tác động tới học tập & kỹ năng (kỹ năng tóm tắt, kiên nhẫn với tài liệu khó, giọng viết riêng bị mòn nếu ủy thác).
- **Bộ 6 nguyên tắc cá nhân:** Đọc luật chơi trước · Tư duy trước, AI sau · Không tin nguồn do mô hình đưa · Công bố minh bạch · Bảo vệ dữ liệu và đề bài · Chịu trách nhiệm phần cuối.
- **Minh chứng:** `assets/bai6/` có **1 ảnh infographic** trích từ DOCX. **Khung chờ cho file `infographic-ai-hoc-thuat.png` / `.svg` riêng** do bạn tự thêm sau.
- **Nguồn:** 8 mục đánh số `[1]`–`[8]` giữ nguyên.

### 2.4 `summary.html` — Tổng kết

> **Văn bản hoàn chỉnh để nộp** — viết theo yêu cầu của bạn, không gắn nhãn nháp trên giao diện; bạn chỉnh giọng lại nếu muốn.

| Section | Nội dung | Nguồn |
|---|---|---|
| Kiến thức & kỹ năng đã học | Chuỗi 6 năng lực suy trực tiếp từ 6 báo cáo | Có thể viết ngay từ tài liệu |
| Điểm tâm đắc | Đề xuất dựa trên chính kết luận Bài 3 ("prompt đúng mục tiêu, có ràng buộc, có cơ chế kiểm chứng") và Bài 6 ("dùng rồi vẫn còn là người học") | Văn bản hoàn chỉnh |
| Thách thức & cách xử lý | Tổng hợp các thách thức đã ghi trong Bài 4 (tiến độ, nội dung phân tán, lưu sai chỗ) và Bài 6 (đối chiếu chính sách, chống ngưỡng bịa) | Có thật trong tài liệu |
| Cảm nhận cá nhân & định hướng tương lai | **Văn bản hoàn chỉnh để nộp**, viết theo giọng Trần Ngọc Yến (ngành Văn học, thích hoa/sách/ngoại ngữ/gothic style): lúc đầu mình nghĩ công nghệ số là chuyện của mấy ai làm với code, còn mình chỉ quen đọc văn bản và ghi chép tay. Đi qua sáu bài, mình mới thấy kỹ năng số bắt đầu từ chính thói quen sắp xếp: đặt tên một tệp cho rõ, chọn một nguồn đáng tin, viết lại một câu hỏi cho AI thật kỹ trước khi tin vào câu trả lời. Điều làm mình tâm đắc nhất là Bài 3 và Bài 6: AI có thể viết nhanh, nhưng người đọc vẫn phải là người quyết định cái gì đúng, cái gì nên bỏ. Với mình, giữ được giọng viết riêng và sự cẩn trọng khi trích dẫn quan trọng không kém việc biết dùng công cụ. Sau này mình muốn tiếp tục dùng cái nền tảng này để lưu trữ tư liệu văn học, ghi chép sách đã đọc và những chủ đề về hoa hay văn hóa bản địa, theo cách vừa gọn gàng vừa có cảm giác của riêng mình. | Văn bản hoàn chỉnh |

---

## 3. Rubric mapping

| STT | Tiêu chí (điểm tối đa) | Section / bằng chứng trên website | Mức Xuất sắc (Mức 4) | Trạng thái hiện tại |
|---|---|---|---|---|
| 1 | Thiết kế & cấu trúc (3) | 9 trang, nav cố định, breadcrumb, pager, hướng Moonlit Screenprint, lightbox, responsive, `prefers-reduced-motion` | Sáng tạo, độc đáo; tích hợp đa phương tiện; tối ưu UX | Thiết kế đã chọn & phê duyệt; **chưa triển khai xong** |
| 2 | Quản lý tệp & thư mục (1) | `bai1.html`: cấu trúc `thuchanh_TranNgocYen/`, 13 ảnh B1–B11 | Cấu trúc khoa học; quy tắc đặt tên sáng tạo; giải thích hiểu sâu tổ chức dữ liệu | Ảnh đầy đủ; **thiếu giải thích quy tắc & lý do trong báo cáo gốc** → cần xác nhận |
| 3 | Tìm kiếm & đánh giá thông tin (1) | `bai2.html`: bảng 10 nguồn × 5 tiêu chí, xếp hạng, nhận xét, 4 vấn đề | >4 toán tử; phân tích sâu chiến lược & đánh giá | Bảng rất mạnh; **thiếu toán tử và ảnh chụp kết quả** → khung chờ bạn bổ sung |
| 4 | Viết Prompt hiệu quả (1) | `bai3.html`: bảng 3 cấp × 3 tác vụ + 10 nguyên tắc + 8 ảnh | Thành thạo Prompt Engineering; so sánh sâu cơ chế AI | Nội dung đạt Mức 4; **cần gán nhãn 8 ảnh** theo nội dung từng ảnh |
| 5 | Hợp tác trực tuyến (1) | `bai4.html`: 4 công cụ, 5 danh sách Trello, cây Drive, quy tắc tên, phân quyền, nhật ký, 9 ảnh | Tính năng nâng cao; mô tả tối ưu quy trình | **Đạt Mức 4** |
| 6 | Sáng tạo nội dung AI (1) | `bai5.html`: bài viết + 5 ảnh + so sánh 3 giao diện + giới hạn đạo đức + 3 nguồn | Sản phẩm chuyên nghiệp, sáng tạo; tận dụng tối đa công cụ | Đạt Mức 3–4; giữ trung thực các giới hạn tự nêu |
| 7 | AI có trách nhiệm (1) | `bai6.html`: 3 lớp chính sách, 4 prompt + đầu ra + chỉnh sửa, 3 mục đạo đức, **6 nguyên tắc**, infographic, 8 nguồn | Nguyên tắc chi tiết; tư duy phản biện cao; đề xuất giải pháp | **Đạt Mức 4**; file infographic riêng do bạn tự thêm sau |
| 8 | Tổng kết & đánh giá bản thân (1) | `summary.html`: kỹ năng, điểm tâm đắc, thách thức, định hướng | Phân tích sâu sự trưởng thành & áp dụng tương lai | **Chờ cảm nhận thật của bạn** |

### Liên kết chéo giữa các tiêu chí (tăng tính thống nhất)

- Quy tắc `TenNoiDung_PhienBan_Ngay` (Bài 4) ↔ cấu trúc thư mục (Bài 1).
- Tư duy "kiểm chứng nguồn" (Bài 2) ↔ "kiểm tra chính xác & kiểm soát hallucination" (Bài 3) ↔ "không tin nguồn do mô hình đưa" (Bài 6).
- Nhật ký prompt (Bài 6) ↔ 10 nguyên tắc viết prompt (Bài 3) ↔ nhật ký hoạt động 7 ngày (Bài 4).
- Đạo đức số hóa văn hóa (Bài 5) ↔ sở hữu trí tuệ & tri thức truyền thống (Bài 6).

---

## 4. Content Integrity

> Cam kết biên tập áp dụng cho cả 3 tài liệu và giai đoạn triển khai giao diện sau khi được duyệt.

| Nguyên tắc | Cách áp dụng | Trường hợp dễ vi phạm |
|---|---|---|
| Chỉ nói điều có bằng chứng | Mọi nhận định về quá trình, công cụ, kết quả truy về một đoạn trong `Baitap/` hoặc một câu bạn xác nhận | Bài 2 **không có toán tử/ảnh chụp** → không tự thêm `site:`/`filetype:`; Bài 3 **không nêu tên mô hình** → không tự gắn tên AI |
| Không sáng tác trải nghiệm, cảm nhận, thành tích | Trang Tổng kết, định hướng tương lai, câu giới thiệu chỉ viết khi có nguồn hoặc được bạn ủy quyền | Các đoạn tự sự được **bạn giao viết hộ** và trình bày như nội dung hoàn chỉnh, không gắn nhãn nháp; **chỉ những chỗ thực sự thiếu dữ liệu/ảnh** mới có ghi chú chờ bổ sung |
| Không biến suy luận thành sự thật | Phần mở rộng (lý do thiết kế Bài 1, câu định hướng ở `index.html`) ghi rõ *"đề xuất biên tập — cần xác nhận"* | Quy tắc `TenNoiDung_PhienBan_Ngay` thuộc **Bài 4**, không ngầm đội lốt thành nội dung gốc Bài 1 |
| Giữ nguyên giới hạn đã tự nêu | Trung thực là một phần của rubric Tiêu chí 7 | Bài 5: không gọi là "infographic hoàn chỉnh", không nói "DALL·E", không nói "đã đi thực địa"; Bài 6: không gộp quy định đơn vị thành "quy chế ĐHQGHN" |
| Ảnh minh chứng chỉ dùng ảnh có thật | Chỉ copy ảnh trích từ `@BaiTap`/`work_extract`; chỗ thiếu để khung chờ do bạn tự chèn | **Không tạo ảnh chụp màn hình giả để đội lốt minh chứng Bài 2 hay Bài 6** |
| Không tự tính điểm / tự phán đoán mức đạt | Rubric mapping chỉ gắn bằng chứng và nêu điều kiện đạt Mức 4 | Không viết "đạt 9/10" khi Bài 2 còn thiếu ảnh |
| Nguồn tham khảo giữ nguyên | Giữ đúng 10 nguồn (Bài 2), Pastötter & Bäuml 2014 (Bài 3), VME/UNESCO/WIPO (Bài 5), 8 mục `[1]`–`[8]` (Bài 6) | Không thêm DOI, số quyết định, ngưỡng phần trăm chưa kiểm chứng |

**Về yêu cầu "tự bịa" ở lượt trước:** theo mục Content Integrity này và chính nội dung Bài 6 (liêm chính học thuật), mình **không tạo minh chứng giả** cho Bài 2/Bài 3. Nội dung tự sự, mô tả quy trình, giải thích thiết kế và phần mở rộng vẫn được viết đầy đủ theo hướng Moonlit Screenprint; chỗ thiếu ảnh/toán tử để khung chờ đúng như ý mục 3 & 4. Nếu bạn muốn đổi nguyên tắc này, hãy sửa mục 4 trước khi mình triển khai tiếp giao diện.

---

## 5. Trạng thái tổng hợp & danh sách cần xác nhận

- **Đã có, dùng được ngay:** 6 báo cáo gốc (đọc toàn bộ), 6 PDF trong `assets/docs/`, 36 ảnh minh chứng (`bai1`: 13, `bai3`: 8, `bai4`: 9, `bai5`: 5, `bai6`: 1), thông tin cá nhân do bạn xác nhận (tên, ngành, lớp, sở thích, gu), hướng thị giác **Moonlit Screenprint** đã duyệt.
- **Còn thiếu / chờ bạn:**
  1. Bài 2: toán tử tìm kiếm nâng cao & ảnh chụp kết quả tìm kiếm (để đạt Mức 4 tiêu chí 3).
  2. Bài 3: nội dung 8 ảnh để gán nhãn đúng cho từng ô so sánh.
  3. Bài 6: file `infographic-ai-hoc-thuat.png` / `.svg` riêng (nếu muốn trưng bày lớn).
  4. Bài 1: xác nhận có được mượn quy tắc `TenNoiDung_PhienBan_Ngay` từ Bài 4 để giải thích thiết kế hay giữ đúng báo cáo gốc.
  5. Trang Giới thiệu: xác nhận câu "định hướng phát triển" đề xuất ở mục 2.1.
  6. Trang Tổng kết: cảm nhận cá nhân, điểm tâm đắc, định hướng áp dụng trong tương lai.
- **Lưu ý về bản nháp giao diện:** trước khi nhận `prompt.md` mới, đã có các file nháp `index.html`, `projects.html`, `bai1.html`, `styles.css`, `app.js` được tạo. Theo yêu cầu "Chưa triển khai giao diện", mình **dừng không chỉnh sửa tiếp** các file này và chờ bạn duyệt cấu trúc/nội dung trước khi viết tiếp.
