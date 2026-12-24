import DOMPurify from 'dompurify';

// Membuang kode berbahaya dari HTML yang datang dari API.
export function sanitizeHtml(html) {
  return DOMPurify.sanitize(html);
}

// Mengubah teks biasa dari form menjadi HTML, supaya baris baru tetap tampil.
export function textToHtml(text) {
  return text
    .trim()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\r?\n/g, '<br>');
}
