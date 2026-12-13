// Blended (balance-weighted average) interest rate across several loans.
export function blendedRate(loans) {
  const valid = loans.filter((l) => l.balance > 0);
  if (!valid.length) throw new Error('Enter at least one loan balance.');
  if (valid.some((l) => !(l.rate >= 0))) throw new Error('Rates must be 0% or more.');
  const total = valid.reduce((s, l) => s + l.balance, 0);
  const interest = valid.reduce((s, l) => s + l.balance * l.rate, 0); // first-year simple interest
  return { total, rate: interest / total, annualInterest: interest, shares: valid.map((l) => ({ ...l, share: l.balance / total })) };
}
// Monthly payment for a fully amortising loan.
export function monthlyPayment(balance, annualRate, years) {
  const n = Math.round(years * 12), i = annualRate / 12;
  if (n <= 0) return NaN;
  return i === 0 ? balance / n : balance * i / (1 - (1 + i) ** -n);
}
