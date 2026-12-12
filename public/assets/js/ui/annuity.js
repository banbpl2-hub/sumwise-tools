import { accumulate, payout, FREQ } from '../calc/annuity.js';
import { money, readNum, radio, setText, $, $$, debounce } from './format.js';
import { lineChart } from './chart.js';

const compact = (v) => new Intl.NumberFormat('en', { style: 'currency', currency: 'USD', notation: 'compact', maximumFractionDigits: 1 }).format(v);
const kv = (rows) => rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');

function run() {
  const mode = radio('an-mode');
  $$('[data-show]').forEach((el) => { el.hidden = el.dataset.show !== mode; });
  setText('an-years-l', mode === 'pay' ? 'Payout length (years)' : 'Number of years');
  setText('an-initial-l', mode === 'pay' ? 'Starting balance or premium' : 'Initial investment');
  const freq = Number($('#an-freq').value);
  const due = radio('an-due') === 'begin';
  const initial = readNum('an-initial', { min: 0 });
  const rate = readNum('an-rate', { min: -5, max: 25 });
  const years = readNum('an-years', { min: 1, max: 60 });
  const err = $('#an-err');
  let r;
  if (mode === 'pay') {
    const defer = readNum('an-defer', { min: 0, max: 50, required: false }) || 0;
    if ([initial, rate, years, defer].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
    if (!(initial > 0)) { err.textContent = 'Enter a starting balance above zero.'; return; }
    err.textContent = '';
    r = payout({ balance: initial, annualRate: rate / 100, freq, years, deferYears: defer, due });
    setText('an-big-l', `${FREQ[freq]} payment`);
    setText('an-big', money(r.payment, 'USD', 2));
    $('#an-kv').innerHTML = kv([
      ['Annuity type', defer > 0 ? `Deferred (${defer} yr wait)` : 'Immediate'],
      ['Present value (amount invested today)', money(initial)],
      ['Balance when payouts start (future value)', money(r.startBalance)],
      ['Number of payments', r.n.toLocaleString()],
      ['Total payments received', money(r.totalPayments)],
      ['Estimated interest earned', money(r.interest)],
    ]);
  } else {
    const pmt = readNum('an-pmt', { min: 0, required: false }) || 0;
    if ([initial, rate, years, pmt].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
    err.textContent = '';
    r = accumulate({ initial, payment: pmt, annualRate: rate / 100, freq, years, due });
    setText('an-big-l', 'Future value');
    setText('an-big', money(r.fv));
    $('#an-kv').innerHTML = kv([
      ['Present value of all deposits', money(r.pv)],
      ['Number of payments', r.n.toLocaleString()],
      ['Total contributions', money(r.totalContrib)],
      ['Estimated interest earned', money(r.interest)],
      ['Rate per period', `${(r.i * 100).toFixed(4)}%`],
    ]);
  }
  $('#an-chart').innerHTML = lineChart({
    title: 'Annuity balance by year', xLabel: 'Year', yFormat: compact,
    series: [{ name: 'Balance', color: '#0f5c4d', points: r.schedule.map((s) => [s.year, s.balance]) },
      ...(mode === 'grow' ? [{ name: 'Money you put in', color: '#b4761c', dash: true, points: r.schedule.map((s) => [s.year, s.contributed]) }] : [])],
  });
  $('#an-table').innerHTML = `<table><thead><tr><th>Year</th><th class="num">Balance</th></tr></thead><tbody>${
    r.schedule.map((s) => `<tr><td>${s.year}</td><td class="num">${money(s.balance)}</td></tr>`).join('')}</tbody></table>`;
}
const deb = debounce(run);
$('#an-form').addEventListener('input', deb);
$('#an-form').addEventListener('change', run);
run();
