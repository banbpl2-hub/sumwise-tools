import { pto } from '../calc/batch4.js';
import { readNum, $, debounce, money, num } from './format.js';
function run() {
  const err = $('#pt-err'); const mode = $('#pt-mode').value;
  $('#pt-amt-hint').textContent = mode === 'year' ? 'e.g. 120 hours = 15 eight-hour days' : mode === 'period' ? 'Hours added on each paycheck' : 'e.g. 0.0385 = 1 hour per 26 worked';
  const amount = readNum('pt-amt', { min: 0 }), hoursPerPeriod = readNum('pt-hrs', { min: 0, required: mode === 'hour' }) ?? 0;
  const balance = readNum('pt-bal', { min: 0, required: false }) ?? 0, usePerYear = readNum('pt-use', { min: 0, required: false }) ?? 0;
  const cap = readNum('pt-cap', { min: 0, required: false }) ?? 0, rate = readNum('pt-rate', { min: 0, required: false }) ?? 0;
  if ([amount, hoursPerPeriod, balance, usePerYear, cap, rate].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  const periods = +$('#pt-freq').value;
  let r; try { r = pto({ mode, amount, periods, hoursPerPeriod, balance, usePerYear, cap, rate }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const h = (x, d = 2) => `${num(x, d)} h`;
  $('#pt-out').textContent = h(r.perPeriod);
  $('#pt-sub').textContent = `${h(r.perYear, 1)} a year (${num(r.perYear / 8, 1)} eight-hour days)`;
  const rows = [['PTO per pay period', h(r.perPeriod, 3)], ['PTO per year', h(r.perYear, 2)]];
  if (r.perHour != null) rows.push(['PTO per hour worked', num(r.perHour, 4)]);
  rows.push(['Balance in one year', h(r.endBalance, 1)]);
  if (cap > 0) rows.push(['Paychecks until the cap', r.periodsToCap == null ? 'Not reached at this pace' : r.periodsToCap === 0 ? 'At or over the cap now' : num(r.periodsToCap)]);
  if (rate > 0) rows.push(['Value of current balance', money(r.payoutNow, 'USD', 2)], ['Value of balance in one year', money(r.payoutEnd, 'USD', 2)]);
  $('#pt-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#pt-form').addEventListener('input', debounce(run)); $('#pt-form').addEventListener('change', run); run();
