import { apScore } from '../calc/batch3.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const err = $('#ap-err');
  const v = ['ap-mc', 'ap-mct', 'ap-fr', 'ap-frt', 'ap-w', 'ap-c5', 'ap-c4', 'ap-c3', 'ap-c2'].map((id) => readNum(id, { min: 0 }));
  if (v.some(Number.isNaN)) { err.textContent = 'Please fill in every field with a number.'; return; }
  const [mcCorrect, mcTotal, frEarned, frTotal, mcWeight, c5, c4, c3, c2] = v;
  let r; try { r = apScore({ mcCorrect, mcTotal, frEarned, frTotal, mcWeight, cuts: { 5: c5, 4: c4, 3: c3, 2: c2 } }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#ap-out').textContent = String(r.score);
  $('#ap-sub').textContent = `Estimated, from a ${num(r.composite, 1)}% weighted composite and the cut points you set.`;
  const rows = [['Multiple choice', `${num(r.mcPct, 1)}% correct (weight ${num(mcWeight)}%)`], ['Free response', `${num(r.frPct, 1)}% of points (weight ${num(100 - mcWeight)}%)`], ['Weighted composite', `${num(r.composite, 1)}%`]];
  if (r.toNext != null) rows.push([`Gap to the ${r.score + 1} cut point`, `${num(r.toNext, 1)} percentage points`]);
  $('#ap-kv').innerHTML = rows.map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#ap-form').addEventListener('input', debounce(run)); $('#ap-form').addEventListener('change', run); run();
