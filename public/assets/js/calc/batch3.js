// Batch 3 calculators: implantation, dog pregnancy, sobriety, AP score, Amazon FBA, lead score.
// Dates are handled as UTC calendar dates ("YYYY-MM-DD") so time zones and DST never shift a day.

const DAY = 86400000;
export function parseDate(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || '').trim());
  if (!m) return null;
  const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const d = new Date(t);
  return d.getUTCMonth() === +m[2] - 1 ? t : null;
}
export const addDays = (t, n) => t + n * DAY;
export const iso = (t) => new Date(t).toISOString().slice(0, 10);
export const daysBetween = (a, b) => Math.round((b - a) / DAY);

// ---------- Implantation (Wilcox et al., NEJM 1999) ----------
// Implantation 6–12 days after ovulation; most successful pregnancies 8–10 days.
// Without a known ovulation date, ovulation is estimated as next period − 14 days (luteal phase ~14 days).
export function implantation({ ovulation = null, lmp = null, cycle = 28 }) {
  let ov;
  if (ovulation != null) ov = ovulation;
  else {
    if (lmp == null) throw new Error('Enter the first day of your last period or your ovulation date.');
    if (!(cycle >= 21 && cycle <= 45)) throw new Error('Cycle length should be between 21 and 45 days.');
    ov = addDays(lmp, cycle - 14);
  }
  const period = lmp != null && ovulation == null ? addDays(lmp, cycle) : addDays(ov, 14);
  return {
    ovulation: ov,
    windowStart: addDays(ov, 6), windowEnd: addDays(ov, 12),
    likelyStart: addDays(ov, 8), likelyEnd: addDays(ov, 10),
    expectedPeriod: period,
    testFrom: period,
  };
}

// ---------- Dog pregnancy (Merck Veterinary Manual) ----------
// Gestation: 64–66 days from the LH surge / initial progesterone rise; 56–58 days from the first day
// of cytologic diestrus; 58–72 days from the first breeding.
export const DOG_BASIS = {
  lh: { min: 64, max: 66, label: 'LH surge or first progesterone rise' },
  diestrus: { min: 56, max: 58, label: 'first day of diestrus' },
  breeding: { min: 58, max: 72, label: 'first breeding' },
};
export function dogDue({ date, basis = 'breeding', today = null }) {
  const b = DOG_BASIS[basis];
  if (!b) throw new Error('Choose what the date refers to.');
  if (date == null) throw new Error('Enter a date.');
  const r = { earliest: addDays(date, b.min), latest: addDays(date, b.max), mid: addDays(date, Math.round((b.min + b.max) / 2)), min: b.min, max: b.max };
  if (today != null) {
    r.daysSince = daysBetween(date, today);
    r.daysToEarliest = daysBetween(today, r.earliest);
  }
  return r;
}

// ---------- Sobriety ----------
export const MILESTONES = [1, 7, 30, 60, 90, 180, 365, 730, 1095, 1825, 3650];
export function sobriety({ start, today, dailySpend = 0 }) {
  if (start == null || today == null) throw new Error('Enter your sobriety date.');
  const days = daysBetween(start, today);
  if (days < 0) throw new Error('The sobriety date is in the future.');
  // Calendar breakdown: whole years, months, days.
  const s = new Date(start), t = new Date(today);
  let y = t.getUTCFullYear() - s.getUTCFullYear();
  let m = t.getUTCMonth() - s.getUTCMonth();
  let d = t.getUTCDate() - s.getUTCDate();
  if (d < 0) { m -= 1; d += new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 0)).getUTCDate(); }
  if (m < 0) { y -= 1; m += 12; }
  const next = MILESTONES.find((n) => n > days) ?? null;
  return {
    days, weeks: Math.floor(days / 7), extraDays: days % 7, years: y, months: m, daysPart: d,
    hours: days * 24,
    saved: dailySpend > 0 ? dailySpend * days : 0,
    nextMilestone: next, nextDate: next ? addDays(start, next) : null, daysToNext: next ? next - days : null,
  };
}

// ---------- AP score estimate ----------
// Composite = weighted percentage of each section. College Board does not publish current conversion
// tables; cut points here are user-editable estimates.
export const DEFAULT_AP_CUTS = { 5: 70, 4: 55, 3: 40, 2: 25 };
export function apScore({ mcCorrect, mcTotal, frEarned, frTotal, mcWeight = 50, cuts = DEFAULT_AP_CUTS }) {
  if (!(mcTotal > 0) || !(frTotal > 0)) throw new Error('Enter the number of questions and points possible.');
  if (mcCorrect < 0 || mcCorrect > mcTotal) throw new Error('Multiple-choice correct must be between 0 and the total.');
  if (frEarned < 0 || frEarned > frTotal) throw new Error('Free-response points must be between 0 and the total.');
  if (!(mcWeight >= 0 && mcWeight <= 100)) throw new Error('Weight must be between 0 and 100%.');
  const c = [cuts[5], cuts[4], cuts[3], cuts[2]];
  if (c.some((v) => !(v >= 0 && v <= 100)) || !(c[0] > c[1] && c[1] > c[2] && c[2] > c[3])) throw new Error('Cut points must fall from the 5 cut down to the 2 cut.');
  const mcPct = mcCorrect / mcTotal * 100, frPct = frEarned / frTotal * 100;
  const composite = mcPct * mcWeight / 100 + frPct * (100 - mcWeight) / 100;
  const score = composite >= cuts[5] ? 5 : composite >= cuts[4] ? 4 : composite >= cuts[3] ? 3 : composite >= cuts[2] ? 2 : 1;
  const nextCut = score < 5 ? cuts[score + 1] : null;
  return { mcPct, frPct, composite, score, toNext: nextCut == null ? null : nextCut - composite };
}

// ---------- Amazon FBA profit ----------
// Referral fee = greater of (referral % × price) or the per-item minimum, per Amazon's fee schedule.
export function fba({ price, cost, referralPct, referralMin = 0, fulfillment, storage = 0, inbound = 0, other = 0, ads = 0 }) {
  if (!(price > 0)) throw new Error('Enter the selling price.');
  if ([cost, referralPct, referralMin, fulfillment, storage, inbound, other, ads].some((v) => !(v >= 0))) throw new Error('Costs and fees cannot be negative.');
  const referral = Math.max(price * referralPct / 100, referralMin);
  const amazonFees = referral + fulfillment + storage + inbound;
  const totalCost = cost + amazonFees + other + ads;
  const profit = price - totalCost;
  const fixed = cost + fulfillment + storage + inbound + other + ads; // costs that do not scale with price
  const r = referralPct / 100;
  // Break-even: price = fixed + max(r·price, min). If r·p ≥ min: p = fixed / (1 − r); else p = fixed + min.
  let breakEven = r < 1 ? fixed / (1 - r) : Infinity;
  if (breakEven * r < referralMin) breakEven = fixed + referralMin;
  return { referral, amazonFees, totalCost, profit, margin: profit / price, roi: cost > 0 ? profit / cost : null, breakEven, payout: price - amazonFees };
}

// ---------- Lead score (weighted rules, fit + engagement) ----------
// items: [{ group: 'fit'|'engagement', points, met }]; negative points subtract. Groups can be capped;
// the total is clamped to 0..limit.
export function leadScore({ items, fitCap = 50, engagementCap = 50, limit = 100, hot = 70, warm = 40 }) {
  if (!Array.isArray(items) || !items.length) throw new Error('Add at least one rule.');
  if (!(hot > warm)) throw new Error('The hot threshold must be above the warm threshold.');
  const sum = (g) => items.filter((i) => i.group === g && i.met).reduce((a, i) => a + (Number(i.points) || 0), 0);
  const clamp = (v, cap) => Math.max(-cap, Math.min(cap, v));
  const fit = clamp(sum('fit'), fitCap), engagement = clamp(sum('engagement'), engagementCap);
  const total = Math.max(0, Math.min(limit, fit + engagement));
  const grade = total >= hot ? 'Hot' : total >= warm ? 'Warm' : 'Cold';
  return { fit, engagement, total, grade, pct: total / limit };
}
