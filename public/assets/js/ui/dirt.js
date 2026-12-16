import { dirt } from '../calc/construction.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const L = readNum('dt-len', { min: 0 }), W = readNum('dt-wid', { min: 0 }), D = readNum('dt-depth', { min: 0 });
  const extra = readNum('dt-extra', { min: 0, max: 100 }), dens = readNum('dt-dens', { min: 0.3, max: 2 }), bag = Number($('#dt-bag').value);
  const price = readNum('dt-price', { min: 0, required: false });
  const err = $('#dt-err');
  if ([L, W, D, extra, dens, price].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = dirt({ length: L, width: W, depthIn: D, extraPct: extra, tonsPerYd3: dens, bagFt3: bag }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#dt-out').textContent = `${num(r.orderYd3, 2)} yd³`;
  const rows = [['Exact volume (no extra)', `${num(r.yd3, 2)} yd³ · ${num(r.ft3, 1)} ft³`], ['Volume to order', `${num(r.orderFt3, 1)} ft³ · ${num(r.orderYd3 * 0.764554857984, 2)} m³`],
    ['Estimated weight', `${num(r.tons, 2)} tons (${num(r.tons * 2000, 0)} lb)`], [`Bags of ${bag} ft³`, num(r.bags)]];
  if (price != null) rows.push(['Bulk cost estimate', `$${num(r.orderYd3 * price, 2)}`]);
  $('#dt-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#dt-form').addEventListener('input', debounce(run)); $('#dt-form').addEventListener('change', run); run();
