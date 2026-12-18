import { mulch } from '../calc/mulch.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
function run() {
  const shape = radio('ml-shape');
  $$('[data-shape]').forEach((el) => { el.hidden = !el.dataset.shape.split(' ').includes(shape); });
  const need = (s) => s.split(' ').includes(shape);
  const L = readNum('ml-len', { min: 0, required: need('rect') }), W = readNum('ml-wid', { min: 0, required: need('rect') });
  const D = readNum('ml-dia', { min: 0, required: need('circle ring') }), d = readNum('ml-inner', { min: 0, required: false });
  const A = readNum('ml-area', { min: 0, required: need('area') });
  const depth = readNum('ml-depth', { min: 0 }), existing = readNum('ml-exist', { min: 0, required: false }), q = readNum('ml-qty', { min: 1 });
  const bagSel = $('#ml-bag').value; $('#ml-bag-custom-f').hidden = bagSel !== 'custom';
  const bag = bagSel === 'custom' ? readNum('ml-bag-custom', { min: 0 }) : Number(bagSel);
  const pBag = readNum('ml-pbag', { min: 0, required: false }), pYd = readNum('ml-pyd', { min: 0, required: false }), fee = readNum('ml-fee', { min: 0, required: false });
  const err = $('#ml-err');
  if ([L, W, D, d, A, depth, existing, q, bag, pBag, pYd, fee].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r;
  try { r = mulch({ shape, length: L, width: W, diameter: D, innerDiameter: d ?? 0, areaFt2: A, depthIn: depth, existingIn: existing ?? 0, quantity: q, bagFt3: bag, pricePerBag: pBag, pricePerYd3: pYd, deliveryFee: fee ?? 0 }); }
  catch (e) { err.textContent = e.message; return; }
  err.textContent = r.addIn === 0 ? 'Your existing mulch is already at or above that depth, so you need none.' : '';
  $('#ml-out').textContent = `${num(r.yd3, 2)} yd³`;
  const rows = [['Bags', `${num(r.bags)} × ${num(bag, 1)} cu ft`], ['Cubic feet', `${num(r.ft3, 1)} ft³`], ['Area', `${num(r.areaFt2, 1)} sq ft`],
    ['Depth to add', `${num(r.addIn, 2)} in`], ['Order with 10% extra', `${num(r.yd3 * 1.1, 2)} yd³`]];
  if (r.bagCost != null) rows.push(['Cost in bags', `$${num(r.bagCost, 2)}`]);
  if (r.bulkCost != null) rows.push(['Cost in bulk', `$${num(r.bulkCost, 2)}`]);
  $('#ml-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#ml-form').addEventListener('input', debounce(run)); $('#ml-form').addEventListener('change', run); run();
