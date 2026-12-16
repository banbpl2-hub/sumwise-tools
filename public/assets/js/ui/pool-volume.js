import { poolVolume } from '../calc/home.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
function run() {
  const shape = radio('pv-shape');
  $$('[data-shape]').forEach((el) => { el.hidden = !el.dataset.shape.split(' ').includes(shape); });
  const g = (id, req) => readNum(id, { min: 0, required: req });
  const v = { length: g('pv-len', shape !== 'round'), width: g('pv-wid', shape === 'rect' || shape === 'oval'), diameter: g('pv-dia', shape === 'round'),
    widthA: g('pv-wa', shape === 'kidney'), widthB: g('pv-wb', shape === 'kidney'), shallow: g('pv-sh', true), deep: shape === 'round' ? null : g('pv-dp', false) };
  const err = $('#pv-err');
  if (Object.values(v).some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = poolVolume({ shape, ...v }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#pv-out').textContent = `${num(r.gallons, 0)} gal`;
  $('#pv-kv').innerHTML = [['Liters', num(r.liters, 0)], ['Cubic meters', num(r.m3, 1)], ['Cubic feet', num(r.ft3, 0)], ['Surface area', `${num(r.area, 0)} sq ft`], ['Average depth', `${num(r.avgDepth, 2)} ft`]]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
  $('#pv-salt').href = `/pool-salt-calculator?gallons=${Math.round(r.gallons)}`;
}
$('#pv-form').addEventListener('input', debounce(run)); $('#pv-form').addEventListener('change', run); run();
