import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paycheck, stateIncomeTax, stateContributions } from '../public/assets/js/calc/paycheck.js';
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);
const P = (a) => paycheck({ gross: 2307.69, periods: 26, ...a }).per;

test('New Jersey: NJ-WT tables, $1,000 allowances, UI/WF/SWF + TDI + FLI', () => {
  near(stateIncomeTax('newjersey', 60000, { njAllowances: 1 }), 1954);        // table A: 795 + 6.1% × 19,000
  near(stateIncomeTax('newjersey', 100000, { njAllowances: 3, status: 'mfj' }), 2867, 1); // table B: 1,830 + 6.1% × 17,000
  const r = P({ state: 'newjersey', stateOpts: { njAllowances: 1 } });
  assert.equal(r.state, 75.15); assert.equal(r.stateOther, 18.66); assert.equal(r.net, 1846.88);
  assert.equal(P({ state: 'newjersey', stateOpts: { njAllowances: 1, njTable: 'C' } }).state, 52.12);
  assert.equal(P({ state: 'newjersey', retirement: 138.46, stateOpts: { njAllowances: 1 } }).net, 1733.47);
  const c = stateContributions('newjersey', 200000);
  near(c.find((x) => x.key === 'ui').annual, 197.2); near(c.find((x) => x.key === 'tdi').annual, 425.04); near(c.find((x) => x.key === 'fli').annual, 425.04);
  const mfj = paycheck({ gross: 100000 / 24, periods: 24, status: 'mfj', state: 'newjersey', stateOpts: { njAllowances: 3 } }).per;
  assert.equal(mfj.state, 119.46); assert.equal(mfj.net, 3387.57);
  assert.equal(paycheck({ gross: 659.2, periods: 52, state: 'newjersey', stateOpts: { njAllowances: 1 } }).per.net, 556.05);
});

test('Washington: no income tax, PFML 1.2% × 70.7% capped, WA Cares 0.58% uncapped', () => {
  const r = P({ state: 'washington' });
  assert.equal(r.state, 0); assert.equal(r.stateOther, 32.96); assert.equal(r.net, 1907.73);
  const c = stateContributions('washington', 200000);
  near(c.find((x) => x.key === 'pfml').annual, 192300 * 0.012 * 0.707); near(c.find((x) => x.key === 'wacares').annual, 1160);
  assert.equal(P({ state: 'washington', stateOpts: { exempt: { wacares: true } } }).net, 1921.11);
  assert.equal(paycheck({ gross: 885.6, periods: 52, state: 'washington' }).per.net, 742.16);
  assert.equal(paycheck({ gross: 709.2, periods: 52, state: 'washington' }).per.net, 602.95);
  assert.equal(paycheck({ gross: 200000 / 26, periods: 26, state: 'washington' }).per.net, 5615.81);
  assert.equal(P({ state: 'washington', retirement: 138.46 }).net, 1785.88);
});
