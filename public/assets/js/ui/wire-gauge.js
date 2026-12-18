import { wireSize, awgDiameterIn } from '../calc/electrical.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const A = readNum('wg-a', { min: 0 }), L = readNum('wg-l', { min: 0 }), V = readNum('wg-v', { min: 1 }), P = readNum('wg-p', { min: 0.1, max: 20 });
  const err = $('#wg-err');
  if ([A, L, V, P].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = wireSize({ amps: A, lengthFt: L, volts: V, phase: $('#wg-ph').value, metal: $('#wg-m').value, tempC: Number($('#wg-t').value), maxPct: P }); }
  catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const metal = $('#wg-m').value;
  if (r.pick) {
    $('#wg-out').textContent = r.pick.label;
    $('#wg-sub').textContent = `${metal === 'copper' ? 'Copper' : 'Aluminum'}: ${num(r.pick.vd, 2)} V drop (${num(r.pick.pct, 2)}%). Check ampacity in NEC Table 310.16 and use the larger size.`;
  } else { $('#wg-out').textContent = 'Over 750 kcmil'; $('#wg-sub').textContent = 'No listed size meets the limit. Consider parallel conductors, a higher voltage or a shorter run.'; }
  const limitV = V * P / 100;
  $('#wg-kv').innerHTML = [['Voltage at the load', r.pick ? `${num(V - r.pick.vd, 1)} V` : '—'], ['Allowed drop', `${num(limitV, 2)} V`], ['Load power (approx.)', `${num(A * V * ($('#wg-ph').value === 'three' ? Math.sqrt(3) : 1) / 1000, 2)} kW`]]
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  $('#wg-rows').innerHTML = r.rows.map((s) => {
    const dIn = s.n != null ? awgDiameterIn(s.n) : Math.sqrt(s.cmil) / 1000;
    const ok = s.pct <= P, pick = r.pick && s.label === r.pick.label;
    return `<tr${pick ? ' style="font-weight:700"' : ''}><td>${s.label}${pick ? ' ✓' : ''}</td><td class="num">${num(dIn, 4)} in (${num(dIn * 25.4, 2)} mm)</td><td class="num">${num(s.cmil, 0)} cmil (${num(s.cmil * 0.000506707, 2)} mm²)</td><td class="num">${num(s.ohmsPer1000, 4)}</td><td class="num">${num(s.vd, 2)} V (${num(s.pct, 2)}%)${ok ? '' : ' <span class="muted">over</span>'}</td></tr>`;
  }).join('');
}
$('#wg-form').addEventListener('input', debounce(run)); $('#wg-form').addEventListener('change', run); run();
