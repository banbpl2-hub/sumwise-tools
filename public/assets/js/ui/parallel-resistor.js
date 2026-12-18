import { parallel, missingParallel } from '../calc/electrical.js';
import { readNum, $, debounce, num } from './format.js';
const MULT = { 'Ω': 1, 'kΩ': 1e3, 'MΩ': 1e6 };
const rowsEl = () => [...document.querySelectorAll('#pr-rows tr')];
const ohms = (v) => v >= 1e6 ? `${num(v / 1e6, 3)} MΩ` : v >= 1e3 ? `${num(v / 1e3, 3)} kΩ` : `${num(v, v < 10 ? 3 : 2)} Ω`;
const amps = (a) => a >= 1 ? `${num(a, 3)} A` : `${num(a * 1000, 2)} mA`;
const watts = (w) => w >= 1 ? `${num(w, 3)} W` : `${num(w * 1000, 2)} mW`;
function addRow(v = 10, u = 'Ω') {
  const tr = document.createElement('tr');
  tr.innerHTML = `<td data-l="Resistance"><input class="pr-r" type="number" inputmode="decimal" min="0" step="any" value="${v}" aria-label="Resistance"></td>
    <td data-l="Unit"><select class="pr-u" aria-label="Unit">${Object.keys(MULT).map((k) => `<option${k === u ? ' selected' : ''}>${k}</option>`).join('')}</select></td>
    <td class="num pr-i" data-l="Current">—</td><td class="num pr-p" data-l="Power">—</td><td><button type="button" class="icon-btn btn-x" aria-label="Remove resistor">×</button></td>`;
  $('#pr-rows').appendChild(tr);
}
function run() {
  const err = $('#pr-err'), V = readNum('pr-v', { min: 0, required: false }), T = readNum('pr-t', { min: 0, required: false });
  const rs = rowsEl().map((tr) => Number(tr.querySelector('.pr-r').value) * MULT[tr.querySelector('.pr-u').value]);
  if (Number.isNaN(V) || Number.isNaN(T)) { err.textContent = 'Check the voltage and target.'; return; }
  let r; try { r = parallel(rs, { voltage: V || null }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#pr-out').textContent = ohms(r.req);
  rowsEl().forEach((tr, i) => { tr.querySelector('.pr-i').textContent = r.branches ? amps(r.branches[i].current) : '—'; tr.querySelector('.pr-p').textContent = r.branches ? watts(r.branches[i].power) : '—'; });
  const rows = [['Resistors', num(rs.length)], ['Smallest resistor', ohms(Math.min(...rs))], ['Total conductance', `${num(r.conductance * 1000, 4)} mS`], ['Same resistors in series', ohms(r.series)]];
  if (r.current != null) rows.push(['Total current', amps(r.current)], ['Total power', watts(r.power)]);
  if (T) { try { rows.push([`Add in parallel to reach ${ohms(T)}`, ohms(missingParallel({ target: T, known: rs }))]); } catch (e) { rows.push(['Target', e.message]); } }
  $('#pr-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#pr-add').addEventListener('click', () => { addRow(100); run(); });
$('#pr-rows').addEventListener('click', (e) => { if (e.target.closest('.btn-x') && rowsEl().length > 1) { e.target.closest('tr').remove(); run(); } });
$('#pr-form').addEventListener('input', debounce(run)); $('#pr-form').addEventListener('change', run);
addRow(10); addRow(25); addRow(15); run();
