// Paycheck engine: gross pay → take-home pay. Pure functions, annualised
// (the IRS percentage method works on annual amounts, then divides by pay periods).
import { FEDERAL, FICA, STATES, TAX_YEAR } from './rates/2027.js';
export { TAX_YEAR, STATES };

export const FREQUENCIES = { 52: 'Weekly', 26: 'Every two weeks', 24: 'Twice a month', 12: 'Monthly' };
const round2 = (v) => Math.round(v * 100) / 100;

function fromSchedule(rows, amount) {
  let row = rows[0];
  for (const r of rows) if (amount >= r[0]) row = r;
  return row[1] + row[2] * (amount - row[0]);
}

// IRS Pub 15-T Worksheet 1A (annual figures). status: 'single' | 'mfj' | 'hoh'
export function federalIncomeTax({ wages, status = 'single', step2 = false, credits = 0, otherIncome = 0, deductions = 0 }) {
  const line1e = wages + otherIncome;
  const line1g = step2 ? 0 : (status === 'mfj' ? FEDERAL.step1g.mfj : FEDERAL.step1g.other);
  const adjusted = Math.max(0, line1e - (deductions + line1g));
  const tentative = fromSchedule(FEDERAL[step2 ? 'step2' : 'standard'][status], adjusted);
  return Math.max(0, tentative - credits);
}

export function ficaTaxes(ficaWages) {
  const ss = FICA.ssRate * Math.min(Math.max(0, ficaWages), FICA.ssWageBase);
  const medicare = FICA.medicareRate * Math.max(0, ficaWages) + FICA.addlMedicareRate * Math.max(0, ficaWages - FICA.addlMedicareThreshold);
  return { ss, medicare };
}

// opts: virginia { exemptions, ageBlind } · utah { status }
export function stateIncomeTax(stateKey, wages, opts = {}) {
  const s = STATES[stateKey];
  if (!s) return 0;
  if (s.type === 'brackets') {
    const taxable = Math.max(0, wages - (s.standardDeduction + (opts.exemptions || 0) * s.personalExemption + (opts.ageBlind || 0) * s.ageBlindExemption));
    return fromSchedule(s.brackets, taxable);
  }
  if (s.type === 'flat-deduction') { // Georgia
    const std = s.standardDeduction[opts.gaStatus || 'single'];
    return Math.max(0, wages - std - (opts.allowances || 0) * s.allowance) * s.rate;
  }
  if (s.type === 'alabama') {
    const st = opts.alStatus || 'S';
    const [max, upTo, step, cut, floor, floorFrom] = s.standardDeduction[st];
    const gi = Math.round(wages);
    const std = gi <= upTo ? max : gi >= floorFrom ? floor : Math.max(floor, max - cut * Math.ceil((gi - upTo) / step));
    const perDep = s.dependent.find(([lim]) => gi <= lim)[1];
    const taxable = Math.max(0, gi - (std + (opts.federal || 0) + s.personalExemption[st] + (opts.dependents || 0) * perDep));
    return fromSchedule(s.brackets[st === 'M' ? 'married' : 'single'], taxable);
  }
  if (s.type === 'flat-exemption') { // Michigan: (wages − exemption × MI-W4 exemptions) × rate
    return Math.max(0, wages - (opts.miExemptions ?? 1) * s.exemption) * s.rate;
  }
  if (s.type === 'pa') { // Pennsylvania: flat rate on compensation; 401(k) deferrals are NOT excluded, section 125 benefits are
    return Math.max(0, opts.ficaWages ?? wages) * s.rate;
  }
  if (s.type === 'illinois') { // IL-700-T: (wages − Line 1 allowances × basic − Line 2 allowances × additional) × rate
    return Math.max(0, wages - (opts.ilBasic ?? 1) * s.basicAllowance - (opts.ilAdditional || 0) * s.additionalAllowance) * s.rate;
  }
  if (s.type === 'ohio') { // Optional computer formula: TW = annual wages − $650 × IT 4 exemptions, then withholding schedule
    const tw = Math.max(0, wages - (opts.ohExemptions ?? 1) * s.exemption);
    return fromSchedule(s.brackets, tw);
  }
  if (s.type === 'massachusetts') { // Circular M: wages (401(k) not excluded) − FICA (max $2,000) − exemption factor, 5% (+4% surtax)
    const ex = opts.maExemptions ?? 1;
    const factor = ex <= 0 ? 0 : ex === 1 ? s.exemptionOne : s.exemptionPer * ex + s.exemptionBase;
    const taxable = Math.max(0, (opts.ficaWages ?? wages) - Math.min(opts.ficaTax || 0, s.ficaDeductionMax) - factor);
    const tax = taxable * s.rate + Math.max(0, taxable - s.surtaxThreshold) * s.surtaxRate;
    return Math.max(0, tax - (opts.maHoh ? s.hohCredit : 0) - (opts.maBlind || 0) * s.blindCredit);
  }
  if (s.type === 'nj') { // NJ-WT percentage method: (NJ wages − $1,000 × NJ-W4 allowances) → rate table A–E
    // NJ excludes 401(k) deferrals but generally not section 125 benefits, so add those back to income-tax wages.
    const njWages = wages + Math.max(0, (opts.annualGross ?? wages) - (opts.ficaWages ?? wages));
    const table = opts.njTable || (['mfj', 'hoh'].includes(opts.status) ? 'B' : 'A');
    const taxable = Math.max(0, njWages - (opts.njAllowances ?? 1) * s.allowance);
    return fromSchedule(s.tables[table] || s.tables.A, taxable);
  }
  if (s.type === 'utah') {
    const k = opts.status === 'mfj' ? 'married' : 'single';
    const allowance = Math.max(0, s.allowance[k] - Math.max(0, wages - s.threshold[k]) * s.phaseoutRate);
    return Math.max(0, wages * s.rate - allowance);
  }
  return 0;
}

// List of employee contributions for a state: [{ key, label, annual }]. `stateOpts.exempt` = { key: true } skips one (e.g. WA Cares exemption).
export function stateContributions(stateKey, ficaWages, opts = {}) {
  const c = stateKey && STATES[stateKey]?.employeeContribution;
  if (!c) return [];
  return [].concat(c).filter((x) => !(opts.exempt && opts.exempt[x.key]))
    .map((x) => ({ key: x.key, label: x.label, annual: x.rate * Math.min(Math.max(0, ficaWages), x.cap ?? Infinity) }));
}

export function grossFromHourly({ rate, hours, overtimeHours = 0, overtimeMultiplier = 1.5 }) {
  return rate * hours + rate * overtimeMultiplier * overtimeHours;
}

// All per-period inputs are per paycheck; returns per-paycheck and annual results.
export function paycheck({
  gross, periods = 26, status = 'single', step2 = false, credits = 0, otherIncome = 0, deductions = 0, extraWithholding = 0,
  retirement = 0, health = 0, postTax = 0, state = null, stateOpts = {},
}) {
  if (!(gross >= 0) || !(periods > 0)) throw new Error('Enter a valid gross pay and pay frequency.');
  if (retirement + health > gross) throw new Error('Pre-tax deductions cannot be more than gross pay.');
  const annualGross = gross * periods;
  const incomeWages = (gross - retirement - health) * periods; // 401(k)/403(b) and section 125 reduce income-tax wages
  const ficaWages = (gross - health) * periods;                 // only section 125 benefits reduce FICA wages
  const fedAnnual = federalIncomeTax({ wages: incomeWages, status, step2, credits, otherIncome, deductions });
  const { ss, medicare } = ficaTaxes(ficaWages);
  const fedWithheldAnnual = fedAnnual + extraWithholding * periods;
  const stateAnnual = state ? stateIncomeTax(state, incomeWages, { status, federal: fedWithheldAnnual, ficaWages, annualGross, ficaTax: ss + medicare, ...stateOpts }) : 0;
  // Local wage taxes (city/occupational/EIT/school district) as a % of gross wages, plus flat yearly local taxes (e.g. PA Local Services Tax).
  const localAnnual = (stateOpts.localRate || 0) / 100 * annualGross + (stateOpts.localRate2 || 0) / 100 * annualGross + (stateOpts.localFlat || 0);
  // Employee-paid state payroll contributions (PA unemployment, MA/WA paid leave, NJ UI/TDI/FLI, WA Cares).
  const contribAnnual = stateContributions(state, ficaWages, stateOpts).reduce((t, c) => t + c.annual, 0);
  const per = {
    gross: round2(gross),
    federal: round2(fedAnnual / periods + extraWithholding),
    socialSecurity: round2(ss / periods),
    medicare: round2(medicare / periods),
    state: round2(stateAnnual / periods),
    local: round2(localAnnual / periods),
    stateOther: round2(contribAnnual / periods),
    retirement: round2(retirement), health: round2(health), postTax: round2(postTax),
  };
  per.totalTaxes = round2(per.federal + per.socialSecurity + per.medicare + per.state + per.local + per.stateOther);
  per.net = round2(per.gross - per.totalTaxes - per.retirement - per.health - per.postTax);
  return {
    taxYear: TAX_YEAR, periods, per,
    annual: { gross: annualGross, federal: fedAnnual + extraWithholding * periods, socialSecurity: ss, medicare, state: stateAnnual, local: localAnnual, stateOther: contribAnnual,
      net: per.net * periods, incomeWages, ficaWages },
    effectiveRate: annualGross > 0 ? (per.totalTaxes * periods) / annualGross : 0,
  };
}
