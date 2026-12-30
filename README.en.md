<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# Gọn · Everyday Tools
<p align="center"><strong>Privacy-first browser tools for PDF, images, text, QR, and Idea Lab.</strong></p>
<p align="center">[Open app](https://duongdvh.github.io/Gon/) · [GitHub](https://github.com/duongdvh/Gon)</p>
<p align="center"><img src="docs/images/gon-overview.jpg" width="880" alt="Gọn · Everyday Tools"></p>
<p align="center"><sub>Real screenshot included in the project.</sub></p>

| Features | Description |
|---|---|
| 01 | PDF and images |
| 02 | QR, JSON and passwords |
| 03 | Local Idea Lab |

---


Privacy-first browser tools for PDF, images, text, QR, and Idea Lab.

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