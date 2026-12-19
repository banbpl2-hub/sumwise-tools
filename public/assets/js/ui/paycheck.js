import { paycheck, grossFromHourly, stateContributions, STATES, TAX_YEAR } from '../calc/paycheck.js';
import { money, pct, readNum, radio, $, $$, debounce } from './format.js';

const COLORS = { net: '#0f5c4d', federal: '#b4761c', fica: '#8a94a0', state: '#5b7fa6', deductions: '#c9c3b3' };

function run() {
  const state = $('#pc-state').value || null;
  const mode = radio('pc-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  $$('[data-state-only]').forEach((el) => { el.hidden = el.dataset.stateOnly !== state; });
  const periods = Number($('#pc-freq').value);
  const opt = (id) => { const v = readNum(id, { min: 0, required: false }); return Number.isNaN(v) ? NaN : (v || 0); };
  let gross;
  if (mode === 'salary') gross = readNum('pc-salary', { min: 0 }) / periods;
  else gross = grossFromHourly({ rate: readNum('pc-rate', { min: 0 }), hours: readNum('pc-hours', { min: 0, max: 400 }), overtimeHours: opt('pc-ot') });
  const inputs = {
    gross, periods, status: $('#pc-status').value, step2: $('#pc-step2').checked,
    credits: opt('pc-credits'), otherIncome: opt('pc-other'), deductions: opt('pc-deduct'), extraWithholding: opt('pc-extra'),
    retirement: opt('pc-401k'), health: opt('pc-health'), postTax: opt('pc-post'),
    state, stateOpts: state === 'virginia' ? { exemptions: opt('pc-va-ex'), ageBlind: opt('pc-va-ab') }
      : state === 'georgia' ? { gaStatus: $('#pc-ga-status').value, allowances: opt('pc-ga-allow') }
      : state === 'alabama' ? { alStatus: $('#pc-al-status').value, dependents: opt('pc-al-deps'), localRate: opt('pc-local') }
      : state === 'michigan' ? { miExemptions: opt('pc-mi-ex'), localRate: opt('pc-mi-city') }
      : state === 'pennsylvania' ? { localRate: opt('pc-pa-eit'), localFlat: opt('pc-pa-lst') }
      : state === 'illinois' ? { ilBasic: opt('pc-il-l1'), ilAdditional: opt('pc-il-l2') }
      : state === 'ohio' ? { ohExemptions: opt('pc-oh-ex'), localRate: opt('pc-oh-city'), localRate2: opt('pc-oh-sd') }
      : state === 'massachusetts' ? { maExemptions: opt('pc-ma-ex'), maBlind: opt('pc-ma-blind'), maHoh: $('#pc-ma-hoh').checked }
      : state === 'newjersey' ? { njAllowances: opt('pc-nj-allow'), njTable: $('#pc-nj-table').value || undefined }
      : state === 'washington' ? { exempt: { wacares: $('#pc-wa-exempt').checked } } : {},
  };
  const err = $('#pc-err');
  if (Object.values(inputs).some((v) => typeof v === 'number' && Number.isNaN(v)) || Object.values(inputs.stateOpts).some((v) => typeof v === 'number' && Number.isNaN(v))) {
    err.textContent = 'Please check the highlighted fields.'; return;
  }
  let r;
  try { r = paycheck(inputs); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  const p = r.per, m2 = (v) => money(v, 'USD', 2);
  $('#pc-net').textContent = m2(p.net);
  $('#pc-sub').textContent = `${money(r.annual.net)} a year · ${pct(r.effectiveRate, 1)} of gross goes to taxes`;
  const rows = [
    ['Gross pay', m2(p.gross)],
    ['Federal income tax', `− ${m2(p.federal)}`],
    ['Social Security (6.2%)', `− ${m2(p.socialSecurity)}`],
    [r.annual.medicare > 0.0145 * r.annual.gross + 0.01 ? 'Medicare (1.45% + 0.9% Additional Medicare Tax over $200k)' : 'Medicare (1.45%)', `− ${m2(p.medicare)}`],
  ];
  if (state) rows.push([`${STATES[state].name} income tax`, STATES[state].type === 'none' ? 'None' : `− ${m2(p.state)}`]);
  if (p.local) rows.push([({ michigan: 'City income tax', pennsylvania: 'Local EIT + Local Services Tax', ohio: 'City + school district tax' })[state] || 'City occupational tax', `− ${m2(p.local)}`]);
  if (p.stateOther) for (const c of stateContributions(state, r.annual.ficaWages, inputs.stateOpts)) if (c.annual > 0) rows.push([c.label, `− ${m2(c.annual / periods)}`]);
  if (p.retirement) rows.push(['401(k) / 403(b)', `− ${m2(p.retirement)}`]);
  if (p.health) rows.push(['Pre-tax benefits', `− ${m2(p.health)}`]);
  if (p.postTax) rows.push(['After-tax deductions', `− ${m2(p.postTax)}`]);
  rows.push(['Take-home pay', `<strong>${m2(p.net)}</strong>`]);
  $('#pc-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const parts = [['net', p.net], ['federal', p.federal], ['fica', p.socialSecurity + p.medicare], ['state', p.state + p.local + (p.stateOther || 0)], ['deductions', p.retirement + p.health + p.postTax]];
  $('#pc-bar').innerHTML = p.gross > 0 ? parts.filter(([, v]) => v > 0).map(([k, v]) => `<span style="width:${(v / p.gross * 100).toFixed(2)}%;background:${COLORS[k]}" title="${k}"></span>`).join('') : '';
  const labels = { net: 'Take-home', federal: 'Federal tax', fica: 'Social Security + Medicare', state: 'State + local tax', deductions: 'Deductions' };
  $('#pc-legend').innerHTML = parts.filter(([, v]) => v > 0).map(([k]) => `<span><i style="background:${COLORS[k]};height:8px;width:8px;border-radius:2px"></i>${labels[k]}</span>`).join('');
  $('#pc-note').textContent = `Estimate for ${TAX_YEAR} using the IRS percentage method${state && STATES[state].type !== 'none' ? ` and ${STATES[state].name}'s withholding formula` : ''}. Social Security is averaged over the year; it stops once wages pass $192,300. Your employer's payroll may differ by a few dollars.`;
}
$('#pc-form').addEventListener('input', debounce(run));
$('#pc-form').addEventListener('change', run);
run();
