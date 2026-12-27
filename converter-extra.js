(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const mode = $('extra-mode'), input = $('extra-file'), output = $('extra-output');
  let file = null, objectUrl = null, imageUrls = [], generation = 0;
  const english = () => document.documentElement.lang === 'en';
  const text = (vi, en) => english() ? en : vi;
  function reset() {
    generation++;
    file = null;
    input.value = '';
    $('extra-name').textContent = '';
    $('extra-status').textContent = '';
    output.hidden = true;
    $('extra-images').hidden = true;
    $('extra-images').replaceChildren();
    $('extra-mobile-help').hidden = true;
    imageUrls.forEach(url => URL.revokeObjectURL(url));
    imageUrls = [];
    if (objectUrl) URL.revokeObjectURL(objectUrl);
    objectUrl = null;
  }
  function configure() {
    reset();
    const pdf = mode.value.startsWith('pdf-');
    $('extra-controls').hidden = !mode.value;
    input.accept = pdf ? 'application/pdf,.pdf' : 'text/plain,.txt';
    $('extra-limit').textContent = pdf ? 'PDF · 50 MB' : 'TXT UTF-8 · 2 MB';
  }
  mode.addEventListener('change', configure);
  input.addEventListener('change', () => {
    const candidate = input.files[0];
    reset();
    if (!candidate) return;
    const pdf = mode.value.startsWith('pdf-');
    if (!(pdf ? /\.pdf$/i : /\.txt$/i).test(candidate.name) || candidate.size > (pdf ? 50 : 2) * 1024 * 1024) {
      $('extra-status').textContent = text('Tệp không đúng định dạng hoặc quá lớn.', 'Invalid file type or file too large.');
      return;
    }
    file = candidate;
    $('extra-name').textContent = file.name;
  });
  $('extra-run').addEventListener('click', async () => {
    if (!file) { $('extra-status').textContent = text('Hãy chọn tệp trước.', 'Choose a file first.'); return; }
    const token = generation, current = file, kind = mode.value, button = $('extra-run');
    button.disabled = true; output.hidden = true;
    $('extra-images').hidden = true; $('extra-images').replaceChildren(); $('extra-mobile-help').hidden = true;
    imageUrls.forEach(url => URL.revokeObjectURL(url)); imageUrls = [];
    $('extra-status').textContent = text('Đang chuyển đổi…', 'Converting…');
    try {
      let result, extension;
      const images = [];
      const base = current.name.replace(/\.[^.]+$/, '') || 'gon';
      if (kind === 'txt-pdf') {
        if (typeof html2pdf === 'undefined') throw Error('library');
        const source = document.createElement('div');
        source.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;font:14px/1.5 sans-serif;color:#111;background:white';
        source.textContent = await current.text();
        result = await html2pdf().set({margin:12,html2canvas:{scale:1.5},jsPDF:{unit:'mm',format:'a4'}}).from(source).outputPdf('blob');
        extension = 'pdf';
      } else {
        if (typeof pdfjsLib === 'undefined') throw Error('library');
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        const pdf = await pdfjsLib.getDocument({data:new Uint8Array(await current.arrayBuffer())}).promise;
        try {
          if (pdf.numPages > 100) throw Error('pages');
          if (kind === 'pdf-txt') {
            const pages = [];
            for (let i=1; i<=pdf.numPages; i++) {
              const page = await pdf.getPage(i), content = await page.getTextContent();
              pages.push(content.items.map(item => item.str + (item.hasEOL ? '\n' : ' ')).join(''));
              page.cleanup();
            }
            result = new Blob([pages.join('\n\n')], {type:'text/plain;charset=utf-8'}); extension = 'txt';
          } else {
            if (pdf.numPages > 1 && typeof JSZip === 'undefined') throw Error('library');
            const zip = pdf.numPages > 1 ? new JSZip() : null;
            extension = kind === 'pdf-jpg' ? 'jpg' : 'png';
            for (let i=1; i<=pdf.numPages; i++) {
              if (token !== generation) return;
              $('extra-status').textContent = text(`Đang chuyển trang ${i}/${pdf.numPages}…`, `Converting page ${i}/${pdf.numPages}…`);
              const page = await pdf.getPage(i), viewport = page.getViewport({scale:1.5});
              if (viewport.width * viewport.height > 16000000) throw Error('large');
              const canvas = document.createElement('canvas');
              canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
              await page.render({canvasContext:canvas.getContext('2d', {alpha:false}), viewport, background:'white'}).promise;
              const image = await new Promise(resolve => canvas.toBlob(resolve, kind === 'pdf-jpg' ? 'image/jpeg' : 'image/png', .9));
              canvas.width = 0; canvas.height = 0; page.cleanup();
              if (!image) throw Error('image');
              images.push({blob:image, name:`${base}-${String(i).padStart(3,'0')}.${extension}`, page:i});
              if (zip) zip.file(`${base}-${String(i).padStart(3,'0')}.${extension}`, image); else result = image;
            }
            if (zip) { result = await zip.generateAsync({type:'blob'}); extension = 'zip'; }
          }
        } finally { await pdf.destroy(); }
      }
      if (token !== generation) return;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      objectUrl = URL.createObjectURL(result); output.href = objectUrl; output.download = `${base}.${extension}`; output.hidden = false;
      output.textContent = extension === 'zip' ? text('Tải tất cả ảnh (.ZIP)', 'Download all images (.ZIP)') : images.length ? text('Tải ảnh', 'Download image') : text('Tải kết quả', 'Download result');
      if (images.length) {
        const list = $('extra-images');
        for (const image of images) {
          const imageUrl = URL.createObjectURL(image.blob); imageUrls.push(imageUrl);
          const row = document.createElement('div'); row.className = 'extra-image-row';
          const preview = document.createElement('img'); preview.src = imageUrl; preview.loading = 'lazy'; preview.alt = text(`Trang ${image.page}`, `Page ${image.page}`);
          const actions = document.createElement('div'); actions.className = 'extra-image-actions';
          const title = document.createElement('strong'); title.textContent = text(`Trang ${image.page}`, `Page ${image.page}`);
          const save = document.createElement('a'); save.className = 'secondary-button'; save.href = imageUrl; save.download = image.name; save.textContent = text('Tải ảnh', 'Download image');
          const view = document.createElement('a'); view.className = 'secondary-button'; view.href = imageUrl; view.target = '_blank'; view.rel = 'noopener'; view.textContent = text('Mở ảnh', 'Open image');
          actions.append(title, save, view);
          if (typeof navigator.share === 'function' && typeof navigator.canShare === 'function' && typeof File === 'function') {
            const shareFile = new File([image.blob], image.name, {type:image.blob.type});
            if (navigator.canShare({files:[shareFile]})) {
              const share = document.createElement('button'); share.type = 'button'; share.className = 'secondary-button'; share.textContent = text('Chia sẻ / Lưu', 'Share / Save');
              share.addEventListener('click', async () => { try { await navigator.share({files:[shareFile]}); } catch (error) { if (error.name !== 'AbortError') $('extra-status').textContent = text('Không mở được menu chia sẻ. Hãy dùng nút Tải ảnh hoặc Mở ảnh.', 'Could not open sharing. Use Download image or Open image.'); } });
              actions.append(share);
            }
          }
          row.append(preview, actions); list.append(row);
        }
        list.hidden = false; $('extra-mobile-help').textContent = text('Trên điện thoại: bấm Tải ảnh hoặc Chia sẻ / Lưu. Nếu trình duyệt chỉ mở ảnh, nhấn giữ ảnh để lưu.', 'On a phone, tap Download image or Share / Save. If the browser opens the image instead, touch and hold it to save.'); $('extra-mobile-help').hidden = false;
      }
      $('extra-status').textContent = kind === 'pdf-txt' && !result.size ? text('Không có văn bản; PDF ảnh cần OCR.', 'No text found; scanned PDFs require OCR.') : text('Chuyển đổi hoàn tất.', 'Conversion complete.');
    } catch (error) {
      if (token === generation) $('extra-status').textContent = error.message === 'library' ? text('Không tải được thư viện. Kiểm tra mạng và tải lại.', 'Library unavailable. Check your connection and reload.') : text('Không chuyển được tệp. PDF có thể bị khóa, quá lớn hoặc hỏng.', 'Conversion failed. The PDF may be protected, too large, or damaged.');
    } finally { button.disabled = false; }
  });
})();
