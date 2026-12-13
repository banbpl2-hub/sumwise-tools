import { blendedRate } from '../calc/blended-rate.js';
import { money, $, $$, debounce } from './format.js';
const body = $('#br-rows');
const row = (name = '', bal = '', rate = '') => `<tr><td><input type="text" class="br-name" aria-label="Loan name" placeholder="Loan" value="${name}"></td>
  <td><div class="affix"><span class="pre">$</span><input type="number" class="br-bal" aria-label="Balance" min="0" step="100" inputmode="decimal" value="${bal}"></div></td>
  <td><div class="affix post"><input type="number" class="br-rate" aria-label="Interest rate" min="0" max="40" step="0.01" inputmode="decimal" value="${rate}"><span class="suf">%</span></div></td>
  <td><button type="button" class="icon-btn br-del" aria-label="Remove loan">×</button></td></tr>`;
body.innerHTML = row('First mortgage', 300000, 3) + row('HELOC', 50000, 8.5);
function run() {
  const loans = $$('#br-rows tr').map((tr) => ({ name: tr.querySelector('.br-name').value || 'Loan', balance: Number(tr.querySelector('.br-bal').value) || 0, rate: Number(tr.querySelector('.br-rate').value) / 100 }));
  const err = $('#br-err');
  if (loans.some((l) => l.balance < 0 || l.rate < 0 || Number.isNaN(l.rate))) { err.textContent = 'Balances and rates must be 0 or more.'; return; }
  let r; try { r = blendedRate(loans); } catch (e) { err.textContent = e.message; $('#br-out').textContent = '—'; return; }
  err.textContent = '';
  $('#br-out').textContent = `${(r.rate * 100).toFixed(3)}%`;
  $('#br-kv').innerHTML = [['Total balance', money(r.total)], ['First-year interest (approx.)', money(r.annualInterest)],
    ...r.shares.map((s) => [`${s.name}: ${(s.share * 100).toFixed(1)}% of balance`, `${(s.rate * 100).toFixed(3)}%`])].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const nr = Number($('#br-new').value);
  const v = $('#br-verdict');
  if (nr > 0) {
    const newInt = r.total * nr / 100, diff = newInt - r.annualInterest;
    v.hidden = false; v.className = `status ${diff > 0 ? 'warn' : 'good'}`;
    v.textContent = diff > 0
      ? `A single loan at ${nr}% would cost about ${money(diff)} more interest in the first year than keeping these loans (blended ${(r.rate * 100).toFixed(2)}%).`
      : `A single loan at ${nr}% would save about ${money(-diff)} of interest in the first year compared with your blended ${(r.rate * 100).toFixed(2)}%.`;
  } else v.hidden = true;
}
body.addEventListener('click', (e) => { if (e.target.classList.contains('br-del')) { e.target.closest('tr').remove(); run(); } });
$('#br-add').addEventListener('click', () => { if ($$('#br-rows tr').length < 8) { body.insertAdjacentHTML('beforeend', row()); run(); } });
$('#br-form').addEventListener('input', debounce(run)); run();
