import { proratedRent, daysInMonth } from '../calc/home.js';
import { readNum, radio, $, debounce, num } from './format.js';
const now = new Date(); $('#pr-year').value = now.getFullYear(); $('#pr-month').value = now.getMonth();
const money = (v) => `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function run() {
  const rent = readNum('pr-rent', { min: 0 }), y = Number($('#pr-year').value), m = Number($('#pr-month').value);
  const dim = daysInMonth(y, m); $('#pr-from').max = dim; $('#pr-to').max = dim;
  const from = readNum('pr-from', { min: 1, max: dim }), to = readNum('pr-to', { min: 1, max: dim, required: false });
  const err = $('#pr-err');
  if ([rent, from, to].some(Number.isNaN) || !(y > 1900)) { err.textContent = `Please check the highlighted fields (this month has ${dim} days).`; return; }
  let r; try { r = proratedRent({ rent, year: y, month: m, fromDay: from, toDay: to ?? null, method: radio('pr-method') }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#pr-out').textContent = money(r.amount);
  const others = ['actual', 'year', 'banker'].map((k) => [k, proratedRent({ rent, year: y, month: m, fromDay: from, toDay: to ?? null, method: k }).amount]);
  const label = { actual: `Days in this month (${r.dim})`, year: `Yearly (× 12 ÷ ${r.yearDays})`, banker: '30-day month' };
  $('#pr-kv').innerHTML = [['Days charged', num(r.days)], ['Daily rate', money(r.daily)], ...others.map(([k, v]) => [`Method: ${label[k]}`, money(v)])]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#pr-form').addEventListener('input', debounce(run)); $('#pr-form').addEventListener('change', run); run();
