import { rvuPayment, CF_2026 } from '../calc/rvu.js';
import { readNum, $, debounce, num } from './format.js';
const money = (v) => `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function run() {
  const ids = ['rv-w', 'rv-pe', 'rv-mp', 'rv-gw', 'rv-gpe', 'rv-gmp', 'rv-units', 'rv-wn', 'rv-rate'];
  const [w, pe, mp, gw, gpe, gmp, units] = ids.slice(0, 7).map((id) => readNum(id, { min: 0 }));
  const wn = readNum('rv-wn', { min: 0, required: false }), rate = readNum('rv-rate', { min: 0, required: false });
  const cf = $('#rv-cf').value === 'qp' ? CF_2026.qp : CF_2026.nonqp; const err = $('#rv-err');
  if ([w, pe, mp, gw, gpe, gmp, units, wn, rate].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = rvuPayment({ workRvu: w, peRvu: pe, mpRvu: mp, workGpci: gw, peGpci: gpe, mpGpci: gmp, cf, units }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#rv-out').textContent = money(r.payment);
  const rows = [['Total RVUs', num(r.totalRvu, 2)], ['Geographically adjusted RVUs', num(r.adjusted, 4)], ['Conversion factor', `$${cf}`], ['Payment per unit', money(r.perUnit)]];
  if (wn != null && rate != null) rows.push(['wRVU compensation', `${num(wn, 0)} wRVUs × ${money(rate)} = ${money(wn * rate)}`]);
  $('#rv-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#rv-form').addEventListener('input', debounce(run)); $('#rv-form').addEventListener('change', run); run();
