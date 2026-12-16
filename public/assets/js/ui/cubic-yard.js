import { volume } from '../calc/construction.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
function run() {
  const shape = radio('cy-shape');
  $$('[data-shape]').forEach((el) => { el.hidden = el.dataset.shape !== shape; });
  const L = readNum('cy-len', { min: 0, required: shape === 'rect' }), W = readNum('cy-wid', { min: 0, required: shape === 'rect' });
  const D = readNum('cy-dia', { min: 0, required: shape === 'circle' }), depth = readNum('cy-depth', { min: 0 }), q = readNum('cy-qty', { min: 1 });
  const price = readNum('cy-price', { min: 0, required: false });
  const err = $('#cy-err');
  if ([L, W, D, depth, q, price].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = volume({ shape, length: L, width: W, diameter: D, depthIn: depth, quantity: q }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#cy-out').textContent = `${num(r.yd3, 2)} yd³`;
  const rows = [['Cubic feet', `${num(r.ft3, 1)} ft³`], ['Cubic meters', `${num(r.m3, 2)} m³`], ['Area covered', `${num(r.areaFt2, 1)} sq ft`],
    ['Order with 10% extra', `${num(r.yd3 * 1.1, 2)} yd³`]];
  if (price != null) rows.push(['Estimated cost', `$${num(r.yd3 * price, 2)}`]);
  $('#cy-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#cy-form').addEventListener('input', debounce(run)); $('#cy-form').addEventListener('change', run); run();
