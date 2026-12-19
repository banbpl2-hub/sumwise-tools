import { sobriety, parseDate } from '../calc/batch3.js';
import { readNum, $, debounce, num, money } from './format.js';
const fmt = (t) => new Date(t).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
const isoLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const label = (n) => n === 1 ? '24 hours' : n === 7 ? '1 week' : n < 365 ? `${n} days` : `${n / 365} year${n === 365 ? '' : 's'}`;
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
function run() {
  const err = $('#sb-err');
  const start = parseDate($('#sb-date').value); const spend = readNum('sb-spend', { min: 0, required: false }) ?? 0;
  if (start == null) { err.textContent = 'Enter your sobriety date.'; return; }
  if (Number.isNaN(spend)) { err.textContent = 'Daily amount cannot be negative.'; return; }
  let r; try { r = sobriety({ start, today: parseDate(isoLocal(new Date())), dailySpend: spend }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#sb-out').textContent = `${num(r.days)} ${r.days === 1 ? 'day' : 'days'}`;
  const parts = [r.years && plural(r.years, 'year'), r.months && plural(r.months, 'month'), plural(r.daysPart, 'day')].filter(Boolean).join(', ');
  const rows = [['Since', fmt(start)], ['In years, months and days', parts], ['In weeks', `${plural(r.weeks, 'week')}${r.extraDays ? ` and ${plural(r.extraDays, 'day')}` : ''}`], ['In hours', num(r.hours)]];
  if (r.nextMilestone) rows.push(['Next milestone', `${label(r.nextMilestone)} on ${fmt(r.nextDate)} (${plural(r.daysToNext, 'day')} to go)`]);
  if (r.saved > 0) rows.push(['Money not spent', money(r.saved, 'USD', 0)]);
  $('#sb-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
if (!$('#sb-date').value) $('#sb-date').value = isoLocal(new Date(Date.now() - 30 * 86400000));
$('#sb-form').addEventListener('input', debounce(run)); $('#sb-form').addEventListener('change', run); run();
