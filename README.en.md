<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Gọn · Everyday Tools

Privacy-first PDF, image, text, QR and local Idea Lab utilities.


## Demo

<p align="center"><img src="docs/images/gon-overview.jpg" width="880" alt="Gọn · Everyday Tools"></p>

Existing repository image.

[Open demo / view releases](https://duongdvh.github.io/Gon/)

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

For people who need everyday file and text tools in a browser without installing an app.

## Features

- Merge/extract PDF; JPG/PNG/WebP/HEIC/HEIF, DOCX, TXT → PDF; PDF → PNG/JPG/TXT.
- Image compression, text, JSON, QR and Web Crypto password generator.
- Idea Lab prepares prompts/plans locally, without AI API calls.

## Technology

HTML, CSS, JavaScript, pdf.js, JSZip, QRCode.js.

## System requirements and installation

Requires a modern browser; no npm or build. For a local HTTP preview, install Git and Python 3, then run:

```bash
git clone https://github.com/duongdvh/Gon.git
cd Gon
python -m http.server 8080
```

Open http://localhost:8080/. On Windows, use `py -m http.server 8080` if needed.

## Usage

Select a tool, input a file or text, process and download the result. Multi-page PDF images can be downloaded individually or as ZIP; use Share/Save on phones if supported.

## Configuration

Limits: PDF 50 MB/file, up to 100 conversion pages; merge up to 10 PDFs/images, images 20 MB, DOCX 30 MB, UTF-8 TXT 2 MB. Compression supports JPG/PNG/WebP only. Unsupported HEIC variants may fail; first frame only. Customize `app.js`, `converter-extra.js`, and `styles.css`.

## Directory structure

- `index.html`
- `styles.css`
- `app.js`
- `converter-extra.js`
- `THIRD_PARTY_NOTICES.md`
- `.github/workflows/pages.yml`

## Testing

Open the UI on desktop and mobile, exercise the primary flow, inspect console and asset paths.

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Does scanned PDF support OCR?** No; TXT extracts existing text. Files are processed locally; CDN libraries need Internet and encrypted PDFs may fail.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/Gon/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/Gon/blob/25914a7a576aa089cb07cb4cea59d6e58f14f1cf/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
