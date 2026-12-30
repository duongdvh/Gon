<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# Gọn · Everyday tools, made simple
<p align="center"><strong>Công cụ PDF, hình ảnh, văn bản, QR và Idea Lab ưu tiên riêng tư.</strong></p>
<p align="center">[Mở ứng dụng](https://duongdvh.github.io/Gon/) · [GitHub](https://github.com/duongdvh/Gon)</p>
<p align="center"><img src="docs/images/gon-overview.jpg" width="880" alt="Gọn · Everyday Tools"></p>
<p align="center"><sub>Ảnh chụp website từ dự án.</sub></p>

| Điểm nổi bật | Mô tả |
|---|---|
| 01 | PDF và ảnh |
| 02 | QR, JSON và mật khẩu |
| 03 | Idea Lab xử lý tại máy |

---


**Website:** [gon](https://duongdvh.github.io/Gon/) · **Author:** [Hai Duong · HACKATO](https://duongdvh.github.io/Profile/)


![Ảnh chụp trang chủ Gọn và phần đầu công cụ Ý tưởng → AI](docs/images/gon-overview.jpg)

**Idea Lab làm gì?** Gọn ghép prompt và kế hoạch từ các mẫu có sẵn trong trình duyệt; bạn sao chép kết quả sang công cụ AI mình chọn. Gọn **không tự gọi mô hình AI**. Các công cụ tệp cũng xử lý nội dung trên thiết bị; một số thư viện cần mạng để tải.

[Thử website Gọn](https://duongdvh.github.io/Gon/) · [Hướng dẫn chạy trên máy](#chạy-trên-máy)

*The screenshot shows the live static website. Idea Lab assembles prompts locally; it does not call an AI model.*

<details open>
<summary><strong>🇻🇳 VN · Hướng dẫn tiếng Việt</strong></summary>

## Giới thiệu

Gọn là bộ tiện ích web miễn phí, ưu tiên điện thoại và quyền riêng tư. Người dùng có thể biến ý tưởng thành prompt và kế hoạch để làm tiếp với AI, gộp/trích trang PDF, chuyển ảnh hoặc DOCX sang PDF, xử lý văn bản, tạo mã QR, tạo mật khẩu ngẫu nhiên và nén ảnh ngay trong trình duyệt. Không cần tài khoản; nội dung và tệp không được tải lên máy chủ.

## Sử dụng

1. Mở [Gọn](https://duongdvh.github.io/Gon/).
2. Chọn **Ý tưởng → AI** để tạo prompt và kế hoạch theo mục tiêu: website, video ngắn, bài đăng mạng xã hội, hình ảnh, học tập, kinh doanh hoặc giải quyết vấn đề.
3. Chọn một tiện ích khác để xử lý văn bản/JSON, gộp hoặc trích trang PDF, chuyển JPG/PNG/WebP/HEIC/HEIF hoặc DOCX sang PDF, tạo mã QR, tạo mật khẩu hoặc nén ảnh.
4. Nhập nội dung hoặc chọn tệp, chỉnh tùy chọn rồi sao chép/tải kết quả.

## Công cụ

- **Xử lý văn bản:** đếm ký tự/từ, xóa khoảng trắng thừa, bỏ dòng trùng, sắp xếp dòng, đổi chữ hoa/thường và sao chép.
- **Ý tưởng → AI:** tạo prompt có ngữ cảnh, đối tượng, phong cách và tiêu chí đầu ra; kèm kế hoạch nhiều bước phù hợp với loại dự án. Gọn không gọi API AI; người dùng sao chép prompt sang ChatGPT, Gemini, Claude hoặc công cụ khác.
- **PDF:** gộp tối đa 10 tệp theo thứ tự có thể sắp xếp hoặc trích trang theo dải như `1-3, 5, 8-10`. Hạn mức là 50 MB mỗi tệp.
- **Chuyển đổi:** ghép tối đa 10 ảnh JPG/PNG/WebP/HEIC/HEIF thành PDF (20 MB mỗi ảnh) hoặc chuyển một tài liệu DOCX tối đa 30 MB sang PDF. DOCX có bước xem trước; bố cục có thể khác Word do chuyển qua HTML.
- **JSON:** kiểm tra và định dạng hoặc thu gọn JSON hợp lệ.
- **Tạo mã QR:** biến liên kết hoặc nội dung thành QR PNG. Thư viện QRCode.js được tải từ cdnjs; cần kết nối mạng để tạo mã.
- **Tạo mật khẩu:** chọn độ dài 8–64 ký tự và các nhóm ký tự. Tạo số ngẫu nhiên qua Web Crypto của trình duyệt.
- **Nén ảnh:** nhận JPG, PNG, WebP tối đa 20 MB; chọn WebP/JPG, chất lượng và chiều rộng tối đa rồi tải ảnh đã xử lý.

## Chạy trên máy

Đây là website tĩnh, không có bước build. Mở `index.html` hoặc chạy bằng VS Code Live Server để xem. Nội dung AI được tạo bằng mẫu cục bộ; QR, PDF, DOCX và chuyển đổi ảnh dùng thư viện từ cdnjs nên cần kết nối mạng để tải thư viện. Phông chữ cũng cần internet.

## Cấu trúc

| Tệp | Mục đích |
|---|---|
| `index.html` | Nội dung, giao diện và hai ngôn ngữ |
| `styles.css` | Bố cục responsive, trạng thái tương tác và khả năng truy cập |
| `app.js` | Idea Lab, PDF, văn bản/JSON, QR, mật khẩu, nén ảnh và hai ngôn ngữ |
| `.github/workflows/pages.yml` | Tự động xuất bản lên GitHub Pages |

## Quy tắc đặt tên và commit

Các quy ước dưới đây được tổng hợp từ cấu trúc hiện tại và dùng làm hướng dẫn cho thay đổi mới; chúng không yêu cầu đổi tên các tệp đã tồn tại.

### Quy tắc đặt tên

- Giữ các điểm vào hiện có: `index.html`, `app.js`, `styles.css`, `converter-extra.js`; giữ đúng chữ hoa/thường của `README.md` và `THIRD_PARTY_NOTICES.md`. Không đổi tên nếu chưa cập nhật toàn bộ liên kết và kiểm tra website.
- Với tệp và thư mục mới, ưu tiên chữ thường, tên mô tả, ngăn cách bằng dấu gạch ngang (**kebab-case**), ví dụ `pdf-preview.js`. Không chứa thông tin cá nhân trong tên tệp công khai.
- Với JavaScript, dùng **camelCase** cho biến và hàm, ví dụ `convertFiles`, `renderConvertFiles`; với hằng số có tính chất cố định toàn cục, có thể dùng `UPPER_SNAKE_CASE` khi phù hợp. Các tên đang dùng được giữ nguyên.
- Với `id` HTML và class CSS mới, dùng **kebab-case**, ví dụ `convert-files`, `pdf-file-list`; mỗi `id` là duy nhất và các tham chiếu JavaScript phải khớp.
- Nếu tạo nhánh cho thay đổi, dùng tên ngắn gọn, dễ hiểu như `fix/mobile-picker` hoặc `feat/pdf-preview`; đây là hướng dẫn cho nhánh mới, không đổi `main`.

### Quy tắc commit khi sửa mã

Lịch sử hiện có cả thông điệp mô tả trực tiếp và một số tiền tố kiểu `feat:`; không phải mọi commit cũ đều theo cùng một chuẩn. **Quy tắc áp dụng cho commit mới từ đây:** viết tiêu đề ngắn bằng tiếng Anh, bắt đầu bằng động từ nguyên mẫu và mô tả thay đổi cụ thể, ví dụ:

```text
Add image conversion options
Fix mobile download button
Update contributor documentation
```

- Ưu tiên một thay đổi có liên quan cho mỗi commit; không dùng tiêu đề mơ hồ như `update`, `fix` hoặc `changes`. Có thể thêm phần mô tả bên dưới sau một dòng trống để giải thích lý do, ảnh hưởng và cách kiểm tra.
- Trước khi commit, kiểm tra `git status`, `git diff`, chạy các kiểm tra phù hợp và rà soát để không đưa mật khẩu, token, dữ liệu cá nhân hoặc tệp không cần thiết lên repo công khai.
- Chỉ commit những tệp thuộc phạm vi thay đổi. Nếu dùng mã hoặc tài nguyên từ bên ngoài, kiểm tra quyền sử dụng và điều kiện giấy phép, giữ thông báo bản quyền và cập nhật phần ghi nguồn khi cần.
- Không tự đổi tác giả, xóa ghi công hoặc viết lại lịch sử đã chia sẻ. Nếu có đồng tác giả thật sự, chỉ thêm `Co-authored-by: Tên <email>` khi thông tin đó chính xác và được đồng ý; không tự nhận đồng tác giả.
- Trên GitHub, dùng **Commit changes…**, nhập tiêu đề theo quy tắc và chọn nhánh phù hợp. Trên máy tính, ví dụ:

```bash
git status
git diff
git add duong-dan/tep-da-sua
git diff --cached
git commit -m "Fix mobile download button"
git push origin ten-nhanh
```

Thay đường dẫn và tên nhánh bằng giá trị thực tế; `git diff --cached` hiển thị đúng phần đã chuẩn bị commit. Đối với thay đổi lớn, tạo nhánh và mở pull request để xem lại trước khi gộp; với repo cá nhân, có thể cập nhật `main` theo quy trình hiện tại.

## Công nghệ và quyền riêng tư

HTML, CSS và JavaScript thuần; không có backend, analytics hay lưu nội dung người dùng. Tệp PDF, ảnh và DOCX được đọc và xử lý trên thiết bị. QRCode.js, pdf-lib, Mammoth.js và html2pdf.js được tải từ cdnjs; xem [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Nhu cầu AI trong công việc sáng tạo là một lý do để ưu tiên Idea Lab: [Decision Lab 2025](https://www.decisionlab.co/blog/vietnam-consumer-ai-market-2025-78-of-online-population-have-engaged-with-ai-one-third-turn-it-into-a-daily-habit) ghi nhận người dùng Việt sử dụng AI cho chỉnh sửa ảnh/video, tạo nội dung viết và trực quan hóa ý tưởng. PDF, ảnh, QR và văn bản bổ sung các việc tiện ích phổ biến thường cần xử lý nhanh.

## Liên kết

- [Website Gọn](https://duongdvh.github.io/Gon/)
- [Hồ sơ của Hải Dương](https://duongdvh.github.io/Profile/)
- [GitHub @duongdvh](https://github.com/duongdvh)

</details>

<details>
<summary><strong>🇬🇧 EN · English guide</strong></summary>

## About

Gọn is a free, privacy-minded set of web utilities designed for everyday use and mobile screens. It turns ideas into AI-ready prompts and plans, merges or extracts PDF pages, converts images or DOCX files to PDF, formats text/JSON, makes QR codes, generates random passwords, and compresses images in the browser. No account is needed; content and files are not uploaded to a server.

## Use

1. Open [Gọn](https://duongdvh.github.io/Gon/).
2. Choose **Idea → AI** to create a prompt and plan for a website, short video, social post, image, learning task, business idea, or problem.
3. Choose another tool to format text/JSON, merge or extract PDF pages, convert JPG/PNG/WebP/HEIC/HEIF or DOCX to PDF, make a QR code, generate a password, or compress an image.
4. Enter content or choose files, adjust options, then copy or download the result.

## Tools

- **Text tools:** count characters/words, remove extra spaces or duplicate lines, sort lines, change case, and copy.
- **Idea → AI:** generate a detailed prompt and a multi-step plan for a project. Gọn does not call an AI API; copy the prompt into ChatGPT, Gemini, Claude, or another tool.
- **PDF:** merge up to 10 reorderable files or extract page ranges such as `1-3, 5, 8-10`. Limit: 50 MB per file.
- **Convert:** combine up to 10 JPG/PNG/WebP/HEIC/HEIF images into a PDF (20 MB per image), or convert one DOCX up to 30 MB. DOCX includes a preview; layout may differ from Word because it is rendered through HTML.
- **JSON:** validate and format or minify valid JSON.
- **QR code maker:** turn a link or text into a PNG QR code. QRCode.js is loaded from cdnjs, so an internet connection is required for QR generation.
- **Password generator:** choose 8–64 characters and character groups. Random values come from the browser's Web Crypto API.
- **Image compressor:** accepts JPG, PNG, or WebP files up to 20 MB. Choose WebP/JPG, quality, and maximum width, then download the processed image.

## Run locally

This is a static website with no build step. Open `index.html` or preview it with VS Code Live Server. Idea prompts are assembled locally; QR, PDF, DOCX, and image conversion use libraries from cdnjs, so these features need an internet connection to load their libraries. Fonts also need internet.

## Files

| File | Purpose |
|---|---|
| `index.html` | Content, interface, and language controls |
| `styles.css` | Responsive layout, interaction states, and accessibility styles |
| `app.js` | Idea Lab, PDF, text/JSON, QR, password, image compression, and bilingual behavior |
| `.github/workflows/pages.yml` | Automatic GitHub Pages deployment |

### Naming and commit guidance

Keep established file names and public URLs unchanged. For new names, use descriptive lowercase kebab-case for files, folders, HTML IDs and CSS classes (for example `image-preview`), JavaScript `camelCase` for variables and functions, and `UPPER_SNAKE_CASE` for constants where appropriate. Check existing conventions and references before renaming anything.

For **new commits**, use a concise English imperative subject describing the change, such as `Add image conversion options`, `Fix mobile download button`, or `Update contributor documentation`. Existing history contains both plain subjects and occasional `feat:` prefixes; older commits are not rewritten. Review `git status`, `git diff` and `git diff --cached`, run relevant checks, keep each commit focused, and never commit secrets or private data. Respect third-party licenses and preserve attribution; add a `Co-authored-by` trailer only for a real consenting co-author.

## Technology and privacy

Plain HTML, CSS, and JavaScript; no backend, analytics, or storage of user content. PDFs, images, and DOCX files are read and processed on the device. QRCode.js, pdf-lib, Mammoth.js, and html2pdf.js are loaded from cdnjs; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The Idea Lab direction is informed by [Decision Lab's 2025 report](https://www.decisionlab.co/blog/vietnam-consumer-ai-market-2025-78-of-online-population-have-engaged-with-ai-one-third-turn-it-into-a-daily-habit), which highlights AI use for image/video editing, written content, and idea visualization in Vietnam.

## Links

- [Gọn website](https://duongdvh.github.io/Gon/)
- [Hai Duong's profile](https://duongdvh.github.io/Profile/)
- [GitHub @duongdvh](https://github.com/duongdvh)

</details>

## Chuyển đổi PDF bổ sung / Additional PDF conversions

Chọn **Chuyển đổi PDF**: ảnh JPG/PNG/WebP/HEIC/HEIF, DOCX và TXT sang PDF; PDF sang PNG, JPG hoặc TXT. PDF nhiều trang được xuất thành ZIP; tối đa 100 trang, 50 MB mỗi PDF và 2 MB mỗi TXT. TXT cần UTF-8. PDF sang TXT chỉ trích văn bản có sẵn, không hỗ trợ OCR; vị trí và thứ tự văn bản có thể khác tài liệu gốc. TXT sang PDF có thể khác bố cục gốc. PDF bị mã hóa có thể không xử lý được. Tệp được xử lý trên thiết bị; pdf.js, JSZip và các thư viện khác cần mạng để tải.

Use **PDF converter** for JPG/PNG/WebP/HEIC/HEIF, DOCX or TXT to PDF, and PDF to PNG, JPG or TXT. Multi-page image exports are zipped. Limit: 100 pages, 50 MB per PDF, 2 MB per UTF-8 TXT. Text extraction does not OCR scans and may alter reading order. Encrypted PDFs may fail. Processing is local; libraries require an internet connection.

### Tải ảnh trên điện thoại / Download images on a phone

Sau khi chuyển PDF sang JPG hoặc PNG, bấm **Tải ảnh** dưới từng trang. Nếu trình duyệt hỗ trợ, chọn **Chia sẻ / Lưu** để mở menu lưu ảnh của điện thoại. Bạn cũng có thể chọn **Mở ảnh** rồi nhấn giữ ảnh để lưu. Với PDF nhiều trang, dùng **Tải tất cả ảnh (.ZIP)** để tải trọn bộ; mở tệp ZIP trong ứng dụng Tệp / Files để giải nén. Vị trí lưu phụ thuộc vào trình duyệt và hệ điều hành.

After converting PDF to JPG or PNG, use **Download image** for each page, or **Share / Save** when supported. Alternatively, open the image and touch and hold to save. Multi-page documents also offer **Download all images (.ZIP)**; extract the ZIP in your Files app.

### Ảnh HEIC/HEIF từ iPhone / HEIC/HEIF from iPhone

Trong **Chuyển đổi PDF → Ảnh → PDF**, chọn ảnh từ Thư viện ảnh, chụp ảnh hoặc chọn tệp HEIC/HEIF. Bạn có thể ghép ảnh HEIC với JPG, PNG và WebP; tối đa 10 ảnh, 20 MB mỗi ảnh. Bộ giải mã được tải từ cdnjs khi cần nên lần đầu cần Internet; ảnh được xử lý trên thiết bị. HEIC/HEIF có nhiều biến thể: tệp hỏng hoặc không tương thích có thể không chuyển được. Ảnh động/nhiều khung hình chỉ sử dụng khung đầu; thông tin metadata không được giữ nguyên. Mục **Nén ảnh** hiện vẫn chỉ hỗ trợ JPG, PNG, WebP.

Choose HEIC/HEIF images in **PDF converter → Images → PDF** and optionally combine them with JPG, PNG and WebP. Limits: 10 images, 20 MB each. The decoder loads from cdnjs on demand and processes images locally. Unsupported or corrupt variants may fail; multi-frame images use the first frame and metadata is not preserved. The separate image compressor supports JPG, PNG and WebP only.
