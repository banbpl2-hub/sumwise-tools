import { tankVolume } from '../calc/construction3.js';
import { readNum, $, $$, debounce, num } from './format.js';
function run() {
  const shape = $('#tv-shape').value, unit = $('#tv-unit').value;
  $$('[data-tv]').forEach((el) => { el.hidden = !el.dataset.tv.split(' ').includes(shape); });
  $('#tv-l-label').textContent = shape === 'capsule' ? 'Straight length (without ends)' : 'Length';
  const need = (s) => s.split(' ').includes(shape);
  const d = readNum('tv-d', { min: 0, required: need('horizontal vertical capsule') }), l = readNum('tv-l', { min: 0, required: need('horizontal rect capsule') });
  const w = readNum('tv-w', { min: 0, required: need('rect') }), h = readNum('tv-h', { min: 0, required: need('vertical rect') }), f = readNum('tv-f', { min: 0, required: false });
  const err = $('#tv-err');
  if ([d, l, w, h, f].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = tankVolume({ shape, unit, diameter: d, length: l, width: w, height: h, fill: f }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const main = r.filled || r.total;
  $('#tv-big-l').textContent = r.filled ? 'Liquid in the tank' : 'Total capacity';
  $('#tv-out').textContent = `${num(main.gal, 1)} gal`;
  $('#tv-sub').textContent = r.filled ? `${num(r.pct * 100, 1)}% of the ${num(r.total.gal, 1)} gallon capacity` : '';
  const rows = [['US gallons', num(main.gal, 2)], ['Liters', num(main.l, 1)], ['Cubic feet', num(main.ft3, 2)], ['Cubic meters', num(main.m3, 3)]];
  if (r.filled) rows.push(['Total capacity', `${num(r.total.gal, 1)} gal (${num(r.total.l, 0)} L)`], ['Space left', `${num(r.total.gal - r.filled.gal, 1)} gal`]);
  $('#tv-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#tv-form').addEventListener('input', debounce(run)); $('#tv-form').addEventListener('change', run); run();
