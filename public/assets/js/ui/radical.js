import { simplifyRadical, formatRadical } from '../calc/batch5.js';
import { readNum, $, debounce } from './format.js';
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const rootSym = (n) => (n === 2 ? '√' : n === 3 ? '∛' : n === 4 ? '∜' : `${n}√`);
const fmt = (x) => (Math.abs(x) >= 1e6 ? x.toPrecision(10) : Number(x.toFixed(10)).toString()).replace('-', '−');
function run() {
  const err = $('#rd-err');
  const c = readNum('rd-c'), n = readNum('rd-n', { min: 2, max: 20 }), r = readNum('rd-r');
  if ([c, n, r].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let s; try { s = simplifyRadical({ radicand: r, index: n, coefficient: c }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const cTxt = c === 1 ? '' : `${c}`.replace('-', '−');
  $('#rd-q').textContent = `${cTxt}${rootSym(n)}${String(r).replace('-', '−')} =`;
  $('#rd-out').textContent = formatRadical(s);
  $('#rd-sub').textContent = s.imaginary ? `≈ ${fmt(s.imagDecimal)}i (not a real number)` : `≈ ${fmt(s.decimal)}${s.exact ? ' (exact)' : ''}`;
  const steps = s.steps.length ? s.steps : ['Nothing can be taken out of the root, so it is already in simplest form.'];
  if (!s.exact && s.steps.length && !s.steps.some((t) => t.includes('comes out')) && !s.imaginary && s.index === n) steps.push('No group of equal factors is large enough to come out, so the radical is already in simplest form.');
  $('#rd-steps').innerHTML = steps.map((t) => `<li>${esc(t)}</li>`).join('');
}
$('#rd-form').addEventListener('input', debounce(run)); $('#rd-form').addEventListener('change', run); run();
