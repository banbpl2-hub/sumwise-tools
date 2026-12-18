import { wheelOffset } from '../calc/auto.js';
import { readNum, $, debounce, num } from './format.js';
const signed = (v, d, u) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${num(Math.abs(v), d)} ${u}`;
function run() {
  const w1 = readNum('wo-w1', { min: 3, max: 20 }), o1 = readNum('wo-o1', { min: -100, max: 100 }), w2 = readNum('wo-w2', { min: 3, max: 20 }), o2 = readNum('wo-o2', { min: -100, max: 100 });
  const err = $('#wo-err');
  if ([w1, o1, w2, o2].some(Number.isNaN)) { err.textContent = 'Rim widths must be 3–20 in and offsets −100 to +100 mm.'; return; }
  const r = wheelOffset({ widthIn: w1, offsetMm: o1, newWidthIn: w2, newOffsetMm: o2 }); err.textContent = '';
  const out = r.outerMm, inn = r.innerMm;
  $('#wo-out').textContent = Math.abs(out) < 0.05 ? 'No change' : `${num(Math.abs(out), 1)} mm ${out > 0 ? 'outward' : 'inward'}`;
  $('#wo-sub').textContent = Math.abs(inn) < 0.05 ? 'The inner edge stays where it is.' : `The inner edge moves ${num(Math.abs(inn), 1)} mm ${inn > 0 ? 'closer to the suspension' : 'away from the suspension'}.`;
  const rows = [['Current backspacing', `${num(r.old.backspacing, 2)} in`], ['New backspacing', `${num(r.new.backspacing, 2)} in`],
    ['Current frontspacing', `${num(r.old.frontspacing, 2)} in`], ['New frontspacing', `${num(r.new.frontspacing, 2)} in`],
    ['Inner edge change', `${signed(inn, 1, 'mm')} (${signed(r.innerIn, 2, 'in')})`], ['Outer edge change', `${signed(out, 1, 'mm')} (${signed(r.outerIn, 2, 'in')})`]];
  $('#wo-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#wo-form').addEventListener('input', debounce(run)); run();
