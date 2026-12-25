# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS, hosted on GitHub Pages from the `main` branch. No build step, no backend, no database.

## Users

- **Primary:** Instructor (thầy giáo) reviewing the submitted assignment and grading against the rubric in `../De_bai_Portfolio.md`.
- **Secondary:** Trần Ngọc Yên (student, MSSV 25032852) presenting and archiving her coursework; potential future readers/employers viewing the portfolio.

Situation: user opens one stable public URL to inspect the portfolio and samples/links to the six assignments, on desktop or mobile.

## Product Purpose

A digital portfolio for the course "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo" that consolidates six component assignments into one coherent personal site.

Success means: a submitted URL that loads reliably, an intuitive path through Intro / Projects / Summary, and clear presentation of each assignment's goal, process, and final artifact.

## Positioning

Static, durable, no-expiry public portfolio: free GitHub Pages hosting with versioned git history, replacing a paid / 7-day-preview WordPress setup. Content is under the student's direct control as plain HTML/CSS.

## Operating Context

- Assignment brief: `../De_bai_Portfolio.md` (requirements, section V, and 8-criterion rubric).
- Source assignment files: `../Baitap/` (Bai1–Bai6, .docx and .pdf).
- Submission: public URL + archived PDF of the project assignment.
- Deployment: commits pushed to `origin/main` (`https://github.com/Tran-Ngoc-Yen/Portfolio_NhapMonCongNgheSo.git`) trigger a GitHub Pages rebuild from `(root)`.

## Capabilities and Constraints

- Three required surfaces: Trang Giới thiệu (`index.html`), Trang Dự án (`projects.html`), Trang Tổng kết (`summary.html`), plus `styles.css`.
- Each of the six assignments must show: mục tiêu, tóm tắt quá trình thực hiện, and sản phẩm cuối cùng (PDF / image / video / link).
- Rubric emphasis: professional consistent design and navigation; screenshots for Tasks 1, 2, 4; prompt before/after comparison for Task 3; AI-created digital artifact for Task 5; 5–7 personal responsible-AI principles for Task 6; personal reflection on the summary page.
- No paid hosting, no expiring preview, no account-gated viewer. Repo must stay public for free GitHub Pages.
- Content language: Vietnamese (matching the assignment and audience).

## Brand Commitments

Owner: Trần Ngọc Yên (MSSV 25032852). Site presents her own coursework and personal reflections; avoid inventing achievements, quotes, or results not backed by `../Baitap/`.

## Evidence on Hand

- `../Baitap/Bai1_25032852_tranngocyen.docx`
- `../Baitap/Bai2_danh-gia-do-tin-cay-cac-nguon-tai-lieu-ve-cai-chet-trong-van-hoc.pdf`
- `../Baitap/Bai3_25032852_tran-ngoc-yen.pdf`
- `../Baitap/Bai4_25032852_tran-ngoc-yen_cong-nghe-so.docx`
- `../Baitap/Bai5_tran-ngoc-yen-25032852.docx`
- `../Baitap/Bai6_tranngocyen-25032852-bao_cao_bt4_su_dung_ai_co_trach_nhiem.docx`
- `../work_extract/text/` (extracted text from assignments)

No finalized personal bio, visual assets, or reflection text yet — copy is currently a scaffold.

## Product Principles

1. Rubric-first: every design and content choice serves the stated grading criteria.
2. Honest representation: show only work that exists in the source files; label placeholders clearly.
3. Durable and simple: static files, stable URL, no expiring preview or runtime dependency.
4. Easy to navigate: consistent header across all three pages, direct links to every artifact.

## Accessibility & Inclusion

Vietnamese-language content; readable on mobile and desktop; clear text contrast and semantic headings/links.
