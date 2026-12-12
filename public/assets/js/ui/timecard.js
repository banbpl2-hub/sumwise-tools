import { parseTime, shiftMinutes, weekTotals, toDecimal, toHM, fmtClock } from '../calc/timecard.js';
import { money, readNum, radio, $, debounce } from './format.js';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const body = $('#tc-body');

function rowHtml(day, extra = false) {
  const short = DAYS[day].slice(0, 3);
  return `<tr data-day="${day}"${extra ? ' data-extra="1"' : ''}>
    <td class="day">${extra ? `<span class="muted">${short} +</span>` : short}</td>
    <td><input type="time" class="tin" aria-label="${DAYS[day]} clock in"></td>
    <td><input type="time" class="tout" aria-label="${DAYS[day]} clock out"></td>
    <td><input type="number" class="tbrk" min="0" max="720" step="5" inputmode="numeric" aria-label="${DAYS[day]} unpaid break in minutes" placeholder="0"></td>
    <td class="hrs">—</td>
    <td>${extra ? `<button type="button" class="icon-btn del" aria-label="Remove extra ${DAYS[day]} shift">×</button>` : `<button type="button" class="icon-btn add" aria-label="Add another ${DAYS[day]} shift">+</button>`}</td></tr>`;
}
body.innerHTML = DAYS.map((_, d) => rowHtml(d)).join('');

function collect() {
  const h12 = radio('tc-fmt') === '12';
  const perDay = DAYS.map(() => 0);
  const entries = [];
  body.querySelectorAll('tr').forEach((tr) => {
    const d = Number(tr.dataset.day);
    const tin = parseTime(tr.querySelector('.tin').value), tout = parseTime(tr.querySelector('.tout').value);
    const brk = Math.max(0, Number(tr.querySelector('.tbrk').value) || 0);
    const cell = tr.querySelector('.hrs');
    if (tin == null || tout == null) { cell.textContent = '—'; return; }
    const m = shiftMinutes(tin, tout, brk);
    const overnight = tout <= tin;
    cell.textContent = `${toHM(m)} (${toDecimal(m).toFixed(2)})${overnight ? ' ☾' : ''}`;
    cell.title = overnight ? 'Overnight shift' : '';
    perDay[d] += m;
    entries.push({ day: DAYS[d], in: fmtClock(tin, h12), out: fmtClock(tout, h12), brk, minutes: m });
  });
  return { perDay, entries };
}

let last;
function run() {
  const { perDay, entries } = collect();
  const opt = (id, min, max) => { const v = readNum(id, { min, max, required: false }); return v === null || Number.isNaN(v) ? null : v; };
  const rate = opt('tc-rate', 0, 10000) || 0;
  const t = weekTotals(perDay.map((m) => ({ minutes: m })), {
    weeklyOT: opt('tc-wot', 0, 168), dailyOT: opt('tc-dot', 0, 24), dailyDT: opt('tc-ddt', 0, 24),
    rate, otMult: opt('tc-otm', 1, 3) || 1.5, dtMult: opt('tc-dtm', 1, 4) || 2,
  });
  const fmt = (m) => `${toHM(m)} (${toDecimal(m).toFixed(2)})`;
  $('#tc-total').textContent = toHM(t.total);
  $('#tc-total-dec').textContent = `${toDecimal(t.total).toFixed(2)} decimal hours`;
  $('#tc-reg').textContent = fmt(t.reg); $('#tc-ot').textContent = fmt(t.ot); $('#tc-dt').textContent = fmt(t.dt);
  const otm = opt('tc-otm', 1, 3) || 1.5, dtm = opt('tc-dtm', 1, 4) || 2;
  $('#tc-pay').textContent = rate ? money(t.pay, 'USD', 2) : '—';
  $('#tc-regpay').textContent = rate ? money(t.reg / 60 * rate, 'USD', 2) : '—';
  $('#tc-otpay').textContent = rate ? money(t.ot / 60 * rate * otm, 'USD', 2) : '—';
  $('#tc-dtpay').textContent = rate ? money(t.dt / 60 * rate * dtm, 'USD', 2) : '—';
  const name = $('#tc-name').value.trim(), wk = $('#tc-week').value;
  $('#tc-who').textContent = [name, wk && `week of ${wk}`].filter(Boolean).join(' · ');
  last = { t, entries, rate, name, wk };
}

body.addEventListener('click', (e) => {
  const tr = e.target.closest('tr');
  if (e.target.classList.contains('add')) {
    let after = tr; while (after.nextElementSibling && after.nextElementSibling.dataset.extra && after.nextElementSibling.dataset.day === tr.dataset.day) after = after.nextElementSibling;
    after.insertAdjacentHTML('afterend', rowHtml(Number(tr.dataset.day), true));
    after.nextElementSibling.querySelector('.tin').focus();
  }
  if (e.target.classList.contains('del')) { tr.remove(); run(); }
});
$('#tc-fill').addEventListener('click', () => {
  body.querySelectorAll('tr:not([data-extra])').forEach((tr) => {
    if (Number(tr.dataset.day) < 5) { tr.querySelector('.tin').value = '09:00'; tr.querySelector('.tout').value = '17:00'; tr.querySelector('.tbrk').value = '30'; }
  });
  run();
});
$('#tc-clear').addEventListener('click', () => { body.innerHTML = DAYS.map((_, d) => rowHtml(d)).join(''); run(); });
$('#tc-print').addEventListener('click', () => window.print());
$('#tc-csv').addEventListener('click', () => {
  run();
  const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const lines = [['Employee', 'Week starting', 'Day', 'Clock in', 'Clock out', 'Unpaid break (min)', 'Hours (h:mm)', 'Hours (decimal)'].map(q).join(',')];
  last.entries.forEach((e) => lines.push([last.name, last.wk, e.day, e.in, e.out, e.brk, toHM(e.minutes), toDecimal(e.minutes).toFixed(2)].map(q).join(',')));
  lines.push('', ['Regular hours', toDecimal(last.t.reg).toFixed(2)].map(q).join(','), ['Overtime hours', toDecimal(last.t.ot).toFixed(2)].map(q).join(','),
    ['Double-time hours', toDecimal(last.t.dt).toFixed(2)].map(q).join(','), ['Total hours', toDecimal(last.t.total).toFixed(2)].map(q).join(','),
    ['Estimated gross pay', last.rate ? last.t.pay.toFixed(2) : ''].map(q).join(','));
  const blob = new Blob([lines.join('\r\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `time-card${last.wk ? '-' + last.wk : ''}.csv`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
$('#tc-app').addEventListener('input', debounce(run));
$('#tc-app').addEventListener('change', run);
run();
