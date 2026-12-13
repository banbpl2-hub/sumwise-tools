import test from 'node:test';
import assert from 'node:assert/strict';
import { taxEquivalentYield } from '../public/assets/js/calc/tey.js';
import { blendedRate, monthlyPayment } from '../public/assets/js/calc/blended-rate.js';
const close = (a, b, t = 1e-6) => assert.ok(Math.abs(a - b) <= t, `${a} vs ${b}`);

test('TEY textbook: 3% in-state muni, 24% federal + 5% state', () => close(taxEquivalentYield({ yield: 0.03, federal: 0.24, state: 0.05 }).tey, 0.03 / 0.71));
test('TEY federal-only muni, no state tax = y / (1 − f)', () => close(taxEquivalentYield({ yield: 0.03, federal: 0.24, state: 0, bondType: 'muni-out' }).tey, 0.03 / 0.76));
test('TEY out-of-state muni is lower than in-state', () => {
  const a = taxEquivalentYield({ yield: 0.03, federal: 0.24, state: 0.05, bondType: 'muni-out' }).tey;
  const b = taxEquivalentYield({ yield: 0.03, federal: 0.24, state: 0.05, bondType: 'muni-in' }).tey;
  assert.ok(a < b); close(a, 0.03 * 0.95 / 0.71);
});
test('TEY treasury: 4% with 24% fed + 6% state', () => close(taxEquivalentYield({ yield: 0.04, federal: 0.24, state: 0.06, bondType: 'treasury' }).tey, 0.04 * 0.76 / 0.70));
test('TEY with NIIT', () => close(taxEquivalentYield({ yield: 0.035, federal: 0.35, state: 0, niit: true }).tey, 0.035 / (1 - 0.388)));
test('TEY rejects ≥100% tax', () => assert.throws(() => taxEquivalentYield({ yield: 0.03, federal: 0.9, state: 0.2 })));
test('blended rate weighted average', () => {
  const r = blendedRate([{ balance: 300000, rate: 0.03 }, { balance: 50000, rate: 0.085 }]);
  close(r.rate, (9000 + 4250) / 350000); close(r.annualInterest, 13250); close(r.total, 350000);
});
test('blended rate ignores empty rows, rejects none', () => {
  close(blendedRate([{ balance: 1000, rate: 0.05 }, { balance: 0, rate: 0.2 }]).rate, 0.05);
  assert.throws(() => blendedRate([{ balance: 0, rate: 0.05 }]));
});
test('monthly payment textbook: $200,000, 6%, 30y', () => close(monthlyPayment(200000, 0.06, 30), 1199.10, 0.01));
