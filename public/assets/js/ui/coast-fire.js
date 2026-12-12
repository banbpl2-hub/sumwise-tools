import { coastFire } from '../calc/coast-fire.js';
import { money, pct, readNum, setText, $, $$, debounce } from './format.js';
import { lineChart } from './chart.js';

const ids = ['cf-cur', 'cf-swr', 'cf-age', 'cf-ret', 'cf-port', 'cf-contrib', 'cf-ret-rate', 'cf-inf', 'cf-exp', 'cf-target'];
const short = (v, c) => money(v >= 1e6 ? v : v, c).replace(/\.00$/, '');
const compact = (v, c) => new Intl.NumberFormat('en', { style: 'currency', currency: c, notation: 'compact', maximumFractionDigits: 1 }).format(v);

// Restore inputs from a shared link (?age=30&...)
const params = new URLSearchParams(location.search);
ids.forEach((id) => { const k = id.slice(3); if (params.has(k)) document.getElementById(id).value = params.get(k); });

function run() {
  const c = $('#cf-cur').value;
  $$('.cur').forEach((el) => { el.textContent = c === 'GBP' ? '£' : c === 'EUR' ? '€' : '$'; });
  const age = readNum('cf-age', { min: 16, max: 90 });
  const ret = readNum('cf-ret', { min: 17, max: 100 });
  const inputs = {
    currentAge: age, retireAge: ret,
    portfolio: readNum('cf-port', { min: 0 }),
    annualContribution: readNum('cf-contrib', { min: 0, required: false }) || 0,
    nominalReturn: readNum('cf-ret-rate', { min: -5, max: 20 }) / 100,
    inflation: readNum('cf-inf', { min: 0, max: 15 }) / 100,
    annualExpenses: readNum('cf-exp', { min: 0 }),
    withdrawalRate: readNum('cf-swr', { min: 1, max: 10 }) / 100,
    targetOverride: readNum('cf-target', { min: 0, required: false }) || 0,
  };
  const err = $('#cf-err');
  if (Object.values(inputs).some((v) => Number.isNaN(v))) { err.textContent = 'Please check the highlighted fields.'; return; }
  if (!(ret > age)) { err.textContent = 'Retirement age must be greater than your current age.'; document.getElementById('cf-ret').setAttribute('aria-invalid', 'true'); return; }
  err.textContent = '';
  const r = coastFire(inputs);
  setText('cf-coast', money(r.coastNumber, c));
  setText('cf-fire', money(r.fireNumber, c));
  setText('cf-years', `${r.years} years`);
  setText('cf-proj', money(r.projected, c));
  setText('cf-proj0', money(r.projectedNoContrib, c));
  setText('cf-gap', r.lumpSumGap > 0 ? money(r.lumpSumGap, c) : 'None');
  setText('cf-need', money(r.requiredContribution, c) + ' / yr');
  setText('cf-coastage', r.reached ? 'Now' : r.coastAge ? `Age ${r.coastAge}` : 'Not before retirement');
  setText('cf-real', pct(r.realReturn));
  const st = $('#cf-status');
  if (r.reached) {
    st.className = 'status good';
    st.textContent = `You have reached Coast FIRE. Your ${money(inputs.portfolio, c)} is expected to grow to ${money(r.projectedNoContrib, c)} by age ${ret} with no further contributions.`;
  } else {
    st.className = 'status warn';
    st.textContent = r.coastAge
      ? `Not yet. At your current saving rate you could stop contributing at age ${r.coastAge}.`
      : `Not yet. At your current saving rate you would not reach Coast FIRE before ${ret}. Saving ${money(r.requiredContribution, c)} a year would reach your FIRE number on time.`;
  }
  $('#cf-chart').innerHTML = lineChart({
    title: 'Coast FIRE projection by age',
    series: [
      { name: 'Coast FIRE number', color: '#b4761c', points: r.rows.map((x) => [x.age, x.coastAtAge]), dash: true },
      { name: 'Portfolio with contributions', color: '#0f5c4d', points: r.rows.map((x) => [x.age, x.withContrib]) },
      { name: 'Portfolio if you stop today', color: '#8a94a0', points: r.rows.map((x) => [x.age, x.noContrib]) },
    ],
    xLabel: 'Age', yFormat: (v) => compact(v, c),
  });
  $('#cf-table').innerHTML = `<table><thead><tr><th>Age</th><th class="num">Coast number</th><th class="num">With contributions</th><th class="num">If you stop today</th></tr></thead><tbody>${
    r.rows.map((x) => `<tr><td>${x.age}</td><td class="num">${short(x.coastAtAge, c)}</td><td class="num">${short(x.withContrib, c)}</td><td class="num">${short(x.noContrib, c)}</td></tr>`).join('')}</tbody></table>`;
}

const deb = debounce(run);
ids.forEach((id) => document.getElementById(id).addEventListener('input', deb));
$('#cf-share').addEventListener('click', async () => {
  const q = new URLSearchParams(); ids.forEach((id) => { const v = document.getElementById(id).value; if (v !== '') q.set(id.slice(3), v); });
  const url = `${location.origin}${location.pathname}?${q}`;
  try { await navigator.clipboard.writeText(url); $('#cf-share').textContent = 'Link copied'; } catch { prompt('Copy this link:', url); }
  setTimeout(() => { $('#cf-share').textContent = 'Copy link to these numbers'; }, 2000);
});
run();
