import { linearFeet, linearFeetFromArea } from '../calc/construction3.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
const rowsEl = () => [...document.querySelectorAll('#lf-rows tr')];
const UNITS = [['ft', 'feet'], ['in', 'inches'], ['yd', 'yards'], ['m', 'meters'], ['cm', 'centimeters']];
function addRow(len = 8, unit = 'ft', qty = 1) {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td data-l="Length"><input class="lf-len" type="number" inputmode="decimal" min="0" step="0.25" value="${len}" aria-label="Length"></td>
    <td data-l="Unit"><select class="lf-unit" aria-label="Unit">${UNITS.map(([v, t]) => `<option value="${v}"${v === unit ? ' selected' : ''}>${t}</option>`).join('')}</select></td>
    <td data-l="Quantity"><input class="lf-qty" type="number" inputmode="numeric" min="1" step="1" value="${qty}" aria-label="Quantity"></td>
    <td class="num lf-each" data-l="Linear feet">—</td><td><button type="button" class="icon-btn btn-x" aria-label="Remove row">×</button></td>`;
  $('#lf-rows').appendChild(tr);
}
function run() {
  const mode = radio('lf-mode'); $$('[data-lf]').forEach((el) => { el.hidden = el.dataset.lf !== mode; });
  const price = readNum('lf-price', { min: 0, required: false }), err = $('#lf-err');
  if (Number.isNaN(price)) { err.textContent = 'Check the price.'; return; }
  let rows;
  if (mode === 'pieces') {
    const pieces = []; let bad = false;
    for (const tr of rowsEl()) {
      const p = { length: Number(tr.querySelector('.lf-len').value), unit: tr.querySelector('.lf-unit').value, qty: Number(tr.querySelector('.lf-qty').value) };
      try { tr.querySelector('.lf-each').textContent = num(linearFeet([p]).feet, 2); pieces.push(p); } catch { bad = true; tr.querySelector('.lf-each').textContent = '—'; }
    }
    if (bad || !pieces.length) { err.textContent = 'Each length must be above 0 and each quantity at least 1.'; return; }
    const r = linearFeet(pieces, { pricePerFt: price }); err.textContent = '';
    $('#lf-big-l').textContent = 'Total linear feet'; $('#lf-out').textContent = `${num(r.feet, 2)} ft`;
    rows = [['Pieces', num(pieces.reduce((s, p) => s + p.qty, 0))], ['Inches', num(r.inches, 1)], ['Yards', num(r.yards, 2)], ['Meters', num(r.meters, 2)]];
    if (r.cost != null) rows.push(['Cost', `$${num(r.cost, 2)}`]);
  } else {
    const a = readNum('lf-area', { min: 0 }), c = readNum('lf-cov', { min: 0 }), w = readNum('lf-waste', { min: 0, max: 50 }), b = readNum('lf-blen', { min: 0, required: false });
    if ([a, c, w, b].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
    let r; try { r = linearFeetFromArea({ areaFt2: a, coverageIn: c, wastePct: w, boardLengthFt: b }); } catch (e) { err.textContent = e.message; return; }
    err.textContent = '';
    $('#lf-big-l').textContent = 'Linear feet to cover the area'; $('#lf-out').textContent = `${num(r.feet, 1)} ft`;
    rows = [[`With ${num(w)}% waste`, `${num(r.order, 1)} ft`]];
    if (r.boards != null) rows.push([`Boards ${num(b)} ft long`, num(r.boards)]);
    if (price != null) rows.push(['Cost (with waste)', `$${num(r.order * price, 2)}`]);
  }
  $('#lf-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#lf-add').addEventListener('click', () => { addRow(); run(); });
$('#lf-rows').addEventListener('click', (e) => { if (e.target.closest('.btn-x') && rowsEl().length > 1) { e.target.closest('tr').remove(); run(); } });
$('#lf-form').addEventListener('input', debounce(run)); $('#lf-form').addEventListener('change', run);
addRow(8, 'ft', 12); addRow(10, 'ft', 6); run();
