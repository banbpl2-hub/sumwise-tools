import { asphaltMixTonnes, bitumenInMix, sprayedBitumen } from '../calc/construction.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
function run() {
  const mode = radio('bt-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  const err = $('#bt-err'); let rows, big;
  try {
    if (mode === 'mix') {
      const A = readNum('bt-area', { min: 0 }), T = readNum('bt-thick', { min: 0 }), D = readNum('bt-dens', { min: 1.5, max: 3 }), P = readNum('bt-pct', { min: 0, max: 20 });
      if ([A, T, D, P].some(Number.isNaN)) throw new Error('Please check the highlighted fields.');
      const m = asphaltMixTonnes({ areaM2: A, thicknessMm: T, densityTm3: D }); const b = bitumenInMix({ mixTonnes: m.tonnes, binderPct: P });
      big = `${num(b.tonnes, 2)} t`;
      rows = [['Bitumen', `${num(b.kg, 0)} kg`], ['Asphalt mix', `${num(m.tonnes, 2)} tonnes`], ['Compacted volume', `${num(m.m3, 2)} m³`], ['Aggregate and filler', `${num(m.tonnes - b.tonnes, 2)} tonnes`]];
    } else {
      const A = readNum('bt-sarea', { min: 0 }), R = readNum('bt-rate', { min: 0, max: 5 }), D = readNum('bt-sdens', { min: 0.8, max: 1.2 });
      if ([A, R, D].some(Number.isNaN)) throw new Error('Please check the highlighted fields.');
      const s = sprayedBitumen({ areaM2: A, rateLm2: R, densityKgL: D });
      big = `${num(s.litres, 0)} L`;
      rows = [['Mass', `${num(s.kg, 0)} kg`], ['200-litre drums', num(Math.ceil(s.litres / 200 - 1e-9))], ['US gallons', num(s.litres / 3.785411784, 0)]];
    }
  } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#bt-out').textContent = big;
  $('#bt-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#bt-form').addEventListener('input', debounce(run)); $('#bt-form').addEventListener('change', run); run();
