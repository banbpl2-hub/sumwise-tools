import { silverValue, coinValue, COINS } from '../calc/silver.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
function run() {
  const mode = radio('ag-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  const spot = readNum('ag-spot', { min: 0, required: false }); const err = $('#ag-err'); let r, rows;
  try {
    if (Number.isNaN(spot)) throw new Error('Please check the silver price.');
    if (mode === 'item') {
      const w = readNum('ag-w', { min: 0 }); if (Number.isNaN(w)) throw new Error('Please check the weight.');
      r = silverValue({ weight: w, unit: $('#ag-unit').value, purity: Number($('#ag-pur').value), spot });
      rows = [['Total weight', `${num(r.grams, 2)} g`], ['Pure silver', `${num(r.pureGrams, 2)} g · ${num(r.pureOzt, 4)} troy oz`]];
    } else {
      const n = readNum('ag-n', { min: 1 }); if (Number.isNaN(n)) throw new Error('Please check the number of coins.');
      r = coinValue({ coin: $('#ag-coin').value, count: n, spot });
      rows = [['Pure silver', `${num(r.ozt, 4)} troy oz · ${num(r.ozt * 31.1034768, 1)} g`], ['Face value', `$${num(r.face, 2)}`]];
      if (r.value != null && r.face) rows.push(['Melt value ÷ face value', `${num(r.value / r.face, 1)}×`]);
    }
  } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#ag-out').textContent = r.value == null ? '—' : `$${num(r.value, 2)}`;
  $('#ag-hint').hidden = r.value != null;
  $('#ag-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#ag-coin').innerHTML = Object.entries(COINS).map(([k, c]) => `<option value="${k}">${c.name}</option>`).join('');
$('#ag-form').addEventListener('input', debounce(run)); $('#ag-form').addEventListener('change', run); run();
