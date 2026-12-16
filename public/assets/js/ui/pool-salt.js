import { poolSalt } from '../calc/home.js';
import { readNum, $, debounce, num } from './format.js';
const q = new URLSearchParams(location.search).get('gallons'); if (q && Number(q) > 0) $('#ps-gal').value = q;
function run() {
  const gal = readNum('ps-gal', { min: 1 }), cur = readNum('ps-cur', { min: 0, max: 10000 }), tgt = readNum('ps-tgt', { min: 1, max: 10000 }), bag = Number($('#ps-bag').value);
  const err = $('#ps-err');
  if ([gal, cur, tgt].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = poolSalt({ gallons: gal, current: cur, target: tgt, bagLb: bag }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const st = $('#ps-note');
  if (r.delta <= 0) {
    $('#ps-out').textContent = '0 lb';
    st.hidden = false; st.className = 'status warn';
    st.textContent = r.delta === 0 ? 'Your salt level is already at the target.' : `Salt is ${num(-r.delta)} ppm above target. Salt does not evaporate: to lower it, replace about ${num(r.drainFraction * 100, 0)}% of the water (${num(r.drainGallons, 0)} gallons) with fresh water.`;
    $('#ps-kv').innerHTML = '';
    return;
  }
  st.hidden = true;
  $('#ps-out').textContent = `${num(r.lb, 0)} lb`;
  $('#ps-kv').innerHTML = [['Salt to add', `${num(r.lb, 1)} lb · ${num(r.kg, 1)} kg`], [`${bag} lb bags`, num(r.bags)], ['Raise', `${num(r.delta)} ppm`]]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#ps-form').addEventListener('input', debounce(run)); $('#ps-form').addEventListener('change', run); run();
