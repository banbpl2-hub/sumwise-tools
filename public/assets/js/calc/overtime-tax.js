// "No tax on overtime" deduction, IRC §225 (OBBBA), tax years 2025–2028.
// Qualified overtime compensation (QOC) = the FLSA-required premium above the regular rate (the "half" of time-and-a-half).
// Cap $12,500 ($25,000 joint); reduced by $100 for each $1,000 of MAGI over $150,000 ($300,000 joint).
export const RULES = { cap: { single: 12500, hoh: 12500, mfj: 25000 }, threshold: { single: 150000, hoh: 150000, mfj: 300000 }, per1000: 100, lastYear: 2028 };
export function qocFromHours({ regularRate, otHoursPerWeek, weeks }) {
  if (!(regularRate > 0) || !(otHoursPerWeek >= 0) || !(weeks >= 0)) throw new Error('Enter your regular hourly rate, overtime hours and weeks.');
  const hours = otHoursPerWeek * weeks;
  return { hours, overtimePay: hours * regularRate * 1.5, qoc: hours * regularRate * 0.5 };
}
export function overtimeDeduction({ qoc, status = 'single', magi = 0, marginalRate = 0.22 }) {
  if (status === 'mfs') throw new Error('Married people must file a joint return to claim this deduction.');
  if (!(qoc >= 0)) throw new Error('Enter your qualified overtime compensation.');
  const cap = RULES.cap[status], threshold = RULES.threshold[status];
  if (cap == null) throw new Error('Unknown filing status.');
  const excess = Math.max(0, (magi || 0) - threshold);
  const reduction = Math.floor(excess / 1000) * RULES.per1000;
  const limit = Math.max(0, cap - reduction);
  const deduction = Math.min(qoc, limit);
  return { qoc, cap, threshold, excess, reduction, limit, deduction, capped: qoc > limit, taxSaved: deduction * marginalRate };
}
