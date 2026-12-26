(() => {
  'use strict';

  const words = {
    vi: {
      skip:'B? qua �i?u h�?ng',navTools:'C�ng c?',navAbout:'V? G?n',eyebrow:'B? TI?N �CH NH?, D�NG M?I NG�Y',heroTitle:'Vi?c nh?,',heroAccent:'l�m nhanh.',heroDescription:'T?o QR, x? l? ch?, t?o m?t kh?u hay n�n ?nh. M? c�ng c? c?n d�ng v� l�m xong trong v�i gi�y.',heroCta:'Ch?n c�ng c?',workspaceEyebrow:'S?N S�NG KHI B?N C?N',toolsTitle:'Ch?n m?t vi?c �? b?t �?u',privacy:'T?p v� n?i dung ��?c x? l? ngay tr�n thi?t b? c?a b?n.',textTool:'X? l? v�n b?n',textToolSub:'�?m, l�m s?ch, s?p x?p',qrTool:'T?o m? QR',qrToolSub:'Chia s? li�n k?t, n?i dung',passwordTool:'T?o m?t kh?u',passwordToolSub:'Ng?u nhi�n, an to�n',imageTool:'N�n ?nh',imageToolSub:'Gi?m dung l�?ng ngay t?i m�y',noAccount:'Kh�ng t�i kho?n � Kh�ng t?i t?p l�n',textKicker:'V�N B?N',textTitle:'L�m g?n c�u ch?',textLabel:'N?i dung c?a b?n',textPlaceholder:'D�n ho?c nh?p v�n b?n t?i ��y...',clear:'X�a n?i dung',textActions:'Thao t�c nhanh',trim:'X�a kho?ng tr?ng th?a',dedupe:'B? d?ng tr�ng',sortLines:'S?p x?p d?ng A ? Z',uppercase:'CH? HOA',lowercase:'ch? th�?ng',copyText:'Sao ch�p v�n b?n',chars:'k? t?',word:'t?',words:'t?',qrKicker:'CHIA S? NHANH',qrTitle:'T?o m? QR',qrLabel:'Li�n k?t ho?c n?i dung',qrPlaceholder:'https://... ho?c nh?p n?i dung b?n mu?n chia s?',qrSize:'K�ch th�?c ?nh',generateQR:'T?o m? QR',downloadQR:'T?i ?nh PNG',qrPrivacy:'M? QR ��?c t?o tr�n tr?nh duy?t. N?i dung kh�ng ��?c g?i l�n m�y ch?.',passwordKicker:'B?O M?T C� NH�N',passwordTitle:'T?o m?t kh?u m?nh',passwordLabel:'M?t kh?u m?i',passwordPlaceholder:'Nh?n t?o �? b?t �?u',notGenerated:'Ch�a t?o',passwordLength:'�? d�i',includeChars:'Bao g?m k? t?',uppercaseChars:'Ch? hoa (A�Z)',lowercaseChars:'Ch? th�?ng (a�z)',numbers:'Ch? s? (0�9)',symbols:'K? t? �?c bi?t',generatePassword:'T?o m?t kh?u',passwordPrivacy:'M?t kh?u ��?c t?o b?ng b? sinh s? ng?u nhi�n b?o m?t c?a tr?nh duy?t.',imageKicker:'T?I �U H?NH ?NH',imageTitle:'N�n ?nh ngay tr�n m�y',dropTitle:'Th? ?nh v�o ��y ho?c ch?n t?p',dropSub:'JPG, PNG ho?c WebP � T?i �a 20 MB',removeImage:'B? ?nh',outputFormat:'�?nh d?ng xu?t',maxWidth:'Chi?u r?ng t?i �a (px)',quality:'Ch?t l�?ng',compressImage:'N�n ?nh',downloadImage:'T?i ?nh �? n�n',imagePrivacy:'?nh ��?c x? l? trong tr?nh duy?t v� kh�ng ��?c t?i l�n m�y ch?.',aboutKicker:'L�M RA �? D�NG TH?T',aboutTitle:'�t b�?c h�n. G?n vi?c h�n.',aboutDescription:'G?n t?p h?p nh?ng ti?n �ch nh? th�?ng ng�y v�o m?t n�i. Mi?n ph�, kh�ng c?n t�i kho?n, �u ti�n quy?n ri�ng t�.',meetMaker:'T?m hi?u v? ng�?i l�m',footerCredit:'M?t d? �n nh? c?a H?i D��ng',profileLink:'Profile',switchLang:'Switch to English',copied:'�? sao ch�p.',nothingToCopy:'Ch�a c� n?i dung �? sao ch�p.',textCleaned:'�? l�m s?ch v�n b?n.',textDeduped:'�? b? c�c d?ng tr�ng.',textSorted:'�? s?p x?p c�c d?ng.',chooseQR:'Nh?p li�n k?t ho?c n?i dung tr�?c.',qrReady:'M? QR �? s?n s�ng.',qrFailed:'Kh�ng th? t?o m? QR. Th? n?i dung ng?n h�n.',qrUnavailable:'Th� vi?n QR ch�a t?i ��?c. Ki?m tra k?t n?i m?ng r?i t?i l?i trang.',chooseType:'Ch?n �t nh?t m?t lo?i k? t?.',generated:'M?t kh?u �? ��?c t?o.',veryStrong:'R?t m?nh',strong:'M?nh',medium:'Kh� m?nh',weak:'C?n t�ng �? d�i ho?c nh�m k? t?.',chooseImage:'Ch?n m?t t?p ?nh JPG, PNG ho?c WebP nh? h�n 20 MB.',imageReady:'?nh �? ��?c n�n.',imageFailed:'Kh�ng x? l? ��?c ?nh n�y. Th? �?nh d?ng ?nh kh�c.',dropFile:'H?y ch?n t?p ?nh h?p l?, t?i �a 20 MB.',fileTooLarge:'?nh v�?t qu� gi?i h?n 20 MB.',imageNoSupport:'Tr?nh duy?t kh�ng h? tr? x? l? ?nh n�y.',saved:'�? t?i ?nh xu?ng.',reduced:'nh? h�n',larger:'l?n h�n',sameSize:'g?n b?ng k�ch th�?c g?c',imageQualityHint:'N�n ?nh ch? �p d?ng v?i JPG v� WebP; WebP th�?ng cho t?p nh? h�n.',strengthCopy:'�? an to�n �?c t�nh',languageName:'Ti?ng Vi?t'
    },
    en: {
      skip:'Skip navigation',navTools:'Tools',navAbout:'About',eyebrow:'SMALL TOOLS FOR EVERYDAY TASKS',heroTitle:'Small tasks,',heroAccent:'done quickly.',heroDescription:'Make a QR code, tidy text, generate a password, or compress an image. Open a tool and finish in seconds.',heroCta:'Explore tools',workspaceEyebrow:'READY WHEN YOU NEED IT',toolsTitle:'Choose a task to get started',privacy:'Your files and content are processed on your device.',textTool:'Text tools',textToolSub:'Count, clean, and sort',qrTool:'QR code maker',qrToolSub:'Share a link or message',passwordTool:'Password generator',passwordToolSub:'Random and secure',imageTool:'Image compressor',imageToolSub:'Reduce file size locally',noAccount:'No account � No uploads',textKicker:'TEXT',textTitle:'Tidy up your text',textLabel:'Your text',textPlaceholder:'Paste or type your text here...',clear:'Clear text',textActions:'Quick actions',trim:'Remove extra spaces',dedupe:'Remove duplicate lines',sortLines:'Sort lines A ? Z',uppercase:'UPPERCASE',lowercase:'lowercase',copyText:'Copy text',chars:'characters',word:'word',words:'words',qrKicker:'SHARE IN A SNAP',qrTitle:'Make a QR code',qrLabel:'Link or content',qrPlaceholder:'https://... or enter what you want to share',qrSize:'Image size',generateQR:'Generate QR code',downloadQR:'Download PNG',qrPrivacy:'QR codes are generated in your browser. Your content is not sent to a server.',passwordKicker:'PERSONAL SECURITY',passwordTitle:'Create a strong password',passwordLabel:'New password',passwordPlaceholder:'Press generate to start',notGenerated:'Not generated',passwordLength:'Length',includeChars:'Include characters',uppercaseChars:'Uppercase (A�Z)',lowercaseChars:'Lowercase (a�z)',numbers:'Numbers (0�9)',symbols:'Symbols',generatePassword:'Generate password',passwordPrivacy:'Passwords use your browser�s cryptographically secure random generator.',imageKicker:'IMAGE OPTIMIZATION',imageTitle:'Compress an image locally',dropTitle:'Drop an image here or choose a file',dropSub:'JPG, PNG, or WebP � Up to 20 MB',removeImage:'Remove image',outputFormat:'Output format',maxWidth:'Maximum width (px)',quality:'Quality',compressImage:'Compress image',downloadImage:'Download compressed image',imagePrivacy:'Images are processed in your browser and are not uploaded.',aboutKicker:'MADE TO BE USEFUL',aboutTitle:'Fewer steps. Lighter work.',aboutDescription:'G?n brings everyday mini utilities together in one place. Free to use, no account needed, and privacy-minded.',meetMaker:'Meet the maker',footerCredit:'A small project by Hai Duong',profileLink:'Profile',switchLang:'Chuy?n sang ti?ng Vi?t',copied:'Copied.',nothingToCopy:'There is nothing to copy yet.',textCleaned:'Text cleaned.',textDeduped:'Duplicate lines removed.',textSorted:'Lines sorted.',chooseQR:'Enter a link or some content first.',qrReady:'QR code is ready.',qrFailed:'Could not make this QR code. Try shorter content.',qrUnavailable:'The QR library did not load. Check your connection and reload.',chooseType:'Select at least one character type.',generated:'Password generated.',veryStrong:'Very strong',strong:'Strong',medium:'Good',weak:'Increase the length or add more character types.',chooseImage:'Choose a JPG, PNG, or WebP image under 20 MB.',imageReady:'Image compressed.',imageFailed:'Could not process this image. Try another format.',dropFile:'Choose a valid image file under 20 MB.',fileTooLarge:'This image is over the 20 MB limit.',imageNoSupport:'Your browser cannot process this image.',saved:'Image downloaded.',reduced:'smaller',larger:'larger',sameSize:'about the same size',imageQualityHint:'Compression applies to JPG and WebP; WebP usually creates a smaller file.',strengthCopy:'Estimated strength',languageName:'English'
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
    $('#language-button').innerHTML = `${language === 'vi' ? 'EN' : 'VI'} <span aria-hidden="true">?</span>`;
    $('#language-button').setAttribute('aria-label', t('switchLang'));
    $('#password-copy').setAttribute('aria-label', language === 'vi' ? 'Sao ch�p m?t kh?u' : 'Copy password');
    $('#text-count').textContent = countText($('#text-input').value);
    $('#quality-value').textContent = `${$('#image-quality').value}%`;
    updateStrengthLabel();
  }

  function setStatus(selector, message) { $(selector).textContent = message; }
  function countText(value) {
    const count = Array.from(value).length;
    const list = value.trim() ? value.trim().split(/\s+/u).length : 0;
    const wordLabel = list === 1 ? t('word') : t('words');
    return `${count.toLocaleString(language)} ${t('chars')} � ${list.toLocaleString(language)} ${wordLabel}`;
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
    } catch { setStatus(statusSelector, language === 'vi' ? 'Kh�ng sao ch�p ��?c. H?y ch?n v� sao ch�p th? c�ng.' : 'Could not copy. Select and copy the text manually.'); }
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
      $('#image-result-size').textContent = `${width} � ${height} px � ${formatBytes(blob.size)}`;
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

