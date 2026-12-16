import { optionAtExpiry, optionSummary } from '../calc/finance2.js';
import { readNum, radio, $, debounce, num } from './format.js';
const money = (v) => !Number.isFinite(v) ? 'Unlimited' : `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function run() {
  const type = radio('op-type'), side = radio('op-side');
  const K = readNum('op-strike', { min: 0.01 }), prem = readNum('op-prem', { min: 0 }), n = readNum('op-n', { min: 1 }), S = readNum('op-price', { min: 0 });
  const err = $('#op-err');
  if ([K, prem, n, S].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let s; try { s = optionSummary({ type, side, strike: K, premium: prem, contracts: n }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const pl = optionAtExpiry({ type, side, strike: K, premium: prem, contracts: n, price: S });
  const out = $('#op-out'); out.textContent = money(pl); out.style.color = pl < 0 ? 'var(--bad)' : '';
  const roi = s.cost > 0 ? pl / s.cost * 100 : null;
  $('#op-kv').innerHTML = [[side === 'long' ? 'Premium paid' : 'Premium received', money(s.cost)], ['Breakeven at expiration', `$${num(s.breakeven, 2)}`],
    ['Maximum profit', money(s.maxProfit)], ['Maximum loss', money(s.maxLoss)], ['Return on premium', roi == null ? '—' : `${num(roi, 1)}%`]]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
  const lo = Math.max(0, Math.min(S, K) * 0.7), hi = Math.max(S, K) * 1.3, step = (hi - lo) / 8;
  const prices = Array.from({ length: 9 }, (_, i) => lo + step * i);
  $('#op-table').innerHTML = `<table><thead><tr><th>Stock price at expiration</th><th class="num">Profit or loss</th></tr></thead><tbody>${
    prices.map((p) => { const v = optionAtExpiry({ type, side, strike: K, premium: prem, contracts: n, price: p }); return `<tr><td>$${num(p, 2)}</td><td class="num"${v < 0 ? ' style="color:var(--bad)"' : ''}>${money(v)}</td></tr>`; }).join('')}</tbody></table>`;
}
$('#op-form').addEventListener('input', debounce(run)); $('#op-form').addEventListener('change', run); run();
