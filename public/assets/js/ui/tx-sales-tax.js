import { txSalesTax } from '../calc/batch4.js';
import { readNum, $, radio, debounce, money, pct } from './format.js';
function run() {
  const err = $('#tx-err'); const reverse = radio('tx-mode') === 'reverse';
  $('#tx-amt-l').textContent = reverse ? 'Total including tax' : 'Price before tax';
  const amount = readNum('tx-amt', { min: 0 }), local = readNum('tx-local', { min: 0, max: 2 });
  if ([amount, local].some(Number.isNaN)) { err.textContent = Number.isNaN(local) ? 'Texas local sales tax cannot exceed 2%, so the combined rate tops out at 8.25%.' : 'Please enter an amount.'; return; }
  const r = txSalesTax({ amount, local: local / 100, reverse });
  err.textContent = '';
  const m = (x) => money(x, 'USD', 2);
  $('#tx-big-l').textContent = reverse ? 'Price before tax' : 'Sales tax';
  $('#tx-out').textContent = reverse ? m(r.price) : m(r.tax);
  $('#tx-sub').textContent = `Combined rate ${pct(r.rate, 3).replace(/0+%$/, '%').replace(/\.%$/, '%')} (6.25% state + ${pct(r.local, 3).replace(/0+%$/, '%').replace(/\.%$/, '%')} local)`;
  $('#tx-kv').innerHTML = [['Price before tax', m(r.price)], ['State tax (6.25%)', m(r.stateTax)], ['Local tax', m(r.localTax)], ['Total sales tax', m(r.tax)], ['Total with tax', m(r.total)]].map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#tx-form').addEventListener('input', debounce(run)); $('#tx-form').addEventListener('change', run); run();
