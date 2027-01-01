<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Gọn · Everyday Tools

Tiện ích PDF, ảnh, văn bản, QR và Idea Lab ưu tiên xử lý trên thiết bị.


## Demo

<p align="center"><img src="docs/images/gon-overview.jpg" width="880" alt="Gọn · Everyday Tools"></p>

Ảnh có sẵn trong repo.

[Mở demo / xem bản phát hành](https://duongdvh.github.io/Gon/)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Dành cho người cần xử lý tệp và các việc nhỏ trên trình duyệt, không cần cài ứng dụng.

## Tính năng chính

- Ghép/tách PDF; ảnh JPG/PNG/WebP/HEIC/HEIF, DOCX, TXT → PDF; PDF → PNG/JPG/TXT.
- Nén ảnh, xử lý chữ, JSON, tạo QR và mật khẩu bằng Web Crypto.
- Idea Lab tạo prompt/kế hoạch cục bộ, không tự gọi API AI.

## Công nghệ sử dụng

HTML, CSS, JavaScript, pdf.js, JSZip, QRCode.js.

## Yêu cầu hệ thống và cài đặt

Cần trình duyệt hiện đại. Không cần npm hoặc build. Để thử qua HTTP cục bộ, cài Git và Python 3 rồi chạy:

```bash
git clone https://github.com/duongdvh/Gon.git
cd Gon
python -m http.server 8080
```

Mở http://localhost:8080/. Windows có thể dùng `py -m http.server 8080`.

## Cách dùng

Chọn công cụ, tải tệp hoặc nhập dữ liệu, xử lý rồi tải kết quả. PDF nhiều trang xuất ảnh ZIP hoặc tải từng ảnh; trên điện thoại dùng Chia sẻ/Lưu nếu trình duyệt hỗ trợ.

## Cấu hình và biến môi trường

Giới hạn: PDF 50 MB/tệp, tối đa 100 trang khi chuyển đổi; ghép tối đa 10 PDF/ảnh, ảnh 20 MB, DOCX 30 MB, TXT UTF-8 2 MB. Nén chỉ hỗ trợ JPG/PNG/WebP. HEIC có thể lỗi với biến thể không tương thích; chỉ khung đầu. Sửa `app.js`, `converter-extra.js` và `styles.css` cho bản tùy chỉnh.

## Cấu trúc thư mục

- `index.html`
- `styles.css`
- `app.js`
- `converter-extra.js`
- `THIRD_PARTY_NOTICES.md`
- `.github/workflows/pages.yml`

## Kiểm thử

Mở giao diện trên desktop và điện thoại, thực hiện luồng chính, kiểm tra console và đường dẫn tệp.

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**PDF scan có OCR không?** Không; TXT chỉ trích văn bản sẵn có. Tệp xử lý tại thiết bị; CDN cần mạng để tải thư viện, PDF mã hóa có thể không đọc được.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/Gon/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/Gon/blob/25914a7a576aa089cb07cb4cea59d6e58f14f1cf/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
