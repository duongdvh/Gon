(() => {
  'use strict';

  const words = {
    vi: {
      skip:'Bỏ qua điều hướng',navTools:'Công cụ',navAbout:'Về Gọn',eyebrow:'BỘ TIỆN ÍCH NHỎ, DÙNG MỖI NGÀY',heroTitle:'Việc nhỏ,',heroAccent:'làm nhanh.',heroDescription:'Tạo QR, xử lý chữ, tạo mật khẩu hay nén ảnh. Mở công cụ cần dùng và làm xong trong vài giây.',heroCta:'Chọn công cụ',workspaceEyebrow:'SẴN SÀNG KHI BẠN CẦN',toolsTitle:'Chọn một việc để bắt đầu',privacy:'Tệp và nội dung được xử lý ngay trên thiết bị của bạn.',textTool:'Xử lý văn bản',textToolSub:'Đếm, làm sạch, sắp xếp',qrTool:'Tạo mã QR',qrToolSub:'Chia sẻ liên kết, nội dung',passwordTool:'Tạo mật khẩu',passwordToolSub:'Ngẫu nhiên, an toàn',imageTool:'Nén ảnh',imageToolSub:'Giảm dung lượng ngay tại máy',noAccount:'Không tài khoản · Không tải tệp lên',textKicker:'VĂN BẢN',textTitle:'Làm gọn câu chữ',textLabel:'Nội dung của bạn',textPlaceholder:'Dán hoặc nhập văn bản tại đây...',clear:'Xóa nội dung',textActions:'Thao tác nhanh',trim:'Xóa khoảng trắng thừa',dedupe:'Bỏ dòng trùng',sortLines:'Sắp xếp dòng A → Z',uppercase:'CHỮ HOA',lowercase:'chữ thường',copyText:'Sao chép văn bản',chars:'ký tự',word:'từ',words:'từ',qrKicker:'CHIA SẺ NHANH',qrTitle:'Tạo mã QR',qrLabel:'Liên kết hoặc nội dung',qrPlaceholder:'https://... hoặc nhập nội dung bạn muốn chia sẻ',qrSize:'Kích thước ảnh',generateQR:'Tạo mã QR',downloadQR:'Tải ảnh PNG',qrPrivacy:'Mã QR được tạo trên trình duyệt. Nội dung không được gửi lên máy chủ.',passwordKicker:'BẢO MẬT CÁ NHÂN',passwordTitle:'Tạo mật khẩu mạnh',passwordLabel:'Mật khẩu mới',passwordPlaceholder:'Nhấn tạo để bắt đầu',notGenerated:'Chưa tạo',passwordLength:'Độ dài',includeChars:'Bao gồm ký tự',uppercaseChars:'Chữ hoa (A–Z)',lowercaseChars:'Chữ thường (a–z)',numbers:'Chữ số (0–9)',symbols:'Ký tự đặc biệt',generatePassword:'Tạo mật khẩu',passwordPrivacy:'Mật khẩu được tạo bằng bộ sinh số ngẫu nhiên bảo mật của trình duyệt.',imageKicker:'TỐI ƯU HÌNH ẢNH',imageTitle:'Nén ảnh ngay trên máy',dropTitle:'Thả ảnh vào đây hoặc chọn tệp',dropSub:'JPG, PNG hoặc WebP · Tối đa 20 MB',removeImage:'Bỏ ảnh',outputFormat:'Định dạng xuất',maxWidth:'Chiều rộng tối đa (px)',quality:'Chất lượng',compressImage:'Nén ảnh',downloadImage:'Tải ảnh đã nén',imagePrivacy:'Ảnh được xử lý trong trình duyệt và không được tải lên máy chủ.',aboutKicker:'LÀM RA ĐỂ DÙNG THẬT',aboutTitle:'Ít bước hơn. Gọn việc hơn.',aboutDescription:'Gọn tập hợp những tiện ích nhỏ thường ngày vào một nơi. Miễn phí, không cần tài khoản, ưu tiên quyền riêng tư.',meetMaker:'Tìm hiểu về người làm',footerCredit:'Một dự án nhỏ của Hải Dương',profileLink:'Profile',switchLang:'Switch to English',copied:'Đã sao chép.',nothingToCopy:'Chưa có nội dung để sao chép.',textCleaned:'Đã làm sạch văn bản.',textDeduped:'Đã bỏ các dòng trùng.',textSorted:'Đã sắp xếp các dòng.',chooseQR:'Nhập liên kết hoặc nội dung trước.',qrReady:'Mã QR đã sẵn sàng.',qrFailed:'Không thể tạo mã QR. Thử nội dung ngắn hơn.',qrUnavailable:'Thư viện QR chưa tải được. Kiểm tra kết nối mạng rồi tải lại trang.',chooseType:'Chọn ít nhất một loại ký tự.',generated:'Mật khẩu đã được tạo.',veryStrong:'Rất mạnh',strong:'Mạnh',medium:'Khá mạnh',weak:'Cần tăng độ dài hoặc nhóm ký tự.',chooseImage:'Chọn một tệp ảnh JPG, PNG hoặc WebP nhỏ hơn 20 MB.',imageReady:'Ảnh đã được nén.',imageFailed:'Không xử lý được ảnh này. Thử định dạng ảnh khác.',dropFile:'Hãy chọn tệp ảnh hợp lệ, tối đa 20 MB.',fileTooLarge:'Ảnh vượt quá giới hạn 20 MB.',imageNoSupport:'Trình duyệt không hỗ trợ xử lý ảnh này.',saved:'Đã tải ảnh xuống.',reduced:'nhỏ hơn',larger:'lớn hơn',sameSize:'gần bằng kích thước gốc',imageQualityHint:'Nén ảnh chỉ áp dụng với JPG và WebP; WebP thường cho tệp nhỏ hơn.',strengthCopy:'Độ an toàn ước tính',languageName:'Tiếng Việt'
    },
    en: {
      skip:'Skip navigation',navTools:'Tools',navAbout:'About',eyebrow:'SMALL TOOLS FOR EVERYDAY TASKS',heroTitle:'Small tasks,',heroAccent:'done quickly.',heroDescription:'Make a QR code, tidy text, generate a password, or compress an image. Open a tool and finish in seconds.',heroCta:'Explore tools',workspaceEyebrow:'READY WHEN YOU NEED IT',toolsTitle:'Choose a task to get started',privacy:'Your files and content are processed on your device.',textTool:'Text tools',textToolSub:'Count, clean, and sort',qrTool:'QR code maker',qrToolSub:'Share a link or message',passwordTool:'Password generator',passwordToolSub:'Random and secure',imageTool:'Image compressor',imageToolSub:'Reduce file size locally',noAccount:'No account · No uploads',textKicker:'TEXT',textTitle:'Tidy up your text',textLabel:'Your text',textPlaceholder:'Paste or type your text here...',clear:'Clear text',textActions:'Quick actions',trim:'Remove extra spaces',dedupe:'Remove duplicate lines',sortLines:'Sort lines A → Z',uppercase:'UPPERCASE',lowercase:'lowercase',copyText:'Copy text',chars:'characters',word:'word',words:'words',qrKicker:'SHARE IN A SNAP',qrTitle:'Make a QR code',qrLabel:'Link or content',qrPlaceholder:'https://... or enter what you want to share',qrSize:'Image size',generateQR:'Generate QR code',downloadQR:'Download PNG',qrPrivacy:'QR codes are generated in your browser. Your content is not sent to a server.',passwordKicker:'PERSONAL SECURITY',passwordTitle:'Create a strong password',passwordLabel:'New password',passwordPlaceholder:'Press generate to start',notGenerated:'Not generated',passwordLength:'Length',includeChars:'Include characters',uppercaseChars:'Uppercase (A–Z)',lowercaseChars:'Lowercase (a–z)',numbers:'Numbers (0–9)',symbols:'Symbols',generatePassword:'Generate password',passwordPrivacy:'Passwords use your browser’s cryptographically secure random generator.',imageKicker:'IMAGE OPTIMIZATION',imageTitle:'Compress an image locally',dropTitle:'Drop an image here or choose a file',dropSub:'JPG, PNG, or WebP · Up to 20 MB',removeImage:'Remove image',outputFormat:'Output format',maxWidth:'Maximum width (px)',quality:'Quality',compressImage:'Compress image',downloadImage:'Download compressed image',imagePrivacy:'Images are processed in your browser and are not uploaded.',aboutKicker:'MADE TO BE USEFUL',aboutTitle:'Fewer steps. Lighter work.',aboutDescription:'Gọn brings everyday mini utilities together in one place. Free to use, no account needed, and privacy-minded.',meetMaker:'Meet the maker',footerCredit:'A small project by Hai Duong',profileLink:'Profile',switchLang:'Chuyển sang tiếng Việt',copied:'Copied.',nothingToCopy:'There is nothing to copy yet.',textCleaned:'Text cleaned.',textDeduped:'Duplicate lines removed.',textSorted:'Lines sorted.',chooseQR:'Enter a link or some content first.',qrReady:'QR code is ready.',qrFailed:'Could not make this QR code. Try shorter content.',qrUnavailable:'The QR library did not load. Check your connection and reload.',chooseType:'Select at least one character type.',generated:'Password generated.',veryStrong:'Very strong',strong:'Strong',medium:'Good',weak:'Increase the length or add more character types.',chooseImage:'Choose a JPG, PNG, or WebP image under 20 MB.',imageReady:'Image compressed.',imageFailed:'Could not process this image. Try another format.',dropFile:'Choose a valid image file under 20 MB.',fileTooLarge:'This image is over the 20 MB limit.',imageNoSupport:'Your browser cannot process this image.',saved:'Image downloaded.',reduced:'smaller',larger:'larger',sameSize:'about the same size',imageQualityHint:'Compression applies to JPG and WebP; WebP usually creates a smaller file.',strengthCopy:'Estimated strength',languageName:'English'
    }
  };
  let language = localStorage.getItem('gon-language') === 'en' ? 'en' : 'vi';
  const t = key => words[language][key] || key;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];

  function setLanguage(next) {
    language = next;
    localStorage.setItem('gon-language', language);
    document.documentElement.lang = language;
    $$('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
    $$('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
    $('#language-button').innerHTML = `${language === 'vi' ? 'EN' : 'VI'} <span aria-hidden="true">↗</span>`;
    $('#language-button').setAttribute('aria-label', t('switchLang'));
    $('#password-copy').setAttribute('aria-label', language === 'vi' ? 'Sao chép mật khẩu' : 'Copy password');
    $('#text-count').textContent = countText($('#text-input').value);
    $('#quality-value').textContent = `${$('#image-quality').value}%`;
    updateStrengthLabel();
  }

  function setStatus(selector, message) { $(selector).textContent = message; }
  function countText(value) {
    const count = Array.from(value).length;
    const list = value.trim() ? value.trim().split(/\s+/u).length : 0;
    const wordLabel = list === 1 ? t('word') : t('words');
    return `${count.toLocaleString(language)} ${t('chars')} · ${list.toLocaleString(language)} ${wordLabel}`;
  }

  $('#language-button').addEventListener('click', () => setLanguage(language === 'vi' ? 'en' : 'vi'));
  $$('.tool-tab').forEach((tab, index, tabs) => {
    const activate = () => {
      tabs.forEach(item => {
        const active = item === tab;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
        const panel = $(`#panel-${item.dataset.panel}`);
        panel.hidden = !active;
        panel.classList.toggle('is-active', active);
      });
    };
    tab.addEventListener('click', activate);
    tab.addEventListener('keydown', event => {
      if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const targetIndex = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : tabs.length - 1)) % tabs.length;
      tabs[targetIndex].focus();
      tabs[targetIndex].click();
    });
  });

  $('#text-input').addEventListener('input', event => { $('#text-count').textContent = countText(event.target.value); });
  $('#text-clear').addEventListener('click', () => { $('#text-input').value = ''; $('#text-count').textContent = countText(''); $('#text-input').focus(); setStatus('#text-status', ''); });
  $$('[data-text-action]').forEach(button => button.addEventListener('click', () => {
    const input = $('#text-input');
    const value = input.value;
    const lines = value.split(/\r?\n/u);
    switch (button.dataset.textAction) {
      case 'trim': input.value = value.split(/\r?\n/u).map(line => line.trim().replace(/\s+/gu, ' ')).join('\n').trim(); setStatus('#text-status', t('textCleaned')); break;
      case 'dedupe': input.value = [...new Set(lines.map(line => line.trim()).filter(Boolean))].join('\n'); setStatus('#text-status', t('textDeduped')); break;
      case 'sort': input.value = lines.filter(line => line.trim()).sort((a,b) => a.localeCompare(b, language, {sensitivity:'base'})).join('\n'); setStatus('#text-status', t('textSorted')); break;
      case 'upper': input.value = value.toLocaleUpperCase(language); setStatus('#text-status', t('textCleaned')); break;
      case 'lower': input.value = value.toLocaleLowerCase(language); setStatus('#text-status', t('textCleaned')); break;
    }
    $('#text-count').textContent = countText(input.value);
  }));

  async function copyText(value, statusSelector) {
    if (!value) { setStatus(statusSelector, t('nothingToCopy')); return; }
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
      else {
        const temporary = document.createElement('textarea');
        temporary.value = value; temporary.setAttribute('readonly', ''); temporary.style.position = 'fixed'; temporary.style.opacity = '0'; document.body.appendChild(temporary); temporary.select();
        const copied = document.execCommand('copy'); temporary.remove();
        if (!copied) throw new Error('Clipboard unavailable');
      }
      setStatus(statusSelector, t('copied'));
    } catch { setStatus(statusSelector, language === 'vi' ? 'Không sao chép được. Hãy chọn và sao chép thủ công.' : 'Could not copy. Select and copy the text manually.'); }
  }
  $('#text-copy').addEventListener('click', () => copyText($('#text-input').value, '#text-status'));
  $('#password-copy').addEventListener('click', () => copyText($('#password-output').value, '#password-status'));

  let qrInstance;
  $('#qr-generate').addEventListener('click', () => {
    const value = $('#qr-input').value.trim();
    if (!value) { setStatus('#qr-status', t('chooseQR')); return; }
    if (typeof QRCode === 'undefined') { setStatus('#qr-status', t('qrUnavailable')); return; }
    try {
      const size = Number($('#qr-size').value);
      const host = $('#qr-canvas'); host.innerHTML = '';
      qrInstance = new QRCode(host, {text:value,width:size,height:size,colorDark:'#14231f',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.M});
      $('#qr-result').hidden = false; setStatus('#qr-status', t('qrReady'));
    } catch { setStatus('#qr-status', t('qrFailed')); }
  });
  $('#qr-download').addEventListener('click', () => {
    const canvas = $('#qr-canvas canvas');
    const image = $('#qr-canvas img');
    const url = canvas ? canvas.toDataURL('image/png') : image?.src;
    if (!url) return;
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'gon-qr.png'; anchor.click();
  });

  const characterSets = {
    upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
    lower: 'abcdefghijkmnopqrstuvwxyz',
    number: '23456789',
    symbol: '!@#$%&*+-=?_'
  };
  function randomIndex(max) {
    const ceiling = Math.floor(0x100000000 / max) * max;
    const sample = new Uint32Array(1);
    do { crypto.getRandomValues(sample); } while (sample[0] >= ceiling);
    return sample[0] % max;
  }
  function secureShuffle(list) {
    for (let i = list.length - 1; i > 0; i--) { const j = randomIndex(i + 1); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
  }
  function updateStrengthLabel() {
    const field = $('#password-output');
    if (!field.value) { $('#strength-fill').style.width = '0'; $('#strength-label').textContent = t('notGenerated'); return; }
    const categories = [$('#include-upper').checked, $('#include-lower').checked, $('#include-number').checked, $('#include-symbol').checked].filter(Boolean).length;
    const score = Math.min(100, Math.round((Number($('#password-length').value) / 64 * 55) + (categories / 4 * 45)));
    $('#strength-fill').style.width = `${score}%`;
    $('#strength-label').textContent = score >= 78 ? t('veryStrong') : score >= 58 ? t('strong') : score >= 38 ? t('medium') : t('weak');
  }
  $('#password-length').addEventListener('input', () => { $('#length-value').value = $('#password-length').value; updateStrengthLabel(); });
  ['upper','lower','number','symbol'].forEach(type => $(`#include-${type}`).addEventListener('change', updateStrengthLabel));
  $('#password-generate').addEventListener('click', () => {
    const selected = Object.entries(characterSets).filter(([key]) => $(`#include-${key}`).checked).map(([,set]) => set);
    if (!selected.length) { setStatus('#password-status', t('chooseType')); return; }
    const length = Number($('#password-length').value);
    const pool = selected.join('');
    const result = selected.map(set => set[randomIndex(set.length)]);
    while (result.length < length) result.push(pool[randomIndex(pool.length)]);
    $('#password-output').value = secureShuffle(result).join('');
    updateStrengthLabel(); setStatus('#password-status', t('generated'));
  });

  const maxFileBytes = 20 * 1024 * 1024;
  let sourceUrl = '';
  let outputUrl = '';
  let selectedFile = null;
  const imageInput = $('#image-file');
  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    const units = ['KB','MB','GB']; let value = bytes / 1024; let index = 0;
    while (value >= 1024 && index < units.length - 1) { value /= 1024; index++; }
    return `${value.toFixed(value >= 10 ? 1 : 2)} ${units[index]}`;
  }
  function clearImage() {
    if (sourceUrl) URL.revokeObjectURL(sourceUrl);
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    sourceUrl = ''; outputUrl = ''; selectedFile = null; imageInput.value = '';
    $('#image-settings').hidden = true; $('#image-result').hidden = true; $('#drop-zone').hidden = false; $('#image-status').textContent = '';
  }
  async function loadImage(file) {
    if (!file || !['image/jpeg','image/png','image/webp'].includes(file.type)) { setStatus('#image-status', t('chooseImage')); return; }
    if (file.size > maxFileBytes) { setStatus('#image-status', t('fileTooLarge')); return; }
    clearImage(); selectedFile = file; sourceUrl = URL.createObjectURL(file);
    $('#image-filename').textContent = file.name; $('#image-original-size').textContent = formatBytes(file.size);
    $('#image-settings').hidden = false; $('#drop-zone').hidden = true;
  }
  imageInput.addEventListener('change', event => loadImage(event.target.files?.[0]));
  $('#image-reset').addEventListener('click', clearImage);
  $('#image-quality').addEventListener('input', () => { $('#quality-value').textContent = `${$('#image-quality').value}%`; });
  $('#drop-zone').addEventListener('dragover', event => { event.preventDefault(); $('#drop-zone').classList.add('is-dragging'); });
  $('#drop-zone').addEventListener('dragleave', () => $('#drop-zone').classList.remove('is-dragging'));
  $('#drop-zone').addEventListener('drop', event => { event.preventDefault(); $('#drop-zone').classList.remove('is-dragging'); loadImage(event.dataTransfer.files?.[0]); });
  $('#image-compress').addEventListener('click', async () => {
    if (!selectedFile) { setStatus('#image-status', t('chooseImage')); return; }
    const button = $('#image-compress'); button.disabled = true;
    try {
      let bitmap;
      if ('createImageBitmap' in window) bitmap = await createImageBitmap(selectedFile);
      else bitmap = await new Promise((resolve,reject) => { const image = new Image(); image.onload = () => resolve(image); image.onerror = reject; image.src = sourceUrl; });
      const cap = Math.min(6000, Math.max(256, Number($('#image-width').value) || 1920));
      const factor = Math.min(1, cap / bitmap.width);
      const width = Math.max(1, Math.round(bitmap.width * factor));
      const height = Math.max(1, Math.round(bitmap.height * factor));
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      const context = canvas.getContext('2d', {alpha:$('#image-format').value !== 'image/jpeg'});
      if ($('#image-format').value === 'image/jpeg') { context.fillStyle = '#ffffff'; context.fillRect(0,0,width,height); }
      context.drawImage(bitmap, 0, 0, width, height);
      if (typeof bitmap.close === 'function') bitmap.close();
      const mime = $('#image-format').value;
      const blob = await new Promise(resolve => canvas.toBlob(resolve, mime, Number($('#image-quality').value) / 100));
      if (!blob) throw new Error('Image conversion failed');
      if (outputUrl) URL.revokeObjectURL(outputUrl);
      outputUrl = URL.createObjectURL(blob);
      $('#image-preview').src = outputUrl;
      const extension = mime === 'image/jpeg' ? 'jpg' : 'webp';
      $('#image-download').href = outputUrl; $('#image-download').download = `gon-image.${extension}`;
      $('#image-result-size').textContent = `${width} × ${height} px · ${formatBytes(blob.size)}`;
      const difference = selectedFile.size - blob.size;
      const percent = Math.round(Math.abs(difference) / selectedFile.size * 100);
      $('#image-savings').textContent = difference > 0 ? `${percent}% ${t('reduced')}` : difference < 0 ? `${percent}% ${t('larger')}` : t('sameSize');
      $('#image-result').hidden = false; setStatus('#image-status', t('imageReady'));
    } catch { setStatus('#image-status', t('imageFailed')); }
    finally { button.disabled = false; }
  });

  $('#year').textContent = new Date().getFullYear();
  setLanguage(language);
})();
