import { rafter, feetInches } from '../calc/batch4.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const err = $('#rf-err');
  const ft = readNum('rf-span-ft', { min: 0 }), inch = readNum('rf-span-in', { min: 0, max: 11.99, required: false }) ?? 0;
  const pitch = readNum('rf-pitch', { min: 0.5, max: 24 }), oh = readNum('rf-oh', { min: 0, required: false }) ?? 0, ridge = readNum('rf-ridge', { min: 0, required: false }) ?? 0;
  if ([ft, inch, pitch, oh, ridge].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = rafter({ spanIn: ft * 12 + inch, pitch, overhangIn: oh, ridgeIn: ridge }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#rf-out').textContent = feetInches(r.total);
  $('#rf-sub').textContent = `${num(r.total, 2)} in · buy ${Math.ceil(r.total / 24) * 2}-ft stock or longer`;
  $('#rf-kv').innerHTML = [['Run (level)', `${num(r.run, 2)} in`], ['Rafter, wall to ridge', `${feetInches(r.main)} (${num(r.main, 2)} in)`], ['Tail for overhang', `${num(r.tail, 2)} in`], ['Rise to ridge', `${num(r.rise, 2)} in`], ['Roof angle', `${num(r.angle, 2)}°`], ['Length per foot of run', `${num(r.factor * 12, 2)} in`]]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#rf-form').addEventListener('input', debounce(run)); $('#rf-form').addEventListener('change', run); run();
