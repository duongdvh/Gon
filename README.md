# Gọn · Everyday tools, made simple

**Website:** [gon](https://duongdvh.github.io/Gon/) · **Author:** [Hai Duong · HACKATO](https://duongdvh.github.io/Profile/)

<details open>
<summary><strong>🇻🇳 VN · Hướng dẫn tiếng Việt</strong></summary>

## Giới thiệu

Gọn là bộ tiện ích web miễn phí, ưu tiên điện thoại và quyền riêng tư. Người dùng có thể biến ý tưởng thành prompt và kế hoạch để làm tiếp với AI, gộp/trích trang PDF, xử lý văn bản, tạo mã QR, tạo mật khẩu ngẫu nhiên và nén ảnh ngay trong trình duyệt. Không cần tài khoản; nội dung và tệp không được tải lên máy chủ.

## Sử dụng

1. Mở [Gọn](https://duongdvh.github.io/Gon/).
2. Chọn **Ý tưởng → AI** để tạo prompt và kế hoạch theo mục tiêu: website, video ngắn, bài đăng mạng xã hội, hình ảnh, học tập, kinh doanh hoặc giải quyết vấn đề.
3. Chọn một tiện ích khác để xử lý văn bản/JSON, gộp hoặc trích trang PDF, tạo mã QR, tạo mật khẩu hoặc nén ảnh.
4. Nhập nội dung hoặc chọn tệp, chỉnh tùy chọn rồi sao chép/tải kết quả.

## Công cụ

- **Xử lý văn bản:** đếm ký tự/từ, xóa khoảng trắng thừa, bỏ dòng trùng, sắp xếp dòng, đổi chữ hoa/thường và sao chép.
- **Ý tưởng → AI:** tạo prompt có ngữ cảnh, đối tượng, phong cách và tiêu chí đầu ra; kèm kế hoạch nhiều bước phù hợp với loại dự án. Gọn không gọi API AI; người dùng sao chép prompt sang ChatGPT, Gemini, Claude hoặc công cụ khác.
- **PDF:** gộp tối đa 10 tệp theo thứ tự có thể sắp xếp hoặc trích trang theo dải như `1-3, 5, 8-10`. Hạn mức là 50 MB mỗi tệp.
- **JSON:** kiểm tra và định dạng hoặc thu gọn JSON hợp lệ.
- **Tạo mã QR:** biến liên kết hoặc nội dung thành QR PNG. Thư viện QRCode.js được tải từ cdnjs; cần kết nối mạng để tạo mã.
- **Tạo mật khẩu:** chọn độ dài 8–64 ký tự và các nhóm ký tự. Tạo số ngẫu nhiên qua Web Crypto của trình duyệt.
- **Nén ảnh:** nhận JPG, PNG, WebP tối đa 20 MB; chọn WebP/JPG, chất lượng và chiều rộng tối đa rồi tải ảnh đã xử lý.

## Chạy trên máy

Đây là website tĩnh, không có bước build. Mở `index.html` hoặc chạy bằng VS Code Live Server để xem. Nội dung AI được tạo bằng mẫu cục bộ; việc tạo QR và xử lý PDF dùng QRCode.js/pdf-lib từ cdnjs, nên các tiện ích này cần kết nối mạng để tải thư viện. Phông chữ cũng cần internet.

## Cấu trúc

| Tệp | Mục đích |
|---|---|
| `index.html` | Nội dung, giao diện và hai ngôn ngữ |
| `styles.css` | Bố cục responsive, trạng thái tương tác và khả năng truy cập |
| `app.js` | Idea Lab, PDF, văn bản/JSON, QR, mật khẩu, nén ảnh và hai ngôn ngữ |
| `.github/workflows/pages.yml` | Tự động xuất bản lên GitHub Pages |

## Công nghệ và quyền riêng tư

HTML, CSS và JavaScript thuần; không có backend, analytics hay lưu nội dung người dùng. Tệp PDF/ảnh được đọc và xử lý trên thiết bị. QRCode.js 1.0.0 và pdf-lib 1.17.1 là thư viện MIT được tải từ cdnjs; xem [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Nhu cầu AI trong công việc sáng tạo là một lý do để ưu tiên Idea Lab: [Decision Lab 2025](https://www.decisionlab.co/blog/vietnam-consumer-ai-market-2025-78-of-online-population-have-engaged-with-ai-one-third-turn-it-into-a-daily-habit) ghi nhận người dùng Việt sử dụng AI cho chỉnh sửa ảnh/video, tạo nội dung viết và trực quan hóa ý tưởng. PDF, ảnh, QR và văn bản bổ sung các việc tiện ích phổ biến thường cần xử lý nhanh.

## Liên kết

- [Website Gọn](https://duongdvh.github.io/Gon/)
- [Hồ sơ của Hải Dương](https://duongdvh.github.io/Profile/)
- [GitHub @duongdvh](https://github.com/duongdvh)

</details>

<details>
<summary><strong>🇬🇧 EN · English guide</strong></summary>

## About

Gọn is a free, privacy-minded set of web utilities designed for everyday use and mobile screens. It turns ideas into AI-ready prompts and plans, merges or extracts PDF pages, formats text/JSON, makes QR codes, generates random passwords, and compresses images in the browser. No account is needed; content and files are not uploaded to a server.

## Use

1. Open [Gọn](https://duongdvh.github.io/Gon/).
2. Choose **Idea → AI** to create a prompt and plan for a website, short video, social post, image, learning task, business idea, or problem.
3. Choose another tool to format text/JSON, merge or extract PDF pages, make a QR code, generate a password, or compress an image.
4. Enter content or choose files, adjust options, then copy or download the result.

## Tools

- **Text tools:** count characters/words, remove extra spaces or duplicate lines, sort lines, change case, and copy.
- **Idea → AI:** generate a detailed prompt and a multi-step plan for a project. Gọn does not call an AI API; copy the prompt into ChatGPT, Gemini, Claude, or another tool.
- **PDF:** merge up to 10 reorderable files or extract page ranges such as `1-3, 5, 8-10`. Limit: 50 MB per file.
- **JSON:** validate and format or minify valid JSON.
- **QR code maker:** turn a link or text into a PNG QR code. QRCode.js is loaded from cdnjs, so an internet connection is required for QR generation.
- **Password generator:** choose 8–64 characters and character groups. Random values come from the browser's Web Crypto API.
- **Image compressor:** accepts JPG, PNG, or WebP files up to 20 MB. Choose WebP/JPG, quality, and maximum width, then download the processed image.

## Run locally

This is a static website with no build step. Open `index.html` or preview it with VS Code Live Server. Idea prompts are assembled locally; QR and PDF tools use QRCode.js/pdf-lib from cdnjs, so those features need an internet connection to load their libraries. Fonts also need internet.

## Files

| File | Purpose |
|---|---|
| `index.html` | Content, interface, and language controls |
| `styles.css` | Responsive layout, interaction states, and accessibility styles |
| `app.js` | Idea Lab, PDF, text/JSON, QR, password, image compression, and bilingual behavior |
| `.github/workflows/pages.yml` | Automatic GitHub Pages deployment |

## Technology and privacy

Plain HTML, CSS, and JavaScript; no backend, analytics, or storage of user content. PDFs and images are read and processed on the device. QRCode.js 1.0.0 and pdf-lib 1.17.1 are MIT-licensed libraries loaded from cdnjs; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). The Idea Lab direction is informed by [Decision Lab's 2025 report](https://www.decisionlab.co/blog/vietnam-consumer-ai-market-2025-78-of-online-population-have-engaged-with-ai-one-third-turn-it-into-a-daily-habit), which highlights AI use for image/video editing, written content, and idea visualization in Vietnam.

## Links

- [Gọn website](https://duongdvh.github.io/Gon/)
- [Hai Duong's profile](https://duongdvh.github.io/Profile/)
- [GitHub @duongdvh](https://github.com/duongdvh)

</details>
