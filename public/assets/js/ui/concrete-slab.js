import { concreteSlab } from '../calc/construction2.js';
import { readNum, $, debounce, num } from './format.js';
const money = (v) => v == null ? '—' : `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
function run() {
  const L = readNum('cs-len', { min: 0 }), W = readNum('cs-wid', { min: 0 }), T = readNum('cs-thick', { min: 0, max: 24 }), waste = readNum('cs-waste', { min: 0, max: 50 });
  const py = readNum('cs-py', { min: 0, required: false }), ex = readNum('cs-ex', { min: 0, required: false }), bag = Number($('#cs-bag').value), pb = readNum('cs-pb', { min: 0, required: false });
  const err = $('#cs-err');
  if ([L, W, T, waste, py, ex, pb].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = concreteSlab({ length: L, width: W, thicknessIn: T, wastePct: waste, pricePerYd3: py, extrasPerFt2: ex || 0, bagLb: bag, pricePerBag: pb }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const best = r.totalReadyMix ?? r.totalBagged;
  $('#cs-out').textContent = best != null ? money(best) : `${num(r.yd3, 2)} yd³`;
  $('#cs-lbl').textContent = best != null ? (r.totalReadyMix != null ? 'Estimated cost (ready-mix)' : 'Estimated cost (bagged)') : 'Concrete needed';
  const rows = [['Slab area', `${num(r.area, 0)} sq ft`], ['Concrete with waste', `${num(r.yd3, 2)} yd³ · ${num(r.ft3, 1)} ft³`], [`${bag} lb bags`, num(r.bags)]];
  if (r.readyMix != null) rows.push(['Ready-mix concrete', money(r.readyMix)]);
  if (r.bagged != null) rows.push(['Bagged concrete', money(r.bagged)]);
  if (r.extras) rows.push(['Other costs per sq ft', money(r.extras)]);
  if (r.totalReadyMix != null && r.totalBagged != null) rows.push(['Total, ready-mix vs bagged', `${money(r.totalReadyMix)} vs ${money(r.totalBagged)}`]);
  $('#cs-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#cs-form').addEventListener('input', debounce(run)); $('#cs-form').addEventListener('change', run); run();
