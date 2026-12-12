import test from 'node:test';
import assert from 'node:assert/strict';
import { coastFire, realRate } from '../public/assets/js/calc/coast-fire.js';
import { accumulate, payout, paymentFromPV, fvAnnuity, pvAnnuity } from '../public/assets/js/calc/annuity.js';
import { parseTime, shiftMinutes, weekTotals, toDecimal } from '../public/assets/js/calc/timecard.js';
import { totalFromSections, estimateFromRaw } from '../public/assets/js/calc/sat.js';
import { propertyTax } from '../public/assets/js/calc/property-tax.js';
const close = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);

test('real rate (Fisher)', () => close(realRate(0.07, 0.03), 0.038835, 1e-6));
test('coast FIRE number', () => {
  const r = coastFire({ currentAge: 30, retireAge: 65, portfolio: 100000, annualContribution: 0, nominalReturn: 0.07, inflation: 0.03, annualExpenses: 40000, withdrawalRate: 0.04 });
  close(r.fireNumber, 1_000_000);
  close(r.coastNumber, 1_000_000 / (1.07 / 1.03) ** 35, 0.5);
  assert.equal(r.rows.length, 36);
  assert.equal(r.reached, r.coastNumber <= 100000);
});
test('coast FIRE required contribution reaches target exactly', () => {
  const r = coastFire({ currentAge: 25, retireAge: 55, portfolio: 10000, nominalReturn: 0.06, inflation: 0.02, annualExpenses: 50000, withdrawalRate: 0.04 });
  const rr = r.realReturn, n = 30;
  const fv = 10000 * (1 + rr) ** n + r.requiredContribution * ((1 + rr) ** n - 1) / rr;
  close(fv, r.fireNumber, 0.5);
});
test('coast FIRE rejects bad ages', () => assert.throws(() => coastFire({ currentAge: 40, retireAge: 40, portfolio: 1, nominalReturn: .05, inflation: .02, annualExpenses: 1 })));
test('annuity FV textbook: $100/mo, 6%, 10y', () => close(fvAnnuity(100, 0.005, 120), 16387.93, 0.01));
test('annuity PV textbook: $1,000/yr 5% 10y', () => close(pvAnnuity(1000, 0.05, 10), 7721.73, 0.01));
test('annuity due = ordinary × (1+i)', () => close(fvAnnuity(1000, 0.05, 10, true), fvAnnuity(1000, 0.05, 10) * 1.05, 1e-6));
test('payment from PV: $100k, 5%/12, 20y', () => close(paymentFromPV(100000, 0.05 / 12, 240), 659.96, 0.01));
test('payout ends at zero', () => { const p = payout({ balance: 250000, annualRate: 0.04, freq: 12, years: 20 }); close(p.schedule.at(-1).balance, 0, 0.01); });
test('deferred payout grows first', () => { const p = payout({ balance: 100000, annualRate: 0.05, freq: 1, years: 10, deferYears: 5 }); close(p.startBalance, 100000 * 1.05 ** 5); });
test('zero rate annuity', () => { const a = accumulate({ initial: 1000, payment: 100, annualRate: 0, freq: 12, years: 1 }); close(a.fv, 2200); close(a.interest, 0); });
test('parse 12h and 24h', () => { assert.equal(parseTime('9:00 PM'), 1260); assert.equal(parseTime('21:00'), 1260); assert.equal(parseTime('12:15 am'), 15); assert.equal(parseTime('25:00'), null); });
test('overnight shift', () => assert.equal(shiftMinutes(parseTime('22:00'), parseTime('06:30'), 30), 480));
test('weekly OT FLSA 40h', () => {
  const t = weekTotals([600, 600, 600, 600, 300].map((m) => ({ minutes: m })), { rate: 20 });
  assert.equal(t.reg, 2400); assert.equal(t.ot, 300); close(t.pay, 40 * 20 + 5 * 30);
});
test('daily OT + DT, no double counting', () => {
  const t = weekTotals([{ minutes: 13 * 60 }], { dailyOT: 8, dailyDT: 12, rate: 10 });
  assert.equal(t.reg, 480); assert.equal(t.ot, 240); assert.equal(t.dt, 60); close(t.pay, 80 + 60 + 20);
});
test('decimal hours', () => assert.equal(toDecimal(465), 7.75));
test('SAT total', () => { assert.equal(totalFromSections(650, 700), 1350); assert.throws(() => totalFromSections(655, 700)); assert.throws(() => totalFromSections(850, 700)); });
test('SAT raw estimate bounded', () => { const e = estimateFromRaw(54, 54); assert.equal(e.mid, 800); assert.equal(e.high, 800); assert.equal(estimateFromRaw(0, 44).low, 200); });
test('property tax percent & mills', () => {
  const a = propertyTax({ marketValue: 400000, rate: 1.2 }); close(a.annual, 4800); close(a.monthly, 400);
  const b = propertyTax({ marketValue: 400000, assessmentRatio: 50, exemptions: 25000, rate: 30, rateType: 'mills' }); close(b.annual, (200000 - 25000) * 0.03);
});
