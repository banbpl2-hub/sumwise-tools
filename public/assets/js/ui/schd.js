import { dividendProjection } from '../calc/batch4.js';
import { readNum, $, debounce, money, num, pct } from './format.js';
function run() {
  const err = $('#sd-err');
  const v = ['sd-init', 'sd-mon', 'sd-price', 'sd-yield', 'sd-years', 'sd-dg', 'sd-pg'].map((id, i) => readNum(id, { min: i === 5 || i === 6 ? -20 : 0, required: i >= 2 && i <= 4 }) ?? 0);
  if (v.some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  const [initial, monthly, price, y, years, dg, pg] = v;
  let r; try { r = dividendProjection({ initial, monthly, price, yieldPct: y / 100, years: Math.round(years), divGrowth: dg / 100, priceGrowth: pg / 100, drip: $('#sd-drip').checked }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const m = (x) => money(x, 'USD', 0);
  $('#sd-out').textContent = m(r.annualIncome);
  $('#sd-sub').textContent = `About ${m(r.monthlyIncome)} a month on average after ${Math.round(years)} years`;
  const rows = [['Total invested', m(r.contributed)], ['Portfolio value', m(r.value)], ['Shares held', num(r.shares, 1)], ['Dividends received in total', m(r.dividends)], ['Yield on amount invested', pct(r.yieldOnCost, 1)]];
  if (!$('#sd-drip').checked) rows.push(['Dividends kept as cash', m(r.cash)]);
  $('#sd-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
  $('#sd-tbody').innerHTML = r.byYear.map((x) => `<tr><td>${x.year}</td><td class="num">${m(x.contributed)}</td><td class="num">${m(x.dividends)}</td><td class="num">${m(x.value)}</td></tr>`).join('');
}
$('#sd-form').addEventListener('input', debounce(run)); $('#sd-form').addEventListener('change', run); run();
