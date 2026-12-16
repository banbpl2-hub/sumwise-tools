// Pools and rent. US gallons: 1 ft³ = 7.48052 gal (pool guides round to 7.5).
export const GAL_PER_FT3 = 7.48052;
export const L_PER_GAL = 3.785411784;
// shape: rect (L×W) | round (D) | oval (L×W, true ellipse) | kidney (A, B widths, L)
export function poolVolume({ shape = 'rect', length = 0, width = 0, diameter = 0, widthA = 0, widthB = 0, shallow, deep = null }) {
  if (!(shallow > 0)) throw new Error('Enter a water depth greater than 0.');
  const avgDepth = deep != null && deep > 0 ? (shallow + deep) / 2 : shallow;
  let area;
  if (shape === 'round') { if (!(diameter > 0)) throw new Error('Enter the diameter.'); area = Math.PI * diameter ** 2 / 4; }
  else if (shape === 'oval') { if (!(length > 0 && width > 0)) throw new Error('Enter length and width.'); area = Math.PI * length * width / 4; }
  else if (shape === 'kidney') { if (!(length > 0 && widthA > 0 && widthB > 0)) throw new Error('Enter length and both widths.'); area = 0.45 * (widthA + widthB) * length; }
  else { if (!(length > 0 && width > 0)) throw new Error('Enter length and width.'); area = length * width; }
  const ft3 = area * avgDepth, gallons = ft3 * GAL_PER_FT3;
  return { area, avgDepth, ft3, gallons, liters: gallons * L_PER_GAL, m3: gallons * L_PER_GAL / 1000 };
}
// Salt to raise salinity: pounds = gallons × 8.34 × Δppm ÷ 1,000,000.
export function poolSalt({ gallons, current = 0, target = 3200, bagLb = 40 }) {
  if (!(gallons > 0)) throw new Error('Enter your pool volume in gallons.');
  if (!(current >= 0 && target > 0)) throw new Error('Enter salt levels of 0 ppm or more.');
  const delta = target - current;
  if (delta <= 0) {
    // Too salty: fraction of water to replace with fresh water (assumes fresh water has ~0 ppm).
    const drainFraction = current > 0 ? 1 - target / current : 0;
    return { delta, lb: 0, kg: 0, bags: 0, drainFraction, drainGallons: gallons * drainFraction };
  }
  const lb = gallons * 8.34 * delta / 1e6;
  return { delta, lb, kg: lb * 0.45359237, bags: Math.ceil(lb / bagLb - 1e-9), drainFraction: 0, drainGallons: 0 };
}
// Prorated rent. method: 'actual' (days in that month), 'year' (×12 ÷ 365), 'banker' (30-day month).
export function daysInMonth(y, m) { return new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); } // m 0-based
export function proratedRent({ rent, year, month, fromDay, toDay = null, method = 'actual', leap = false }) {
  if (!(rent > 0)) throw new Error('Enter the monthly rent.');
  const dim = daysInMonth(year, month);
  const end = toDay ?? dim;
  if (!(fromDay >= 1 && fromDay <= dim && end >= fromDay && end <= dim)) throw new Error(`Choose days between 1 and ${dim}.`);
  const days = end - fromDay + 1;
  const yearDays = (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) ? 366 : 365;
  const daily = method === 'year' ? rent * 12 / yearDays : method === 'banker' ? rent / 30 : rent / dim;
  const billable = method === 'banker' ? Math.min(days, 30) : days;
  return { dim, days, daily, amount: Math.min(rent, daily * billable), yearDays };
}
