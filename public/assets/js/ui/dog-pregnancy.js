import { dogDue, parseDate, DOG_BASIS } from '../calc/batch3.js';
import { $, debounce } from './format.js';
const fmt = (t) => new Date(t).toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const short = (t) => new Date(t).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' });
const isoLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
function run() {
  const err = $('#dp-err'); const basis = $('#dp-basis').value;
  const date = parseDate($('#dp-date').value);
  if (date == null) { err.textContent = 'Enter a date.'; return; }
  const now = new Date(); const today = parseDate(isoLocal(now));
  const r = dogDue({ date, basis, today });
  err.textContent = '';
  $('#dp-out').textContent = `${short(r.earliest)} – ${short(r.latest)}`;
  const rows = [
    ['Date entered', `${fmt(date)} (${DOG_BASIS[basis].label})`],
    ['Expected whelping window', `${fmt(r.earliest)} – ${fmt(r.latest)}`],
    ['Gestation range used', `${r.min}–${r.max} days`],
  ];
  if (r.daysSince >= 0 && r.daysSince <= 80) rows.push(['Days since that date', `${r.daysSince}`]);
  if (r.daysToEarliest > 0 && r.daysSince >= 0) rows.push(['Days until the window opens', `${r.daysToEarliest}`]);
  $('#dp-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
if (!$('#dp-date').value) $('#dp-date').value = isoLocal(new Date(Date.now() - 21 * 86400000));
$('#dp-form').addEventListener('input', debounce(run)); $('#dp-form').addEventListener('change', run); run();
