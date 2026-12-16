// Mortgage recast and option profit.
export function payment(balance, annualRate, months) {
  const r = annualRate / 12;
  if (!(months > 0)) throw new Error('Enter the remaining term.');
  return r === 0 ? balance / months : balance * r / (1 - (1 + r) ** -months);
}
function totalInterest(balance, annualRate, pmt) {
  const r = annualRate / 12; let b = balance, interest = 0, n = 0;
  while (b > 0.005 && n < 1200) { const i = b * r; interest += i; b = b + i - pmt; n++; }
  return { interest, months: n };
}
// Recast: pay a lump sum, keep rate and remaining term, payment is recalculated.
export function recast({ balance, annualRate, monthsLeft, lumpSum, fee = 0 }) {
  if (!(balance > 0)) throw new Error('Enter your current loan balance.');
  if (!(annualRate >= 0 && annualRate < 0.3)) throw new Error('Enter an interest rate between 0% and 30%.');
  if (!(lumpSum > 0 && lumpSum < balance)) throw new Error('The lump sum must be more than 0 and less than the balance.');
  const before = payment(balance, annualRate, monthsLeft);
  const newBal = balance - lumpSum;
  const after = payment(newBal, annualRate, monthsLeft);
  const iBefore = totalInterest(balance, annualRate, before).interest;
  const iAfter = totalInterest(newBal, annualRate, after).interest;
  // Alternative: same lump sum as a prepayment without recasting (payment unchanged, loan ends sooner).
  const pre = totalInterest(newBal, annualRate, before);
  const saving = before - after;
  return { before, after, saving, newBal, interestBefore: iBefore, interestAfter: iAfter, interestSaved: iBefore - iAfter,
    prepayInterestSaved: iBefore - pre.interest, prepayMonths: pre.months, monthsSooner: monthsLeft - pre.months,
    feePaybackMonths: fee > 0 && saving > 0 ? fee / saving : null };
}
// Option profit at expiration. type 'call'|'put', side 'long'|'short'. Premium per share; 100 shares per contract.
export function optionAtExpiry({ type, side = 'long', strike, premium, contracts = 1, multiplier = 100, price }) {
  const intrinsic = type === 'call' ? Math.max(0, price - strike) : Math.max(0, strike - price);
  const perShare = (intrinsic - premium) * (side === 'long' ? 1 : -1);
  return perShare * contracts * multiplier;
}
export function optionSummary({ type, side = 'long', strike, premium, contracts = 1, multiplier = 100 }) {
  if (!(strike > 0 && premium >= 0 && contracts >= 1)) throw new Error('Enter a strike above 0, a premium of 0 or more and at least 1 contract.');
  const cost = premium * contracts * multiplier;
  const breakeven = type === 'call' ? strike + premium : strike - premium;
  let maxProfit, maxLoss;
  if (side === 'long') { maxLoss = cost; maxProfit = type === 'call' ? Infinity : (strike - premium) * contracts * multiplier; }
  else { maxProfit = cost; maxLoss = type === 'call' ? Infinity : (strike - premium) * contracts * multiplier; }
  return { cost, breakeven, maxProfit, maxLoss };
}
