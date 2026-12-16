import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paycheck, stateIncomeTax } from '../public/assets/js/calc/paycheck.js';
import { poolVolume, poolSalt, proratedRent } from '../public/assets/js/calc/home.js';
import { roofPitch, pitchFromAngle, stone, concreteSlab } from '../public/assets/js/calc/construction2.js';
import { recast, optionAtExpiry, optionSummary } from '../public/assets/js/calc/finance2.js';
import { rvuPayment, CF_2026 } from '../public/assets/js/calc/rvu.js';
import { actComposite, actSuperscore } from '../public/assets/js/calc/act.js';
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);

test('Florida: no state tax; page examples', () => {
  assert.equal(stateIncomeTax('florida', 90000), 0);
  assert.equal(paycheck({ gross: 55000 / 26, periods: 26, state: 'florida' }).per.net, 1786.18);
  assert.equal(paycheck({ gross: 1200, periods: 26, state: 'florida' }).per.net, 1050.66);
  assert.equal(paycheck({ gross: 5000, periods: 24, status: 'mfj', state: 'florida' }).per.net, 4204.83);
});
test('Michigan: (wages − 5,900 × exemptions) × 4.25%; matches UMich biweekly rule', () => {
  near(stateIncomeTax('michigan', 60000, { miExemptions: 1 }), 2299.25);
  assert.equal(paycheck({ gross: 2307.69, periods: 26, state: 'michigan', stateOpts: { miExemptions: 1 } }).per.state, 88.43);
  near((2307.69 - 226.92) * 0.0425, 88.43);
  assert.equal(paycheck({ gross: 2307.69, periods: 26, state: 'michigan', stateOpts: { miExemptions: 1, localRate: 2.4 } }).per.net, 1796.88);
  assert.equal(paycheck({ gross: 1720, periods: 26, status: 'mfj', state: 'michigan', stateOpts: { miExemptions: 3 } }).per.state, 44.17);
});
test('pool volume and salt', () => {
  near(poolVolume({ length: 32, width: 16, shallow: 3.5, deep: 8 }).gallons, 22022.65);
  near(poolVolume({ shape: 'round', diameter: 24, shallow: 4 }).gallons, 13536.43);
  near(poolSalt({ gallons: 10000, current: 0 }).lb, 266.88); assert.equal(poolSalt({ gallons: 10000, current: 0 }).bags, 7);
  near(poolSalt({ gallons: 15000, current: 2500 }).lb, 87.57);
  near(poolSalt({ gallons: 20000, current: 4000 }).drainGallons, 4000);
});
test('prorated rent: Feb 15–28 2027, three methods', () => {
  const a = (method) => proratedRent({ rent: 1500, year: 2027, month: 1, fromDay: 15, method }).amount;
  near(a('actual'), 750); near(a('year'), 690.41); near(a('banker'), 700);
  assert.equal(proratedRent({ rent: 1500, year: 2028, month: 1, fromDay: 1 }).dim, 29);
  assert.throws(() => proratedRent({ rent: 1500, year: 2027, month: 1, fromDay: 30 }));
});
test('roof pitch, stone, concrete', () => {
  const r = roofPitch({ rise: 6, footprintFt2: 2000, wastePct: 10 });
  near(r.angle, 26.565); near(r.multiplier, 1.1180, 1e-4); near(r.orderSquares, 24.60);
  near(pitchFromAngle(45), 12);
  near(stone({ length: 20, width: 10, depthIn: 4, extraPct: 10 }).tons, 5.0967); near(stone({ length: 20, width: 10, depthIn: 4 }).tons, 4.6333);
  const c = concreteSlab({ length: 10, width: 10, thicknessIn: 4 }); near(c.yd3, 1.358); assert.equal(c.bags, 62);
  assert.equal(concreteSlab({ length: 16, width: 5, thicknessIn: 4, wastePct: 0, bagLb: 60 }).bags, 60);
});
test('recast: $300k at 6.5%, 25 yrs, $50k lump', () => {
  const r = recast({ balance: 300000, annualRate: 0.065, monthsLeft: 300, lumpSum: 50000 });
  near(r.before, 2025.62); near(r.after, 1688.02); near(r.saving, 337.60); assert.equal(r.monthsSooner, 95);
  assert.throws(() => recast({ balance: 1000, annualRate: 0.05, monthsLeft: 12, lumpSum: 2000 }));
});
test('options at expiration', () => {
  assert.equal(optionAtExpiry({ type: 'call', strike: 100, premium: 3, price: 110 }), 700);
  assert.equal(optionAtExpiry({ type: 'call', strike: 100, premium: 3, price: 90 }), -300);
  assert.equal(optionAtExpiry({ type: 'put', strike: 100, premium: 2.5, price: 90 }), 750);
  assert.equal(optionAtExpiry({ type: 'call', side: 'short', strike: 100, premium: 3, price: 110 }), -700);
  const s = optionSummary({ type: 'put', strike: 100, premium: 2.5 }); assert.equal(s.breakeven, 97.5); assert.equal(s.maxProfit, 9750);
  assert.equal(optionSummary({ type: 'call', side: 'short', strike: 100, premium: 3 }).maxLoss, Infinity);
});
test('RVU: CY2026 conversion factors', () => {
  assert.equal(CF_2026.nonqp, 33.4009); assert.equal(CF_2026.qp, 33.5675);
  near(rvuPayment({ workRvu: 1.92, peRvu: 1.85, mpRvu: 0.13 }).payment, 130.26);
  near(rvuPayment({ workRvu: 1, peRvu: 1, mpRvu: 0, workGpci: 1.1, peGpci: 0.9, cf: 33.4009 }).payment, 66.8018);
});
test('ACT composite: EMR average, halves up; STEM', () => {
  assert.equal(actComposite({ english: 25, math: 26, reading: 24 }).composite, 25);
  assert.equal(actComposite({ english: 30, math: 31, reading: 31 }).composite, 31);
  assert.equal(actComposite({ english: 25, math: 26, reading: 25 }).composite, 25); // 25.33
  assert.equal(actComposite({ english: 26, math: 26, reading: 25, science: 27 }).stem, 27);
  assert.equal(actComposite({ english: 25, math: 26, reading: 24, science: 27 }).legacy, 26);
  assert.equal(actSuperscore([{ english: 30, math: 25, reading: 28 }, { english: 27, math: 29, reading: 26 }]).composite, 29);
  assert.throws(() => actComposite({ english: 37, math: 20, reading: 20 }));
});
