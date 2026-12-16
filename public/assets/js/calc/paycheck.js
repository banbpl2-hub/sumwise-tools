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
  if (s.type === 'utah') {
    const k = opts.status === 'mfj' ? 'married' : 'single';
    const allowance = Math.max(0, s.allowance[k] - Math.max(0, wages - s.threshold[k]) * s.phaseoutRate);
    return Math.max(0, wages * s.rate - allowance);
  }
  return 0;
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
  const stateAnnual = state ? stateIncomeTax(state, incomeWages, { status, federal: fedWithheldAnnual, ...stateOpts }) : 0;
  const localAnnual = (stateOpts.localRate || 0) / 100 * annualGross; // e.g. Alabama city occupational tax on gross wages
  const per = {
    gross: round2(gross),
    federal: round2(fedAnnual / periods + extraWithholding),
    socialSecurity: round2(ss / periods),
    medicare: round2(medicare / periods),
    state: round2(stateAnnual / periods),
    local: round2(localAnnual / periods),
    retirement: round2(retirement), health: round2(health), postTax: round2(postTax),
  };
  per.totalTaxes = round2(per.federal + per.socialSecurity + per.medicare + per.state + per.local);
  per.net = round2(per.gross - per.totalTaxes - per.retirement - per.health - per.postTax);
  return {
    taxYear: TAX_YEAR, periods, per,
    annual: { gross: annualGross, federal: fedAnnual + extraWithholding * periods, socialSecurity: ss, medicare, state: stateAnnual, local: localAnnual,
      net: per.net * periods, incomeWages, ficaWages },
    effectiveRate: annualGross > 0 ? (per.totalTaxes * periods) / annualGross : 0,
  };
}
