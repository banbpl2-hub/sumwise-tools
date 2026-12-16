import { stone } from '../calc/construction2.js';
import { readNum, $, debounce, num } from './format.js';
$('#st-mat').addEventListener('change', () => { if ($('#st-mat').value) { $('#st-dens').value = $('#st-mat').value; run(); } });
function run() {
  const L = readNum('st-len', { min: 0 }), W = readNum('st-wid', { min: 0 }), D = readNum('st-depth', { min: 0 }), dens = readNum('st-dens', { min: 40, max: 200 });
  const extra = readNum('st-extra', { min: 0, max: 50 }), price = readNum('st-price', { min: 0, required: false }); const err = $('#st-err');
  if ([L, W, D, dens, extra, price].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = stone({ length: L, width: W, depthIn: D, density: dens, extraPct: extra, pricePerTon: price }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#st-out').textContent = `${num(r.tons, 2)} tons`;
  const rows = [['Volume', `${num(r.yd3, 2)} yd³ · ${num(r.ft3, 1)} ft³`], ['Metric tonnes', num(r.tonnes, 2)], ['Weight', `${num(r.tons * 2000, 0)} lb`]];
  if (r.cost != null) rows.push(['Estimated cost', `$${num(r.cost, 2)}`]);
  $('#st-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#st-form').addEventListener('input', debounce(run)); $('#st-form').addEventListener('change', run); run();
