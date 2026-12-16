// Medicare Physician Fee Schedule payment:
// [(work RVU × work GPCI) + (PE RVU × PE GPCI) + (MP RVU × MP GPCI)] × conversion factor.
// CY 2026 conversion factors (CMS-1832-F): $33.5675 qualifying APM participants, $33.4009 non-qualifying.
export const CF_2026 = { qp: 33.5675, nonqp: 33.4009 };
export function rvuPayment({ workRvu = 0, peRvu = 0, mpRvu = 0, workGpci = 1, peGpci = 1, mpGpci = 1, cf = CF_2026.nonqp, units = 1 }) {
  for (const v of [workRvu, peRvu, mpRvu, workGpci, peGpci, mpGpci, cf]) if (!(v >= 0)) throw new Error('Enter values of 0 or more.');
  if (!(units >= 1)) throw new Error('Units must be at least 1.');
  const totalRvu = workRvu + peRvu + mpRvu;
  const adjusted = workRvu * workGpci + peRvu * peGpci + mpRvu * mpGpci;
  return { totalRvu, adjusted, payment: adjusted * cf * units, perUnit: adjusted * cf };
}
// wRVU-based compensation: wRVUs × $ per wRVU.
export const wrvuComp = ({ wrvus, ratePerWrvu }) => wrvus * ratePerWrvu;
