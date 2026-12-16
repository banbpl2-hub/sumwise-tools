import { boardFeet } from '../calc/construction.js';
import { readNum, $, debounce, num } from './format.js';
const rowsEl = () => [...document.querySelectorAll('#bf-rows tr')];
function addRow(t = 1, w = 6, l = 8, n = 1) {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td data-l="Thickness (in)"><input class="bf-t" type="number" inputmode="decimal" min="0" step="0.25" value="${t}" aria-label="Thickness in inches"></td>
    <td data-l="Width (in)"><input class="bf-w" type="number" inputmode="decimal" min="0" step="0.25" value="${w}" aria-label="Width in inches"></td>
    <td data-l="Length (ft)"><input class="bf-l" type="number" inputmode="decimal" min="0" step="0.5" value="${l}" aria-label="Length in feet"></td>
    <td data-l="Pieces"><input class="bf-n" type="number" inputmode="numeric" min="1" step="1" value="${n}" aria-label="Number of pieces"></td>
    <td class="num bf-each" data-l="Board feet">—</td><td><button type="button" class="icon-btn btn-x" aria-label="Remove row">×</button></td>`;
  $('#bf-rows').appendChild(tr);
}
function run() {
  const price = readNum('bf-price', { min: 0, required: false }); const err = $('#bf-err');
  let total = 0, pieces = 0, bad = Number.isNaN(price);
  for (const tr of rowsEl()) {
    const v = (c) => Number(tr.querySelector(c).value);
    try { const r = boardFeet({ thicknessIn: v('.bf-t'), widthIn: v('.bf-w'), lengthFt: v('.bf-l'), pieces: v('.bf-n') }); total += r.total; pieces += v('.bf-n'); tr.querySelector('.bf-each').textContent = num(r.total, 2); }
    catch { bad = true; tr.querySelector('.bf-each').textContent = '—'; }
  }
  err.textContent = bad ? 'Check the highlighted rows: every size must be above 0 and pieces at least 1.' : '';
  $('#bf-out').textContent = `${num(total, 2)} BF`;
  const rows = [['Pieces', num(pieces)], ['Cubic feet', num(total / 12, 2)], ['Cubic meters', num(total / 12 * 0.0283168466, 3)]];
  if (price != null && !Number.isNaN(price)) rows.push(['Cost', `$${num(total * price, 2)}`]);
  $('#bf-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#bf-add').addEventListener('click', () => { addRow(); run(); });
$('#bf-rows').addEventListener('click', (e) => { if (e.target.closest('.btn-x') && rowsEl().length > 1) { e.target.closest('tr').remove(); run(); } });
$('#bf-form').addEventListener('input', debounce(run));
addRow(1, 6, 8, 4); addRow(2, 4, 10, 2); run();
