import { rebarGrid } from '../calc/batch4.js';
import { readNum, $, debounce, num } from './format.js';
function run() {
  const err = $('#rb-err');
  const v = ['rb-len', 'rb-wid', 'rb-sp', 'rb-cov', 'rb-stock', 'rb-waste'].map((id, i) => readNum(id, { min: i === 2 ? 4 : 0, max: i === 5 ? 100 : Infinity, required: i < 3 }) ?? (i === 4 ? 20 : 0));
  if (v.some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  const [lengthFt, widthFt, spacingIn, coverIn, stockFt, wastePct] = v;
  let r; try { r = rebarGrid({ lengthFt, widthFt, spacingIn, coverIn, size: +$('#rb-size').value, stockFt: stockFt || 20, wastePct }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#rb-out').textContent = `${num(r.total, 0)} ft`;
  $('#rb-sub').textContent = `${num(r.sticks)} bars of ${num(stockFt || 20)} ft · about ${num(r.weight, 0)} lb`;
  $('#rb-kv').innerHTML = [['Bars running lengthwise', `${r.barsLong} × ${num(r.lenLong, 2)} ft`], ['Bars running widthwise', `${r.barsShort} × ${num(r.lenShort, 2)} ft`], ['Length before laps and waste', `${num(r.net, 1)} ft`], ['Total with laps and waste', `${num(r.total, 1)} ft`], ['Stock bars to buy', num(r.sticks)], ['Weight per foot', `${r.perFoot} lb`], ['Total weight', `${num(r.weight, 0)} lb (${num(r.weight / 2000, 2)} tons)`]]
    .map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
}
$('#rb-form').addEventListener('input', debounce(run)); $('#rb-form').addEventListener('change', run); run();
