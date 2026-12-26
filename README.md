# Gọn · Everyday tools, made simple

**Website:** [gon](https://duongdvh.github.io/Gon/) · **Author:** [Hai Duong · HACKATO](https://duongdvh.github.io/Profile/)

<details open>
<summary><strong>🇻🇳 VN · Hướng dẫn tiếng Việt</strong></summary>

## Giới thiệu

Gọn là bộ tiện ích web miễn phí, ưu tiên điện thoại và quyền riêng tư. Người dùng có thể xử lý văn bản, tạo mã QR, tạo mật khẩu ngẫu nhiên và nén ảnh ngay trong trình duyệt. Không cần tài khoản; văn bản và ảnh không được tải lên máy chủ.

## Sử dụng

1. Mở [Gọn](https://duongdvh.github.io/Gon/).
2. Chọn công cụ ở thanh bên: **Xử lý văn bản**, **Tạo mã QR**, **Tạo mật khẩu** hoặc **Nén ảnh**.
3. Nhập nội dung hoặc chọn tệp, chỉnh tùy chọn và sao chép/tải kết quả.

## Công cụ

- **Xử lý văn bản:** đếm ký tự/từ, xóa khoảng trắng thừa, bỏ dòng trùng, sắp xếp dòng, đổi chữ hoa/thường và sao chép.
- **Tạo mã QR:** biến liên kết hoặc nội dung thành QR PNG. Thư viện QRCode.js được tải từ cdnjs; cần kết nối mạng để tạo mã.
- **Tạo mật khẩu:** chọn độ dài 8–64 ký tự và các nhóm ký tự. Tạo số ngẫu nhiên qua Web Crypto của trình duyệt.
- **Nén ảnh:** nhận JPG, PNG, WebP tối đa 20 MB; chọn WebP/JPG, chất lượng và chiều rộng tối đa rồi tải ảnh đã xử lý.

## Chạy trên máy

Đây là website tĩnh, không có bước build. Mở `index.html` hoặc chạy bằng VS Code Live Server để xem. Mọi tính năng chính chạy phía trình duyệt; QRCode.js và phông chữ cần internet.

## Cấu trúc

| Tệp | Mục đích |
|---|---|
| `index.html` | Nội dung, giao diện và hai ngôn ngữ |
| `styles.css` | Bố cục responsive, trạng thái tương tác và khả năng truy cập |
| `app.js` | Công cụ văn bản, QR, mật khẩu, nén ảnh và chuyển ngôn ngữ |
| `.github/workflows/pages.yml` | Tự động xuất bản lên GitHub Pages |

## Công nghệ và quyền riêng tư

HTML, CSS và JavaScript thuần; không có backend, analytics hay lưu nội dung người dùng. Tệp ảnh được đọc và chuyển đổi bằng Canvas trên thiết bị. QRCode.js 1.0.0 là thư viện MIT được tải từ cdnjs; xem [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Liên kết

- [Website Gọn](https://duongdvh.github.io/Gon/)
- [Hồ sơ của Hải Dương](https://duongdvh.github.io/Profile/)
- [GitHub @duongdvh](https://github.com/duongdvh)

</details>

<details>
<summary><strong>🇬🇧 EN · English guide</strong></summary>

## About

Gọn is a free, privacy-minded set of small web utilities designed for everyday use and mobile screens. It can tidy text, make QR codes, generate random passwords, and compress images in the browser. No account is needed; text and images are not uploaded to a server.

## Use

1. Open [Gọn](https://duongdvh.github.io/Gon/).
2. Choose **Text tools**, **QR code maker**, **Password generator**, or **Image compressor** from the tool list.
3. Enter content or choose a file, adjust options, then copy or download the result.

## Tools

- **Text tools:** count characters/words, remove extra spaces or duplicate lines, sort lines, change case, and copy.
- **QR code maker:** turn a link or text into a PNG QR code. QRCode.js is loaded from cdnjs, so an internet connection is required for QR generation.
- **Password generator:** choose 8–64 characters and character groups. Random values come from the browser's Web Crypto API.
- **Image compressor:** accepts JPG, PNG, or WebP files up to 20 MB. Choose WebP/JPG, quality, and maximum width, then download the processed image.

## Run locally

This is a static website with no build step. Open `index.html` or preview it with VS Code Live Server. Main processing runs in the browser; QRCode.js and fonts require an internet connection.

## Files

| File | Purpose |
|---|---|
| `index.html` | Content, interface, and language controls |
| `styles.css` | Responsive layout, interaction states, and accessibility styles |
| `app.js` | Text, QR, password, image compression, and language behavior |
| `.github/workflows/pages.yml` | Automatic GitHub Pages deployment |

## Technology and privacy

Plain HTML, CSS, and JavaScript; no backend, analytics, or storage of user content. Images are read and converted with Canvas on the device. QRCode.js 1.0.0 is an MIT-licensed library loaded from cdnjs; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Links

- [Gọn website](https://duongdvh.github.io/Gon/)
- [Hai Duong's profile](https://duongdvh.github.io/Profile/)
- [GitHub @duongdvh](https://github.com/duongdvh)

</details>
