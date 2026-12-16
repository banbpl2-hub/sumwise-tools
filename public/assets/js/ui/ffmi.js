import { ffmi } from '../calc/health.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
const band = (v) => v < 18 ? 'Below average' : v < 20 ? 'Average' : v < 22 ? 'Above average' : v < 23 ? 'Excellent' : v < 26 ? 'Very high' : 'Beyond the levels seen in non-users in the 1995 study';
function run() {
  const units = radio('ff-units');
  $$('[data-units]').forEach((el) => { el.hidden = el.dataset.units !== units; });
  let w, h; const bf = readNum('ff-bf', { min: 2, max: 60 }); const err = $('#ff-err');
  if (units === 'us') { const lb = readNum('ff-lb', { min: 1 }), ft = readNum('ff-ft', { min: 3, max: 8 }), inch = readNum('ff-in', { min: 0, max: 11.99, required: false }) ?? 0;
    w = lb * 0.45359237; h = (ft * 12 + inch) * 0.0254; if ([lb, ft, inch].some(Number.isNaN)) w = NaN; }
  else { w = readNum('ff-kg', { min: 1 }); h = readNum('ff-cm', { min: 100, max: 250 }) / 100; }
  if ([w, h, bf].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = ffmi({ weightKg: w, heightM: h, bodyFatPct: bf }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#ff-out').textContent = num(r.normalized, 1);
  $('#ff-band').textContent = `${band(r.normalized)} (reference bands for men, explained below).`;
  const lb = (kg) => `${num(kg, 1)} kg · ${num(kg / 0.45359237, 1)} lb`;
  $('#ff-kv').innerHTML = [['FFMI (not height-adjusted)', num(r.ffmi, 2)], ['Normalized FFMI', num(r.normalized, 2)], ['Fat-free mass', lb(r.ffm)], ['Fat mass', lb(r.fatMass)]]
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#ff-form').addEventListener('input', debounce(run)); $('#ff-form').addEventListener('change', run); run();
