import { propertyTax, NATIONAL_EFFECTIVE_RATE } from '../calc/property-tax.js';
import { money, pct, readNum, radio, setText, $, debounce } from './format.js';

function run() {
  const type = radio('pt-type');
  setText('pt-rate-suf', type === 'mills' ? 'mills' : '%');
  const inp = {
    marketValue: readNum('pt-value', { min: 1 }),
    assessmentRatio: readNum('pt-ratio', { min: 0, max: 100 }),
    exemptions: readNum('pt-ex', { min: 0, required: false }) || 0,
    rate: readNum('pt-rate', { min: 0, max: type === 'mills' ? 1000 : 100 }),
    rateType: type,
    otherCharges: readNum('pt-other', { min: 0, required: false }) || 0,
  };
  const err = $('#pt-err');
  if ([inp.marketValue, inp.assessmentRatio, inp.rate, inp.exemptions, inp.otherCharges].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  err.textContent = '';
  const r = propertyTax(inp);
  setText('pt-annual', money(r.annual));
  setText('pt-monthly', `≈ ${money(r.monthly)} per month`);
  setText('pt-assessed', money(r.assessed));
  setText('pt-taxable', money(r.taxable));
  setText('pt-mo', money(r.monthly));
  setText('pt-eff', pct(r.effective));
  const c = $('#pt-compare');
  const diff = r.annual - r.nationalTax;
  c.className = `status ${diff > 0 ? 'warn' : 'good'}`;
  c.textContent = Math.abs(diff) < 1
    ? 'Your estimate matches the US average effective rate.'
    : `At the US average effective rate (0.89%), this home would pay about ${money(r.nationalTax)} a year. Your estimate is ${money(Math.abs(diff))} ${diff > 0 ? 'higher' : 'lower'}.`;
  const rates = [0.005, 0.0075, NATIONAL_EFFECTIVE_RATE, 0.0125, 0.015, 0.02];
  $('#pt-sens').innerHTML = `<table><thead><tr><th>Effective rate</th><th class="num">Annual tax</th><th class="num">Monthly</th></tr></thead><tbody>${
    rates.map((x) => `<tr><td>${pct(x)}${x === NATIONAL_EFFECTIVE_RATE ? ' <span class="muted small">(US avg)</span>' : ''}</td><td class="num">${money(inp.marketValue * x)}</td><td class="num">${money(inp.marketValue * x / 12)}</td></tr>`).join('')}
    <tr><th>${pct(r.effective)} (yours)</th><th class="num">${money(r.annual)}</th><th class="num">${money(r.monthly)}</th></tr></tbody></table>`;
}
$('#pt-form').addEventListener('input', debounce(run));
$('#pt-form').addEventListener('change', run);
run();
