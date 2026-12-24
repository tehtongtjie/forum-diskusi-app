const UNITS = [
  ['year', 31536000],
  ['month', 2592000],
  ['day', 86400],
  ['hour', 3600],
  ['minute', 60],
];
const formatter = new Intl.RelativeTimeFormat('id', { numeric: 'auto' });

export function formatTime(date) {
  const seconds = (new Date(date).getTime() - Date.now()) / 1000;
  const unit = UNITS.find(([, size]) => Math.abs(seconds) >= size);

  if (!unit) return 'baru saja';
  return formatter.format(Math.trunc(seconds / unit[1]), unit[0]);
}

export function getExcerpt(html, length = 140) {
  const { body } = new DOMParser().parseFromString(html.replace(/<(br|\/p|\/div)[^>]*>/gi, ' '), 'text/html');
  const text = body.textContent.trim();

  return text.length > length ? `${text.slice(0, length)}...` : text;
}
