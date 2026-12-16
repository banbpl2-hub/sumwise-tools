import { actComposite } from '../calc/act.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const e = readNum('ac-e', { min: 1, max: 36 }), m = readNum('ac-m', { min: 1, max: 36 }), r_ = readNum('ac-r', { min: 1, max: 36 }), s = readNum('ac-s', { min: 1, max: 36, required: false });
  const err = $('#ac-err');
  if ([e, m, r_, s].some(Number.isNaN)) { err.textContent = 'Section scores run from 1 to 36.'; return; }
  let r; try { r = actComposite({ english: Math.round(e), math: Math.round(m), reading: Math.round(r_), science: s == null ? null : Math.round(s) }); } catch (x) { err.textContent = x.message; return; }
  err.textContent = '';
  $('#ac-out').textContent = r.composite;
  const rows = [['Average before rounding', num(r.avg, 2)]];
  if (r.stem != null) rows.push(['STEM score (math + science)', r.stem], ['Old four-section composite, for comparison', r.legacy]);
  $('#ac-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#ac-form').addEventListener('input', debounce(run)); $('#ac-form').addEventListener('change', run); run();
