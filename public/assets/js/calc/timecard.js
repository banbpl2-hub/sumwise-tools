// Time card math. Works in whole minutes to avoid floating-point drift.
export function parseTime(s) {
  if (!s) return null;
  const m = /^(\d{1,2}):(\d{2})(?::\d{2})?\s*(am|pm)?$/i.exec(String(s).trim());
  if (!m) return null;
  let h = +m[1]; const min = +m[2]; const ap = m[3] && m[3].toLowerCase();
  if (min > 59) return null;
  if (ap) { if (h < 1 || h > 12) return null; if (ap === 'pm' && h !== 12) h += 12; if (ap === 'am' && h === 12) h = 0; }
  if (h > 23) return null;
  return h * 60 + min;
}

// Minutes worked in one in/out pair. Clock-out earlier than clock-in = overnight shift.
export function shiftMinutes(inMin, outMin, breakMin = 0) {
  if (inMin == null || outMin == null) return 0;
  let d = outMin - inMin;
  if (d <= 0) d += 1440;
  return Math.max(0, d - (breakMin || 0));
}

export const toDecimal = (mins) => Math.round(mins / 60 * 100) / 100;
export const toHM = (mins) => `${Math.floor(mins / 60)}:${String(Math.round(mins % 60)).padStart(2, '0')}`;
export function fmtClock(mins, h12 = true) {
  if (mins == null) return '';
  const h = Math.floor(mins / 60) % 24, m = mins % 60;
  if (!h12) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  return `${(h % 12) || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

// days: [{ minutes }]. Thresholds in hours; null disables a rule.
export function weekTotals(days, { weeklyOT = 40, dailyOT = null, dailyDT = null, rate = 0, otMult = 1.5, dtMult = 2 } = {}) {
  let reg = 0, ot = 0, dt = 0;
  const perDay = days.map(({ minutes }) => {
    let dDT = 0, dOT = 0;
    if (dailyDT != null) dDT = Math.max(0, minutes - dailyDT * 60);
    if (dailyOT != null) dOT = Math.max(0, minutes - dailyOT * 60) - dDT;
    const dReg = minutes - dOT - dDT;
    reg += dReg; ot += dOT; dt += dDT;
    return { minutes, reg: dReg, ot: dOT, dt: dDT };
  });
  let weeklyExtra = 0;
  if (weeklyOT != null) weeklyExtra = Math.max(0, reg - weeklyOT * 60);
  reg -= weeklyExtra; ot += weeklyExtra;
  const total = reg + ot + dt;
  const pay = (reg / 60) * rate + (ot / 60) * rate * otMult + (dt / 60) * rate * dtMult;
  return { perDay, reg, ot, dt, total, pay, weeklyExtra };
}
