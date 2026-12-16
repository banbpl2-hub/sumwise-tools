import { recast } from '../calc/finance2.js';
import { readNum, $, debounce, num } from './format.js';
const money = (v, d = 2) => `$${v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`;
function run() {
  const bal = readNum('rc-bal', { min: 1 }), rate = readNum('rc-rate', { min: 0, max: 30 }), yrs = readNum('rc-yrs', { min: 0, max: 40 }), mo = readNum('rc-mo', { min: 0, max: 11, required: false }) ?? 0;
  const lump = readNum('rc-lump', { min: 0 }), fee = readNum('rc-fee', { min: 0, required: false }) ?? 0; const err = $('#rc-err');
  if ([bal, rate, yrs, mo, lump, fee].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = recast({ balance: bal, annualRate: rate / 100, monthsLeft: Math.round(yrs * 12 + mo), lumpSum: lump, fee }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#rc-out').textContent = money(r.after);
  $('#rc-sub').textContent = `down from ${money(r.before)}: ${money(r.saving)} less each month`;
  const rows = [['New balance', money(r.newBal, 0)], ['Interest saved by recasting', money(r.interestSaved, 0)],
    ['If you prepay without recasting', `${money(r.prepayInterestSaved, 0)} saved, loan ends ${num(r.monthsSooner)} months sooner`]];
  if (r.feePaybackMonths != null) rows.push(['Months for the payment cut to cover the fee', num(r.feePaybackMonths, 1)]);
  $('#rc-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#rc-form').addEventListener('input', debounce(run)); $('#rc-form').addEventListener('change', run); run();
