// Batch 4 calculators: PTO, VA back pay, Texas sales tax, SCHD dividends, rafters, rebar.
import { parseDate } from './batch3.js';
export { parseDate };
const r2 = (x) => Math.round(x * 100) / 100;

// ---------- PTO accrual ----------
// mode: 'year' (hours per year), 'period' (hours per pay period), 'hour' (hours per hour worked)
export function pto({ mode = 'year', amount, periods = 26, hoursPerPeriod = 80, balance = 0, usePerYear = 0, cap = 0, rate = 0, projectPeriods = null }) {
  if (!(amount >= 0)) throw new Error('Enter how much PTO you earn.');
  if (!(periods > 0)) throw new Error('Choose a pay frequency.');
  if (mode === 'hour' && !(hoursPerPeriod > 0)) throw new Error('Enter the hours you work each pay period.');
  const perPeriod = mode === 'year' ? amount / periods : mode === 'period' ? amount : amount * hoursPerPeriod;
  const perYear = perPeriod * periods;
  const perHour = hoursPerPeriod > 0 ? perPeriod / hoursPerPeriod : null;
  const usePerPeriod = usePerYear / periods;
  const n = projectPeriods ?? periods;
  const limit = cap > 0 ? cap : Infinity;
  // Usage comes off first; accrual stops at the cap (a cap never takes away hours already earned).
  let bal = balance;
  for (let i = 1; i <= n; i++) {
    bal = Math.max(0, bal - usePerPeriod);
    if (bal < limit) bal = Math.min(limit, bal + perPeriod);
  }
  const net = perPeriod - usePerPeriod;
  const periodsToCap = cap > 0 ? (balance >= cap ? 0 : net > 0 ? Math.ceil((cap - balance) / net - 1e-9) : null) : null;
  return { perPeriod, perYear, perHour, usePerPeriod, endBalance: bal, periodsToCap, payoutNow: balance * rate, payoutEnd: bal * rate };
}

// ---------- VA disability back pay ----------
// Veteran-alone monthly rates (38 U.S.C. 1114), keyed by the year in which they took effect on December 1.
export const VA_RATES = {
  2022: [165.92, 327.99, 508.05, 731.86, 1041.82, 1319.65, 1663.06, 1933.15, 2172.39, 3621.95],
  2023: [171.23, 338.49, 524.31, 755.28, 1075.16, 1361.88, 1716.28, 1995.01, 2241.91, 3737.85],
  2024: [175.51, 346.95, 537.42, 774.16, 1102.04, 1395.93, 1759.19, 2044.89, 2297.96, 3831.30],
  2025: [180.42, 356.66, 552.47, 795.84, 1132.90, 1435.02, 1808.45, 2102.15, 2362.30, 3938.58],
  2026: [186.92, 369.50, 572.36, 824.49, 1173.68, 1486.68, 1873.55, 2177.83, 2447.34, 4080.37],
};
const FIRST_KEY = 2022, LAST_KEY = 2026;
export const vaRateYear = (y, m) => (m === 12 ? y : y - 1); // m is 1-12
export function vaRate(rating, y, m) {
  const k = vaRateYear(y, m); const t = VA_RATES[k];
  if (!t) return null;
  return t[rating / 10 - 1];
}
// Pays from the first day of the month after the effective date (38 CFR 3.31) through the month before the decision.
export function vaBackPay({ effective, decision, rating, dependents = 0, alreadyPaid = 0 }) {
  if (effective == null || decision == null) throw new Error('Enter the effective date and the decision date.');
  if (![10, 20, 30, 40, 50, 60, 70, 80, 90, 100].includes(rating)) throw new Error('Choose a disability rating.');
  if (dependents > 0 && rating < 30) throw new Error('VA adds dependent amounts only at a combined rating of 30% or higher.');
  const e = new Date(effective), d = new Date(decision);
  if (decision <= effective) throw new Error('The decision date must be after the effective date.');
  let y = e.getUTCFullYear(), m = e.getUTCMonth() + 2; if (m > 12) { m = 1; y++; }
  const endY = d.getUTCMonth() === 0 ? d.getUTCFullYear() - 1 : d.getUTCFullYear();
  const endM = d.getUTCMonth() === 0 ? 12 : d.getUTCMonth();
  const start = { y, m };
  const rows = []; let total = 0, months = 0;
  while (y < endY || (y === endY && m <= endM)) {
    const base = vaRate(rating, y, m);
    if (base == null) {
      const k = vaRateYear(y, m);
      throw new Error(k < FIRST_KEY ? 'This calculator has VA rates from December 2022. For earlier months, use VA’s past-rates tables.' : 'VA has not published rates for months after November 2027 yet.');
    }
    const key = vaRateYear(y, m); const amt = r2(base + dependents);
    const last = rows[rows.length - 1];
    if (last && last.key === key) { last.months++; last.subtotal = r2(last.subtotal + amt); }
    else rows.push({ key, from: { y, m }, monthly: amt, months: 1, subtotal: amt });
    total = r2(total + amt); months++;
    m++; if (m > 12) { m = 1; y++; }
  }
  for (const row of rows) row.to = (() => { const r = { y: row.from.y, m: row.from.m + row.months - 1 }; while (r.m > 12) { r.m -= 12; r.y++; } return r; })();
  return { start, months, rows, total, net: r2(total - alreadyPaid) };
}

// ---------- Texas sales tax ----------
export const TX_STATE = 0.0625, TX_LOCAL_MAX = 0.02;
export function txSalesTax({ amount, local = 0.02, reverse = false }) {
  if (!(amount >= 0)) throw new Error('Enter an amount.');
  if (!(local >= 0)) throw new Error('Enter the local rate.');
  const capped = local > TX_LOCAL_MAX; const loc = Math.min(local, TX_LOCAL_MAX);
  const rate = TX_STATE + loc;
  const price = reverse ? amount / (1 + rate) : amount;
  const stateTax = price * TX_STATE, localTax = price * loc, tax = stateTax + localTax;
  return { price, stateTax, localTax, tax, total: price + tax, rate, local: loc, capped };
}

// ---------- SCHD (dividend ETF) projection ----------
// Quarterly steps. Dividend per share grows `divGrowth` a year, price grows `priceGrowth` a year (both smoothed per quarter).
export function dividendProjection({ initial = 0, price, yieldPct, divGrowth = 0, priceGrowth = 0, monthly = 0, years, drip = true }) {
  if (!(price > 0)) throw new Error('Enter a share price.');
  if (!(yieldPct >= 0 && yieldPct < 0.5)) throw new Error('Enter a dividend yield between 0% and 50%.');
  if (!(years >= 1 && years <= 60)) throw new Error('Years should be between 1 and 60.');
  if (!(initial >= 0 && monthly >= 0) || initial + monthly <= 0) throw new Error('Enter a starting amount or a monthly contribution.');
  const qg = Math.pow(1 + divGrowth, 0.25), qp = Math.pow(1 + priceGrowth, 0.25);
  let p = price, dps = price * yieldPct, shares = initial / price, contributed = initial, divTotal = 0, cash = 0;
  const byYear = [];
  let yearDiv = 0;
  for (let q = 1; q <= years * 4; q++) {
    shares += (monthly * 3) / p; contributed += monthly * 3;
    const div = shares * dps / 4; divTotal += div; yearDiv += div;
    if (drip) shares += div / p; else cash += div;
    p *= qp; dps *= qg;
    if (q % 4 === 0) { byYear.push({ year: q / 4, shares, price: p, value: shares * p + cash, dividends: yearDiv, annualIncome: shares * dps, contributed }); yearDiv = 0; }
  }
  const last = byYear[byYear.length - 1];
  return { byYear, shares, value: shares * p + cash, cash, contributed, dividends: divTotal, annualIncome: last.annualIncome, monthlyIncome: last.annualIncome / 12, yieldOnCost: last.annualIncome / contributed };
}

// ---------- Rafter length (common rafter, gable roof) ----------
export function rafter({ spanIn, pitch, overhangIn = 0, ridgeIn = 1.5 }) {
  if (!(spanIn > 0)) throw new Error('Enter the building span.');
  if (!(pitch > 0 && pitch <= 24)) throw new Error('Enter a pitch between 1 and 24 (inches of rise per 12 of run).');
  const run = spanIn / 2 - ridgeIn / 2;
  if (!(run > 0)) throw new Error('The ridge is wider than the span.');
  const factor = Math.sqrt(1 + (pitch / 12) ** 2);
  const main = run * factor, tail = overhangIn * factor, total = main + tail;
  return { run, rise: run * pitch / 12, factor, main, tail, total, angle: Math.atan(pitch / 12) * 180 / Math.PI };
}
export function feetInches(inches) {
  let ft = Math.floor(inches / 12); let rem = Math.round((inches - ft * 12) * 8) / 8;
  if (rem >= 12) { ft++; rem -= 12; }
  const whole = Math.floor(rem), frac = rem - whole;
  const f = frac === 0 ? '' : ({ 0.125: '⅛', 0.25: '¼', 0.375: '⅜', 0.5: '½', 0.625: '⅝', 0.75: '¾', 0.875: '⅞' })[frac];
  return `${ft}′ ${whole}${f}″`;
}

// ---------- Rebar grid ----------
// ASTM A615 nominal weights, lb per foot.
export const REBAR = { 3: 0.376, 4: 0.668, 5: 1.043, 6: 1.502, 7: 2.044, 8: 2.670 };
export function rebarGrid({ lengthFt, widthFt, spacingIn, coverIn = 3, size = 4, stockFt = 20, wastePct = 10 }) {
  if (!(lengthFt > 0 && widthFt > 0)) throw new Error('Enter the slab length and width.');
  if (!(spacingIn >= 4)) throw new Error('Spacing should be at least 4 inches.');
  if (!REBAR[size]) throw new Error('Choose a bar size from #3 to #8.');
  const L = lengthFt * 12 - 2 * coverIn, W = widthFt * 12 - 2 * coverIn;
  if (!(L > 0 && W > 0)) throw new Error('The edge cover is larger than the slab.');
  const barsLong = Math.floor(W / spacingIn + 1e-9) + 1; // bars running the length
  const barsShort = Math.floor(L / spacingIn + 1e-9) + 1; // bars running the width
  const net = (barsLong * L + barsShort * W) / 12;
  const total = net * (1 + wastePct / 100);
  return { barsLong, barsShort, lenLong: L / 12, lenShort: W / 12, net, total, sticks: Math.ceil(total / stockFt - 1e-9), weight: total * REBAR[size], perFoot: REBAR[size] };
}
