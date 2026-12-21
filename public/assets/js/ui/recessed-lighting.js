import { recessedLights, ROOM_FC } from '../calc/batch5.js';
import { readNum, $, debounce, num } from './format.js';
const ft = (x) => { const f = Math.floor(x + 1e-9), i = Math.round((x - f) * 12); return i === 12 ? `${f + 1} ft` : i ? `${f} ft ${i} in` : `${f} ft`; };
function run() {
  const err = $('#rl-err');
  const L = readNum('rl-len', { min: 1 }), W = readNum('rl-wid', { min: 1 }), H = readNum('rl-ceil', { min: 6, max: 30 });
  const fc = readNum('rl-fc', { min: 1, max: 200 }), lm = readNum('rl-lm', { min: 50 }), sp = readNum('rl-sp', { min: 1, max: 15, required: false });
  if ([L, W, H, fc, lm, sp].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = recessedLights({ lengthFt: L, widthFt: W, ceilingFt: H, fc, lumensPerLight: lm, spacingFt: sp }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const room = ROOM_FC[$('#rl-room').value];
  $('#rl-out').textContent = `${r.gridCount} lights`;
  $('#rl-sub').textContent = `${r.cols} along the ${num(L, 1)} ft side × ${r.rows} along the ${num(W, 1)} ft side`;
  $('#rl-kv').innerHTML = [
    ['Spacing target', `${num(r.spacingTarget, 1)} ft${sp ? ' (custom)' : ' (ceiling ÷ 2)'}`],
    ['Actual spacing', `${ft(r.spacingX)} × ${ft(r.spacingY)}`],
    ['Outer lights from walls', `${ft(r.wallX)} and ${ft(r.wallY)}`],
    ['Room area', `${num(r.area, 1)} sq ft`],
    ['Lumens for the target light level', `${num(r.lumens)} lm`],
    ['Lumens per light for this layout', `${num(r.lumensNeededEach)} lm`],
    [`Lights needed at ${num(lm)} lm each`, num(r.lumenCount)],
    [`Light level with ${r.gridCount} × ${num(lm)} lm`, `${num(r.gridFc, 1)} fc`],
  ].map(([k, x]) => `<dt>${k}</dt><dd>${x}</dd>`).join('');
  const lo = room.lo, hi = room.hi;
  let note;
  if (r.gridFc > hi * 1.25) note = `With ${num(lm)}-lumen lights this layout is brighter than the ${lo}–${hi} fc suggested for this room. Use lower-output lights (about ${num(r.lumensNeededEach)} lm), add dimmers, or space fewer lights further apart.`;
  else if (r.gridFc < lo) note = `This layout falls below the ${lo}–${hi} fc suggested for this room. Use brighter lights (about ${num(r.lumensNeededEach)} lm each) or add more.`;
  else note = `This layout lands within or near the ${lo}–${hi} fc suggested for this room.`;
  $('#rl-note').textContent = note;
}
$('#rl-room').addEventListener('change', () => { const r = ROOM_FC[$('#rl-room').value]; $('#rl-fc').value = (r.lo + r.hi) / 2; run(); });
$('#rl-form').addEventListener('input', debounce(run)); $('#rl-form').addEventListener('change', run); run();
