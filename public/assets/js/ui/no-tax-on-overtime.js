import { qocFromHours, overtimeDeduction } from '../calc/overtime-tax.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
const usd = (v) => `$${num(v, 0)}`;
function run() {
  const src = radio('ot-src'); $$('[data-ot]').forEach((el) => { el.hidden = el.dataset.ot !== src; });
  const err = $('#ot-err'), status = $('#ot-status').value, mr = Number($('#ot-mr').value);
  const magi = readNum('ot-magi', { min: 0 });
  let qoc, hrs = null;
  if (src === 'hours') {
    const rate = readNum('ot-rate', { min: 0 }), h = readNum('ot-hrs', { min: 0, max: 80 }), w = readNum('ot-wks', { min: 0, max: 53 });
    if ([rate, h, w, magi].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
    try { hrs = qocFromHours({ regularRate: rate, otHoursPerWeek: h, weeks: w }); } catch (e) { err.textContent = e.message; return; }
    qoc = hrs.qoc;
  } else {
    qoc = readNum('ot-qoc', { min: 0 });
    if ([qoc, magi].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  }
  let r; try { r = overtimeDeduction({ qoc, status, magi, marginalRate: mr }); }
  catch (e) { err.textContent = ''; $('#ot-out').textContent = '$0'; $('#ot-sub').textContent = e.message; $('#ot-kv').innerHTML = ''; return; }
  err.textContent = '';
  $('#ot-out').textContent = usd(r.deduction);
  $('#ot-sub').textContent = r.deduction > 0 ? `About ${usd(r.taxSaved)} less federal income tax at a ${Math.round(mr * 100)}% bracket` : 'No deduction at this income or overtime level.';
  const rows = [];
  if (hrs) rows.push(['Overtime hours', num(hrs.hours, 1)], ['Total overtime pay (1.5×)', usd(hrs.overtimePay)]);
  rows.push(['Qualified overtime (premium only)', usd(r.qoc)], ['Cap for your filing status', usd(r.cap)]);
  if (r.reduction > 0) rows.push([`Phase-out (income ${usd(r.excess)} over ${usd(r.threshold)})`, `−${usd(r.reduction)}`]);
  rows.push(['Deduction limit', usd(r.limit)], ['Estimated federal tax saved', usd(r.taxSaved)], ['Social Security and Medicare', 'Still apply in full']);
  $('#ot-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#ot-form').addEventListener('input', debounce(run)); $('#ot-form').addEventListener('change', run); run();
