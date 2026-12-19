import { leadScore } from '../calc/batch3.js';
import { readNum, $, $$, debounce, num } from './format.js';
function run() {
  const err = $('#ls-err');
  const items = $$('[data-rule]').map((row) => ({ group: row.dataset.rule, met: row.querySelector('input[type=checkbox]').checked, points: Number(row.querySelector('input[type=number]').value) || 0 }));
  const fitCap = readNum('ls-fitcap', { min: 1, max: 100 }), engagementCap = readNum('ls-engcap', { min: 1, max: 100 }), hot = readNum('ls-hot', { min: 1, max: 100 }), warm = readNum('ls-warm', { min: 0, max: 99 });
  if ([fitCap, engagementCap, hot, warm].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = leadScore({ items, fitCap, engagementCap, hot, warm }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#ls-out').textContent = `${num(r.total)} / 100`;
  $('#ls-sub').textContent = `${r.grade} lead`;
  $('#ls-kv').innerHTML = [['Fit score', `${num(r.fit)} (cap ${num(fitCap)})`], ['Engagement score', `${num(r.engagement)} (cap ${num(engagementCap)})`], ['Total', `${num(r.total)} of 100`], ['Grade', `${r.grade} (hot ≥ ${num(hot)}, warm ≥ ${num(warm)})`]]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#ls-form').addEventListener('input', debounce(run)); $('#ls-form').addEventListener('change', run); run();
