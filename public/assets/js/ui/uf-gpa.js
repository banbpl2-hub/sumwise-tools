import { ufAdmissionsGpa, ufCollegeGpa, UF_POINTS, HS_POINTS } from '../calc/batch5.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hsOpts = Object.keys(HS_POINTS).map((g) => `<option>${g}</option>`).join('');
const ufOpts = [...Object.keys(UF_POINTS), 'S', 'U', 'W'].map((g) => `<option>${g}</option>`).join('');
const rm = '<td><button type="button" class="icon-btn btn-x" aria-label="Remove">×</button></td>';
function addA(name = '', grade = 'A', level = 'regular', core = true, credits = 1) {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><input class="u-name" type="text" value="${esc(name)}" placeholder="Class" aria-label="Class name"></td>
    <td><select class="u-grade" aria-label="Grade">${hsOpts}</select></td>
    <td><select class="u-level" aria-label="Class type"><option value="regular">Regular</option><option value="honors">Honors / pre-AP, pre-IB, pre-AICE</option><option value="ap">AP / IB / AICE</option><option value="de">Dual enrollment</option></select></td>
    <td><select class="u-core" aria-label="Core subject"><option value="1">Core</option><option value="0">Elective</option></select></td>
    <td><input class="u-cr" type="number" inputmode="decimal" min="0" step="0.5" value="${credits}" aria-label="Credits"></td>${rm}`;
  tr.querySelector('.u-grade').value = grade; tr.querySelector('.u-level').value = level; tr.querySelector('.u-core').value = core ? '1' : '0';
  $('#uf-arows').appendChild(tr);
}
function addC(name = '', grade = 'A', credits = 3) {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td><input class="u-name" type="text" value="${esc(name)}" placeholder="Course" aria-label="Course name"></td>
    <td><select class="u-grade" aria-label="Grade">${ufOpts}</select></td>
    <td><input class="u-cr" type="number" inputmode="decimal" min="0" step="1" value="${credits}" aria-label="Credits"></td>${rm}`;
  tr.querySelector('.u-grade').value = grade;
  $('#uf-crows').appendChild(tr);
}
function run() {
  const err = $('#uf-err'); const mode = radio('uf-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  try {
    if (mode === 'adm') {
      const courses = $$('#uf-arows tr').map((tr) => ({ name: tr.querySelector('.u-name').value, grade: tr.querySelector('.u-grade').value, level: tr.querySelector('.u-level').value, core: tr.querySelector('.u-core').value === '1', credits: Number(tr.querySelector('.u-cr').value) }));
      const r = ufAdmissionsGpa(courses);
      $('#uf-lab').textContent = 'Estimated UF recalculated GPA';
      $('#uf-out').textContent = num(r.gpa, 2);
      $('#uf-sub').textContent = 'Core, weighted, 4.0 scale. Estimate: UF does not publish plus/minus values.';
      const skipped = r.rows.filter((x) => !x.counted && x.credits > 0);
      $('#uf-kv').innerHTML = [['Classes counted', num(r.rows.filter((x) => x.counted).length)], ['Credits counted', num(r.credits, 1)], ['Weighted points', num(r.points, 2)],
        ['Left out (non-AP/IB/AICE electives)', skipped.length ? skipped.map((x) => esc(x.name || 'Unnamed class')).join(', ') : 'None']]
        .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    } else {
      const courses = $$('#uf-crows tr').map((tr) => ({ grade: tr.querySelector('.u-grade').value, credits: Number(tr.querySelector('.u-cr').value) }));
      const pg = readNum('uf-pg', { min: 0, max: 4, required: false }), pc = readNum('uf-pc', { min: 0, required: false });
      if ([pg, pc].some(Number.isNaN)) throw new Error('Please check the highlighted fields.');
      const r = ufCollegeGpa(courses, { priorGpa: pg, priorCredits: pc || 0 });
      $('#uf-lab').textContent = 'Term GPA on the UF scale';
      $('#uf-out').textContent = num(r.gpa, 2);
      $('#uf-sub').textContent = `${num(r.gpa, 4)} unrounded. Your official GPA is the one in ONE.UF.`;
      const rows = [['Graded credits', num(r.credits)], ['Grade points', num(r.points, 2)], ['S/U and W credits (not in GPA)', num(r.excluded)]];
      if (r.cumulative != null) rows.push(['New cumulative UF GPA', num(r.cumulative, 2)]);
      $('#uf-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    }
    err.textContent = '';
  } catch (e) { err.textContent = e.message; }
}
for (const [btn, rows, add] of [['#uf-aadd', '#uf-arows', addA], ['#uf-cadd', '#uf-crows', addC]]) {
  $(btn).addEventListener('click', () => { add(); run(); });
  $(rows).addEventListener('click', (e) => { if (e.target.closest('.btn-x') && $$(`${rows} tr`).length > 1) { e.target.closest('tr').remove(); run(); } });
}
$('#uf-form').addEventListener('input', debounce(run)); $('#uf-form').addEventListener('change', run);
[['English 3 Honors', 'A', 'honors', true], ['Algebra 2', 'B', 'regular', true], ['AP Biology', 'A', 'ap', true], ['AP U.S. History', 'B', 'ap', true], ['Spanish 2', 'A', 'regular', true], ['AP Art History', 'A', 'ap', false], ['Honors Journalism', 'A', 'honors', false], ['Physical Education', 'A', 'regular', false]].forEach((c) => addA(...c));
[['Course 1', 'A', 3], ['Course 2', 'B+', 4], ['Course 3', 'A-', 3], ['Course 4', 'C+', 3], ['Course 5', 'S', 1]].forEach((c) => addC(...c));
run();
