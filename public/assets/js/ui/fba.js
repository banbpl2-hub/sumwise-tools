import { fba } from '../calc/batch3.js';
import { readNum, $, debounce, money, pct } from './format.js';
const ids = ['fb-price', 'fb-cost', 'fb-ref', 'fb-refmin', 'fb-ful', 'fb-sto', 'fb-inb', 'fb-oth', 'fb-ads'];
function run() {
  const err = $('#fb-err');
  const v = ids.map((id, i) => readNum(id, { min: 0, required: i < 5 }) ?? 0);
  if (v.some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  const [price, cost, referralPct, referralMin, fulfillment, storage, inbound, other, ads] = v;
  let r; try { r = fba({ price, cost, referralPct, referralMin, fulfillment, storage, inbound, other, ads }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const m = (x) => money(x, 'USD', 2);
  $('#fb-out').textContent = m(r.profit);
  $('#fb-sub').textContent = `${pct(r.margin, 1)} margin${r.roi != null ? ` · ${pct(r.roi, 0)} return on product cost` : ''}`;
  $('#fb-kv').innerHTML = [['Referral fee', m(r.referral)], ['Amazon fees in total', m(r.amazonFees)], ['Amazon pays out (before your costs)', m(r.payout)], ['Total cost per unit', m(r.totalCost)], ['Profit per unit', m(r.profit)], ['Break-even price', Number.isFinite(r.breakEven) ? m(r.breakEven) : '—']]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#fb-form').addEventListener('input', debounce(run)); $('#fb-form').addEventListener('change', run); run();
