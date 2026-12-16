import { roofPitch, pitchFromAngle } from '../calc/construction2.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
function run() {
  const mode = radio('rp-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  const err = $('#rp-err'); let rise, run_ = 12;
  if (mode === 'rise') { rise = readNum('rp-rise', { min: 0, max: 48 }); run_ = readNum('rp-run', { min: 0.01 }); }
  else { const a = readNum('rp-angle', { min: 0, max: 80 }); rise = Number.isNaN(a) ? NaN : pitchFromAngle(a); }
  const fp = readNum('rp-fp', { min: 0, required: false }), waste = readNum('rp-waste', { min: 0, max: 50 });
  if ([rise, run_, fp, waste].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = roofPitch({ rise, run: run_, footprintFt2: fp, wastePct: waste }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#rp-out').textContent = `${num(r.per12, 2)}/12`;
  const rows = [['Angle', `${num(r.angle, 2)}°`], ['Slope as a percentage', `${num(r.percent, 1)}%`], ['Pitch multiplier', num(r.multiplier, 4)]];
  if (r.area != null) rows.push(['Roof surface area', `${num(r.area, 0)} sq ft`], ['Roofing squares', num(r.squares, 2)], [`Squares to order (+${waste}%)`, num(r.orderSquares, 1)]);
  $('#rp-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#rp-form').addEventListener('input', debounce(run)); $('#rp-form').addEventListener('change', run); run();
