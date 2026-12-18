import { bricks, BRICKS } from '../calc/construction3.js';
import { readNum, $, $$, debounce, num } from './format.js';
function run() {
  const type = $('#br-type').value, custom = type === 'custom';
  $$('[data-br]').forEach((el) => { el.hidden = !custom; });
  const L = readNum('br-len', { min: 0 }), H = readNum('br-ht', { min: 0 }), O = readNum('br-open', { min: 0, required: false }) ?? 0, waste = readNum('br-waste', { min: 0, max: 50 });
  const cl = readNum('br-cl', { min: 0, required: custom }), ch = readNum('br-ch', { min: 0, required: custom }), cj = readNum('br-cj', { min: 0, required: custom });
  const bag = readNum('br-bag', { min: 0, required: false }), price = readNum('br-price', { min: 0, required: false });
  const err = $('#br-err');
  if ([L, H, O, waste, cl, ch, cj, bag, price].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = bricks({ lengthFt: L, heightFt: H, openingsFt2: O, type, custom: custom ? { lengthIn: cl, heightIn: ch, jointIn: cj } : null, wastePct: waste, bagYieldFt3: bag, pricePerBrick: price }); }
  catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#br-out').textContent = `${num(r.order)} bricks`;
  $('#br-sub').textContent = `${num(r.netBricks, 0)} before waste, at ${num(r.perFt2, 2)} bricks per square foot${custom ? ' (custom size, estimate)' : ''}`;
  const rows = [['Wall area', `${num(r.gross, 1)} sq ft`], ['Net area after openings', `${num(r.net, 1)} sq ft`]];
  if (r.mortarFt3 != null) rows.push(['Mortar, net', `${num(r.mortarFt3, 2)} ft³`], ['Mortar with 15% extra', `${num(r.mortarOrderFt3, 2)} ft³`]);
  else rows.push(['Mortar', 'Choose a listed brick size for a mortar estimate']);
  if (r.bags != null) rows.push(['Mortar bags', num(r.bags)]);
  if (r.cost != null) rows.push(['Brick cost', `$${num(r.cost, 2)}`]);
  $('#br-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#br-form').addEventListener('input', debounce(run)); $('#br-form').addEventListener('change', run); run();
