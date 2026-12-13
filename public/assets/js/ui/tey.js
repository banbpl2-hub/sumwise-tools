import { taxEquivalentYield } from '../calc/tey.js';
import { readNum, radio, $, debounce } from './format.js';
const p3 = (v) => `${(v * 100).toFixed(3)}%`;
function run() {
  const y = readNum('ty-yield', { min: 0, max: 30 }), st = readNum('ty-state', { min: 0, max: 20, required: false }) || 0;
  const cmp = readNum('ty-compare', { min: 0, max: 30, required: false });
  const fed = Number($('#ty-fed').value) / 100, niit = $('#ty-niit').checked, bondType = radio('ty-type');
  const err = $('#ty-err');
  if (Number.isNaN(y) || Number.isNaN(st) || Number.isNaN(cmp)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = taxEquivalentYield({ yield: y / 100, federal: fed, state: st / 100, niit, bondType }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#ty-out').textContent = p3(r.tey);
  $('#ty-kv').innerHTML = [
    ['Yield you entered', `${y.toFixed(3)}%`], ['Your after-tax yield', p3(r.afterTax)],
    ['Tax rate on fully taxable interest', `${(r.taxableRate * 100).toFixed(1)}%`],
  ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const st2 = $('#ty-verdict');
  if (cmp) {
    const taxableAfter = cmp / 100 * (1 - r.taxableRate);
    const better = taxableAfter > r.afterTax;
    st2.hidden = false; st2.className = `status ${better ? 'warn' : 'good'}`;
    st2.textContent = better
      ? `The ${cmp.toFixed(2)}% taxable investment wins: ${p3(taxableAfter)} after tax vs ${p3(r.afterTax)}.`
      : `Your tax-advantaged bond wins: ${p3(r.afterTax)} after tax vs ${p3(taxableAfter)} for the ${cmp.toFixed(2)}% taxable investment.`;
  } else st2.hidden = true;
  const rows = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37].map((f) => {
    const t = taxEquivalentYield({ yield: y / 100, federal: f, state: st / 100, niit: niit && f >= 0.32, bondType });
    return `<tr${f === fed ? ' style="font-weight:700"' : ''}><td>${f * 100}%${niit && f >= 0.32 ? ' + 3.8% NIIT' : ''}</td><td class="num">${p3(t.tey)}</td></tr>`;
  }).join('');
  $('#ty-table').innerHTML = `<table><thead><tr><th>Federal bracket</th><th class="num">Tax-equivalent yield</th></tr></thead><tbody>${rows}</tbody></table>`;
}
$('#ty-form').addEventListener('input', debounce(run)); $('#ty-form').addEventListener('change', run); run();
