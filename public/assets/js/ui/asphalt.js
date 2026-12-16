import { asphalt } from '../calc/construction.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const L = readNum('as-len', { min: 0 }), W = readNum('as-wid', { min: 0 }), T = readNum('as-thick', { min: 0, max: 24 });
  const dens = readNum('as-dens', { min: 100, max: 170 }), waste = readNum('as-waste', { min: 0, max: 50 }), price = readNum('as-price', { min: 0, required: false });
  const err = $('#as-err');
  if ([L, W, T, dens, waste, price].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = asphalt({ length: L, width: W, thicknessIn: T, density: dens, wastePct: waste, pricePerTon: price }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#as-out').textContent = `${num(r.tons, 2)} tons`;
  const rows = [['Weight', `${num(r.lb, 0)} lb · ${num(r.tonnes, 2)} metric tonnes`], ['Compacted volume', `${num(r.ft3, 1)} ft³ · ${num(r.yd3, 2)} yd³`],
    ['Area', `${num(r.areaFt2, 0)} sq ft · ${num(r.areaFt2 / 9, 1)} sq yd`], ['Spread rate at this density', `${num(r.lbPerYd2PerIn, 1)} lb per sq yd per inch`]];
  if (r.cost != null) rows.push(['Material cost', `$${num(r.cost, 2)}`]);
  $('#as-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#as-form').addEventListener('input', debounce(run)); $('#as-form').addEventListener('change', run); run();
