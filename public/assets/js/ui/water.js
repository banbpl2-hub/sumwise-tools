import { waterIntake } from '../calc/health.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const group = $('#wt-group').value, min = readNum('wt-min', { min: 0, max: 600 }), rate = Number($('#wt-rate').value); const err = $('#wt-err');
  if (Number.isNaN(min)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = waterIntake({ group, exerciseMin: min, sweatRate: rate }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#wt-out').textContent = `${num(r.drinksTotal, 1)} L`;
  $('#wt-sub').textContent = `About ${num(r.cups, 0)} cups (${num(r.flOz, 0)} fl oz) from water and other drinks.`;
  const rows = [['Total water, all sources (Adequate Intake)', `${num(r.total, 1)} L`], ['Usually supplied by food (~20%)', `${num(r.fromFood, 1)} L`], ['From drinks, on a rest day', `${num(r.drinks, 1)} L`]];
  if (r.exercise) rows.push(['Extra for exercise (sweat estimate)', `+ ${num(r.exercise, 2)} L`]);
  $('#wt-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#wt-form').addEventListener('input', debounce(run)); $('#wt-form').addEventListener('change', run); run();
