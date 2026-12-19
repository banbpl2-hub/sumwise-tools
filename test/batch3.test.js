import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDate, iso, implantation, dogDue, sobriety, apScore, fba, leadScore } from '../public/assets/js/calc/batch3.js';
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);
const D = parseDate;

test('parseDate rejects invalid dates', () => {
  assert.equal(D('2027-02-30'), null); assert.equal(D('abc'), null); assert.equal(iso(D('2028-02-29')), '2028-02-29');
});

test('implantation: LMP 1 Jan 2027, 28-day cycle (page example)', () => {
  const r = implantation({ lmp: D('2027-01-01'), cycle: 28 });
  assert.equal(iso(r.ovulation), '2027-01-15');
  assert.equal(iso(r.windowStart), '2027-01-21'); assert.equal(iso(r.windowEnd), '2027-01-27');
  assert.equal(iso(r.likelyStart), '2027-01-23'); assert.equal(iso(r.likelyEnd), '2027-01-25');
  assert.equal(iso(r.expectedPeriod), '2027-01-29');
  const k = implantation({ lmp: D('2027-01-01'), cycle: 32 });
  assert.equal(iso(k.ovulation), '2027-01-19'); assert.equal(iso(k.expectedPeriod), '2027-02-02');
  const o = implantation({ ovulation: D('2027-03-10') });
  assert.equal(iso(o.windowStart), '2027-03-16'); assert.equal(iso(o.expectedPeriod), '2027-03-24');
  assert.throws(() => implantation({ lmp: D('2027-01-01'), cycle: 15 }));
});

test('dog pregnancy: Merck ranges from breeding, LH surge and diestrus', () => {
  const b = dogDue({ date: D('2027-03-01'), basis: 'breeding' });
  assert.equal(iso(b.earliest), '2027-04-28'); assert.equal(iso(b.latest), '2027-05-12');
  const l = dogDue({ date: D('2027-03-01'), basis: 'lh', today: D('2027-04-01') });
  assert.equal(iso(l.earliest), '2027-05-04'); assert.equal(iso(l.latest), '2027-05-06'); assert.equal(l.daysSince, 31);
  const d = dogDue({ date: D('2027-03-01'), basis: 'diestrus' });
  assert.equal(iso(d.earliest), '2027-04-26'); assert.equal(iso(d.latest), '2027-04-28');
});

test('sobriety: 1 Jan 2026 to 19 Dec 2026 = 352 days (page example)', () => {
  const r = sobriety({ start: D('2026-01-01'), today: D('2026-12-19'), dailySpend: 15 });
  assert.equal(r.days, 352); assert.equal(r.weeks, 50); assert.equal(r.extraDays, 2);
  assert.equal(r.years, 0); assert.equal(r.months, 11); assert.equal(r.daysPart, 18);
  assert.equal(r.saved, 5280); assert.equal(r.nextMilestone, 365); assert.equal(iso(r.nextDate), '2027-01-01'); assert.equal(r.daysToNext, 13);
  const y = sobriety({ start: D('2024-02-29'), today: D('2026-03-01') });
  assert.equal(y.years, 2); assert.equal(y.months, 0);
  assert.throws(() => sobriety({ start: D('2027-01-01'), today: D('2026-12-19') }));
});

test('AP estimate: 40/55 MC, 20/36 FR, 50/50 → 64.1% → 4 (page example)', () => {
  const r = apScore({ mcCorrect: 40, mcTotal: 55, frEarned: 20, frTotal: 36, mcWeight: 50 });
  near(r.mcPct, 72.73); near(r.frPct, 55.56); near(r.composite, 64.14); assert.equal(r.score, 4); near(r.toNext, 5.86);
  assert.equal(apScore({ mcCorrect: 10, mcTotal: 55, frEarned: 5, frTotal: 36 }).score, 1);
  assert.throws(() => apScore({ mcCorrect: 60, mcTotal: 55, frEarned: 1, frTotal: 36 }));
  assert.throws(() => apScore({ mcCorrect: 1, mcTotal: 55, frEarned: 1, frTotal: 36, cuts: { 5: 50, 4: 60, 3: 40, 2: 20 } }));
});

test('FBA profit: $25 item (page example)', () => {
  const r = fba({ price: 25, cost: 6, referralPct: 15, referralMin: 0.3, fulfillment: 4.5, storage: 0.25, inbound: 0.3, ads: 2 });
  near(r.referral, 3.75); near(r.amazonFees, 8.8); near(r.totalCost, 16.8); near(r.profit, 8.2); near(r.margin, 0.328, 1e-4); near(r.roi, 8.2 / 6, 1e-4);
  near(r.breakEven, 13.05 / 0.85, 1e-4);
  const z = fba({ price: 1, cost: 0, referralPct: 15, referralMin: 0.3, fulfillment: 0 });
  near(z.referral, 0.3); near(z.breakEven, 0.3, 1e-9);
  assert.throws(() => fba({ price: 0, cost: 1, referralPct: 15, fulfillment: 1 }));
});

test('lead score: fit + engagement, caps and grade (page example)', () => {
  const items = [
    { group: 'fit', points: 20, met: true }, { group: 'fit', points: 15, met: true }, { group: 'fit', points: 10, met: false },
    { group: 'engagement', points: 30, met: true }, { group: 'engagement', points: 10, met: true }, { group: 'engagement', points: 5, met: false },
    { group: 'engagement', points: -20, met: false },
  ];
  const r = leadScore({ items });
  assert.equal(r.fit, 35); assert.equal(r.engagement, 40); assert.equal(r.total, 75); assert.equal(r.grade, 'Hot');
  items[6].met = true; assert.equal(leadScore({ items }).total, 55); assert.equal(leadScore({ items }).grade, 'Warm');
  const capped = leadScore({ items: [{ group: 'engagement', points: 90, met: true }] });
  assert.equal(capped.engagement, 50); assert.equal(capped.total, 50);
  assert.equal(leadScore({ items: [{ group: 'fit', points: -30, met: true }] }).total, 0);
});
