// Coast FIRE math. All money values are in today's money (inflation-adjusted).
export const realRate = (nominal, inflation) => (1 + nominal) / (1 + inflation) - 1;

const fvSeries = (pmt, r, n) => (r === 0 ? pmt * n : pmt * ((1 + r) ** n - 1) / r); // end-of-year contributions

export function coastFire({ currentAge, retireAge, portfolio, annualContribution = 0, nominalReturn, inflation, annualExpenses, withdrawalRate = 0.04, targetOverride = 0 }) {
  const years = retireAge - currentAge;
  if (!(years > 0)) throw new Error('Retirement age must be greater than current age.');
  if (!(withdrawalRate > 0)) throw new Error('Withdrawal rate must be above 0%.');
  const r = realRate(nominalReturn, inflation);
  const fireNumber = targetOverride > 0 ? targetOverride : annualExpenses / withdrawalRate;
  const g = (n) => (1 + r) ** n;
  const coastNumber = fireNumber / g(years);
  const projectedNoContrib = portfolio * g(years);
  const projected = projectedNoContrib + fvSeries(annualContribution, r, years);
  const reached = portfolio >= coastNumber;
  const lumpSumGap = Math.max(0, coastNumber - portfolio);
  const shortfall = Math.max(0, fireNumber - projectedNoContrib);
  const requiredContribution = shortfall === 0 ? 0 : (r === 0 ? shortfall / years : shortfall * r / (g(years) - 1));
  const rows = [];
  let coastAge = null;
  for (let t = 0; t <= years; t++) {
    const coastAtAge = fireNumber / g(years - t);
    const withContrib = portfolio * g(t) + fvSeries(annualContribution, r, t);
    const noContrib = portfolio * g(t);
    if (coastAge === null && withContrib >= coastAtAge) coastAge = currentAge + t;
    rows.push({ age: currentAge + t, coastAtAge, withContrib, noContrib });
  }
  return { years, realReturn: r, fireNumber, coastNumber, projected, projectedNoContrib, reached, lumpSumGap, requiredContribution, coastAge, rows };
}
