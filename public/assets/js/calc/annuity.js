// Time-value-of-money annuity math. Assumes interest compounds at the payment frequency.
export const FREQ = { 1: 'Annual', 2: 'Semi-annual', 4: 'Quarterly', 12: 'Monthly' };

export function fvAnnuity(pmt, i, n, due = false) {
  const base = i === 0 ? pmt * n : pmt * ((1 + i) ** n - 1) / i;
  return due ? base * (1 + i) : base;
}
export function pvAnnuity(pmt, i, n, due = false) {
  const base = i === 0 ? pmt * n : pmt * (1 - (1 + i) ** -n) / i;
  return due ? base * (1 + i) : base;
}
export function paymentFromPV(pv, i, n, due = false) {
  if (n <= 0) return NaN;
  const base = i === 0 ? pv / n : pv * i / (1 - (1 + i) ** -n);
  return due ? base / (1 + i) : base;
}

// Growth phase: initial deposit plus regular contributions.
export function accumulate({ initial = 0, payment = 0, annualRate, freq = 12, years, due = false }) {
  const i = annualRate / freq, n = Math.round(years * freq);
  const fv = initial * (1 + i) ** n + fvAnnuity(payment, i, n, due);
  const totalContrib = initial + payment * n;
  const pv = initial + pvAnnuity(payment, i, n, due);
  const schedule = [];
  for (let y = 0; y <= years; y++) {
    const k = Math.min(n, Math.round(y * freq));
    schedule.push({ year: y, balance: initial * (1 + i) ** k + fvAnnuity(payment, i, k, due), contributed: initial + payment * k });
  }
  return { mode: 'grow', i, n, fv, pv, totalContrib, interest: fv - totalContrib, schedule };
}

// Income phase: a balance pays out level payments, optionally after a deferral period.
export function payout({ balance, annualRate, freq = 12, years, deferYears = 0, due = false }) {
  const i = annualRate / freq, n = Math.round(years * freq), d = Math.round(deferYears * freq);
  const startBalance = balance * (1 + i) ** d;
  const payment = paymentFromPV(startBalance, i, n, due);
  const totalPayments = payment * n;
  const schedule = [];
  const total = deferYears + years;
  for (let y = 0; y <= total; y++) {
    const k = Math.round(y * freq);
    let bal;
    if (k <= d) bal = balance * (1 + i) ** k;
    else {
      const m = Math.min(n, k - d); // payments made so far
      bal = startBalance * (1 + i) ** m - fvAnnuity(payment, i, m, due);
    }
    schedule.push({ year: y, balance: Math.max(0, bal) });
  }
  return { mode: 'pay', i, n, payment, startBalance, totalPayments, interest: totalPayments - balance, pv: balance, schedule };
}
