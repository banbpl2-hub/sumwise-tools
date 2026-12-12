// Shared formatting + form helpers (browser only).
export const CURRENCIES = {
  USD: { locale: 'en-US', symbol: '$' }, GBP: { locale: 'en-GB', symbol: '£' },
  CAD: { locale: 'en-CA', symbol: '$' }, AUD: { locale: 'en-AU', symbol: '$' }, EUR: { locale: 'en-IE', symbol: '€' },
};
export function money(v, cur = 'USD', digits = 0) {
  if (!Number.isFinite(v)) return '—';
  const c = CURRENCIES[cur] || CURRENCIES.USD;
  return new Intl.NumberFormat(c.locale, { style: 'currency', currency: cur, maximumFractionDigits: digits, minimumFractionDigits: digits }).format(v);
}
export const num = (v, d = 0) => Number.isFinite(v) ? new Intl.NumberFormat('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }).format(v) : '—';
export const pct = (v, d = 2) => Number.isFinite(v) ? `${(v * 100).toFixed(d)}%` : '—';
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

// Read a numeric input. Returns NaN and marks the field invalid when out of range.
export function readNum(id, { min = -Infinity, max = Infinity, required = true } = {}) {
  const el = document.getElementById(id);
  const raw = (el.value || '').replace(/,/g, '').trim();
  const v = raw === '' ? NaN : Number(raw);
  const bad = (required && !Number.isFinite(v)) || (Number.isFinite(v) && (v < min || v > max));
  el.setAttribute('aria-invalid', bad ? 'true' : 'false');
  return bad ? NaN : (Number.isFinite(v) ? v : null);
}
export const radio = (name) => (document.querySelector(`input[name="${name}"]:checked`) || {}).value;
export function setText(id, text) { const el = document.getElementById(id); if (el) el.textContent = text; }
export function debounce(fn, ms = 120) { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; }
