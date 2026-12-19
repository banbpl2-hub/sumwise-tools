import { implantation, parseDate } from '../calc/batch3.js';
import { readNum, radio, $, $$, debounce } from './format.js';
const fmt = (t) => new Date(t).toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
const short = (t) => new Date(t).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short', day: 'numeric' });
function run() {
  const mode = radio('im-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  const err = $('#im-err');
  let r;
  try {
    if (mode === 'ovulation') {
      const ov = parseDate($('#im-ov').value); if (ov == null) throw new Error('Enter your ovulation date.');
      r = implantation({ ovulation: ov });
    } else {
      const lmp = parseDate($('#im-lmp').value); const cycle = readNum('im-cycle', { min: 21, max: 45 });
      if (lmp == null) throw new Error('Enter the first day of your last period.');
      if (Number.isNaN(cycle)) throw new Error('Cycle length should be between 21 and 45 days.');
      r = implantation({ lmp, cycle });
    }
  } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#im-out').textContent = `${short(r.likelyStart)} – ${short(r.likelyEnd)}`;
  $('#im-kv').innerHTML = [
    [mode === 'ovulation' ? 'Ovulation (entered)' : 'Estimated ovulation', fmt(r.ovulation)],
    ['Most likely implantation (8–10 days after ovulation)', `${fmt(r.likelyStart)} – ${fmt(r.likelyEnd)}`],
    ['Full possible window (6–12 days)', `${fmt(r.windowStart)} – ${fmt(r.windowEnd)}`],
    ['Expected period', fmt(r.expectedPeriod)],
    ['Most reliable home test from', fmt(r.testFrom)],
  ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
const today = new Date(); const back = new Date(today.getTime() - 14 * 86400000);
const isoLocal = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
if (!$('#im-lmp').value) $('#im-lmp').value = isoLocal(back);
if (!$('#im-ov').value) $('#im-ov').value = isoLocal(today);
$('#im-form').addEventListener('input', debounce(run)); $('#im-form').addEventListener('change', run); run();
