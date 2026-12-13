// Tax-equivalent yield. Compares a tax-advantaged bond with a fully taxable one by
// equating after-tax yields. Rates are decimals (0.24 = 24%).
// bondType: 'muni-out' (federal-exempt, state-taxed) | 'muni-in' (federal + state exempt) | 'treasury' (state-exempt)
export function taxEquivalentYield({ yield: y, federal, state = 0, niit = false, bondType = 'muni-in' }) {
  if (!(y >= 0)) throw new Error('Enter a yield of 0% or more.');
  const n = niit ? 0.038 : 0;
  const taxableRate = federal + n + state;              // tax on a fully taxable bond's interest
  if (taxableRate >= 1) throw new Error('Combined tax rate must be below 100%.');
  const afterTax = bondType === 'muni-in' ? y
    : bondType === 'muni-out' ? y * (1 - state)
    : y * (1 - federal - n);                            // treasury: federal (and NIIT) apply, state does not
  return { tey: afterTax / (1 - taxableRate), afterTax, taxableRate };
}
