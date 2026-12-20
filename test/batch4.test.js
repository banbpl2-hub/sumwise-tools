import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseDate as D, pto, vaBackPay, VA_RATES, txSalesTax, dividendProjection, rafter, feetInches, rebarGrid } from '../public/assets/js/calc/batch4.js';
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);

test('PTO: 120 h/yr biweekly, cap 160 (page example)', () => {
  const r = pto({ mode: 'year', amount: 120, periods: 26, hoursPerPeriod: 80, balance: 40, usePerYear: 40, cap: 160, rate: 25 });
  near(r.perPeriod, 4.615, 0.001); near(r.perHour, 0.0577, 0.0001); near(r.endBalance, 120); assert.equal(r.periodsToCap, 39);
  near(r.payoutNow, 1000); near(r.payoutEnd, 3000);
  near(pto({ mode: 'hour', amount: 0.05, periods: 52, hoursPerPeriod: 40 }).perYear, 104);
  // cap stops accrual but never cuts an existing balance
  near(pto({ mode: 'year', amount: 120, periods: 26, balance: 200, cap: 160 }).endBalance, 200);
});

test('VA back pay: 70%, effective 15 Mar 2025, decision 10 Oct 2026 (page example)', () => {
  const r = vaBackPay({ effective: D('2025-03-15'), decision: D('2026-10-10'), rating: 70 });
  assert.equal(r.months, 18); assert.deepEqual(r.start, { y: 2025, m: 4 });
  assert.equal(r.rows[0].months, 8); near(r.rows[0].subtotal, 14073.52); assert.equal(r.rows[1].months, 10); near(r.rows[1].subtotal, 18084.5);
  near(r.total, 32158.02);
  near(vaBackPay({ effective: D('2025-03-15'), decision: D('2026-10-10'), rating: 70, dependents: 100 }).total, 33958.02);
  assert.equal(VA_RATES[2026][9], 4080.37); assert.equal(VA_RATES[2022][0], 165.92);
  assert.throws(() => vaBackPay({ effective: D('2021-05-01'), decision: D('2023-01-01'), rating: 50 }));
  assert.throws(() => vaBackPay({ effective: D('2025-01-01'), decision: D('2025-06-01'), rating: 20, dependents: 50 }));
  // January decision counts through December of the previous year
  assert.equal(vaBackPay({ effective: D('2025-10-20'), decision: D('2026-01-05'), rating: 10 }).months, 2);
});

test('Texas sales tax: 6.25% + local, capped at 8.25%', () => {
  const a = txSalesTax({ amount: 100, local: 0.02 }); near(a.tax, 8.25); near(a.total, 108.25);
  near(txSalesTax({ amount: 108.25, local: 0.02, reverse: true }).price, 100);
  const b = txSalesTax({ amount: 250, local: 0.015 }); near(b.stateTax, 15.625, 0.001); near(b.localTax, 3.75);
  const c = txSalesTax({ amount: 100, local: 0.03 }); assert.equal(c.capped, true); near(c.rate, 0.0825);
});

test('SCHD projection: $10k + $200/mo, 20 years (page example)', () => {
  const r = dividendProjection({ initial: 10000, price: 35, yieldPct: 0.035, divGrowth: 0.06, priceGrowth: 0.04, monthly: 200, years: 20, drip: true });
  near(r.contributed, 58000); near(r.value, 176208, 1); near(r.annualIncome, 9027, 1); near(r.dividends, 63040, 1); near(r.shares, 2297.7, 0.1);
  const n = dividendProjection({ initial: 10000, price: 35, yieldPct: 0.035, divGrowth: 0.06, priceGrowth: 0.04, monthly: 200, years: 20, drip: false });
  near(n.cash, 42334, 1); near(n.value, 137491, 1); near(n.annualIncome, 4875, 1);
});

test('Rafter: 24 ft span, 6/12, 12 in overhang, 1.5 in ridge (page example)', () => {
  const r = rafter({ spanIn: 288, pitch: 6, overhangIn: 12, ridgeIn: 1.5 });
  near(r.run, 143.25); near(r.main, 160.16); near(r.total, 173.57); near(r.angle, 26.57); assert.equal(feetInches(r.main), '13′ 4⅛″'); assert.equal(feetInches(r.total), '14′ 5⅝″');
  near(rafter({ spanIn: 360, pitch: 8, overhangIn: 18, ridgeIn: 1.5 }).total, 237.06);
});

test('Rebar: 20×20 slab, #4 @ 18 in, 3 in cover (page example)', () => {
  const r = rebarGrid({ lengthFt: 20, widthFt: 20, spacingIn: 18, coverIn: 3, size: 4, stockFt: 20, wastePct: 10 });
  assert.equal(r.barsLong, 14); assert.equal(r.barsShort, 14); near(r.net, 546); near(r.total, 600.6); assert.equal(r.sticks, 31); near(r.weight, 401.2);
  const s = rebarGrid({ lengthFt: 24, widthFt: 12, spacingIn: 12, coverIn: 3, size: 3, wastePct: 10 });
  assert.equal(s.barsLong, 12); assert.equal(s.barsShort, 24); near(s.weight, 230.79);
});
