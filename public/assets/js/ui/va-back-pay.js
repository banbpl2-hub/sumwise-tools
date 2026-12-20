import { vaBackPay, parseDate } from '../calc/batch4.js';
import { readNum, $, debounce, money } from './format.js';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ym = (o) => `${MON[o.m - 1]} ${o.y}`;
function run() {
  const err = $('#va-err');
  const effective = parseDate($('#va-eff').value), decision = parseDate($('#va-dec').value);
  const dependents = readNum('va-dep', { min: 0, required: false }) ?? 0, alreadyPaid = readNum('va-paid', { min: 0, required: false }) ?? 0;
  if ([dependents, alreadyPaid].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = vaBackPay({ effective, decision, rating: +$('#va-rating').value, dependents, alreadyPaid }); } catch (e) { err.textContent = e.message; $('#va-out').textContent = '—'; $('#va-kv').innerHTML = ''; $('#va-sub').textContent = ''; return; }
  err.textContent = '';
  const m = (x) => money(x, 'USD', 2);
  $('#va-out').textContent = m(alreadyPaid > 0 ? r.net : r.total);
  $('#va-sub').textContent = r.months ? `${r.months} month${r.months === 1 ? '' : 's'}, ${ym(r.start)} to ${ym(r.rows[r.rows.length - 1].to)}` : 'No full months are owed before the decision month.';
  const rows = r.rows.map((x) => [`${ym(x.from)}–${ym(x.to)} (${x.months} × ${m(x.monthly)})`, m(x.subtotal)]);
  rows.push(['Total owed for these months', m(r.total)]);
  if (alreadyPaid > 0) rows.push(['Less already paid', `−${m(alreadyPaid)}`], ['Estimated back pay', m(r.net)]);
  $('#va-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#va-form').addEventListener('input', debounce(run)); $('#va-form').addEventListener('change', run); run();
