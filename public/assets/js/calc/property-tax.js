// Property tax arithmetic. Rates are never assumed: the user supplies the local rate.
export const NATIONAL_EFFECTIVE_RATE = 0.0089; // NAHB analysis of 2025 ACS: ~$8.90 per $1,000 of home value

export function propertyTax({ marketValue, assessmentRatio = 100, exemptions = 0, rate, rateType = 'percent', otherCharges = 0 }) {
  if (!(marketValue > 0)) throw new Error('Enter a property value above zero.');
  if (!(rate >= 0)) throw new Error('Enter a tax rate.');
  const assessed = marketValue * assessmentRatio / 100;
  const taxable = Math.max(0, assessed - exemptions);
  const rateDecimal = rateType === 'mills' ? rate / 1000 : rate / 100;
  const annual = taxable * rateDecimal + otherCharges;
  return { assessed, taxable, rateDecimal, annual, monthly: annual / 12, effective: annual / marketValue,
    vsNational: annual / marketValue - NATIONAL_EFFECTIVE_RATE, nationalTax: marketValue * NATIONAL_EFFECTIVE_RATE };
}
