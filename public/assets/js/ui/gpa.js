import { gpa, POINTS } from '../calc/gpa.js';
import { readNum, $, debounce, num } from './format.js';
const opts = Object.keys(POINTS).map((g) => `<option>${g}</option>`).join('');
function addRow(name = '', grade = 'A', level = 'regular', credits = 1) {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><input class="g-name" type="text" value="${name}" placeholder="Class" aria-label="Class name"></td>
    <td><select class="g-grade" aria-label="Grade">${opts}</select></td>
    <td><select class="g-level" aria-label="Class type"><option value="regular">Regular</option><option value="honors">Honors</option><option value="ap">AP / IB</option></select></td>
    <td><input class="g-cr" type="number" inputmode="decimal" min="0" step="0.5" value="${credits}" aria-label="Credits"></td>
    <td><button type="button" class="icon-btn btn-x" aria-label="Remove class">×</button></td>`;
  tr.querySelector('.g-grade').value = grade; tr.querySelector('.g-level').value = level;
  $('#g-rows').appendChild(tr);
}
function run() {
  const err = $('#g-err');
  const courses = [...document.querySelectorAll('#g-rows tr')].map((tr) => ({ grade: tr.querySelector('.g-grade').value, level: tr.querySelector('.g-level').value, credits: Number(tr.querySelector('.g-cr').value) }));
  const hb = readNum('g-hb', { min: 0, max: 1 }), ab = readNum('g-ab', { min: 0, max: 2 });
  const pg = readNum('g-pgpa', { min: 0, max: 5, required: false }), pc = readNum('g-pcr', { min: 0, required: false });
  if ([hb, ab, pg, pc].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = gpa(courses, { honorsBonus: hb, apBonus: ab }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#g-out').textContent = num(r.unweighted, 2);
  $('#g-wout').textContent = num(r.weighted, 2);
  const rows = [['Classes counted', num(courses.filter((c) => c.credits > 0).length)], ['Credits', num(r.credits, 1)], ['Quality points (unweighted)', num(r.qualityPoints, 1)]];
  if (pg != null && pc) {
    const cu = (pg * pc + r.unweighted * r.credits) / (pc + r.credits);
    rows.push(['New cumulative GPA (unweighted, with earlier grades)', num(cu, 2)]);
  }
  $('#g-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#g-add').addEventListener('click', () => { addRow(); run(); });
$('#g-rows').addEventListener('click', (e) => { if (e.target.closest('.btn-x') && document.querySelectorAll('#g-rows tr').length > 1) { e.target.closest('tr').remove(); run(); } });
$('#g-form').addEventListener('input', debounce(run)); $('#g-form').addEventListener('change', run);
[['English 10', 'A-', 'honors'], ['World History', 'B+', 'ap'], ['Chemistry', 'A', 'regular'], ['Algebra II', 'B', 'regular'], ['Spanish II', 'A', 'regular']].forEach((c) => addRow(...c));
run();
