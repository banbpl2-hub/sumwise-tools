import { test } from 'node:test';
import assert from 'node:assert/strict';
import { paycheck, stateIncomeTax } from '../public/assets/js/calc/paycheck.js';
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);
const P = (a) => paycheck({ gross: 2307.69, periods: 26, ...a }).per;

test('Pennsylvania: 3.07% of compensation, 401(k) not excluded, UC 0.07%, local EIT + LST', () => {
  const r = P({ state: 'pennsylvania', stateOpts: { localRate: 1 } });
  assert.equal(r.state, 70.85); assert.equal(r.local, 23.08); assert.equal(r.stateOther, 1.62); assert.equal(r.net, 1845.14);
  assert.equal(P({ state: 'pennsylvania', retirement: 138.46, stateOpts: { localRate: 1 } }).state, 70.85);
  assert.equal(P({ state: 'pennsylvania', health: 100, stateOpts: {} }).state, round(0.0307 * (2307.69 - 100)));
  assert.equal(P({ state: 'pennsylvania', stateOpts: { localRate: 3.735 } }).net, 1782.03);
  assert.equal(P({ state: 'pennsylvania', stateOpts: { localRate: 1, localFlat: 52 } }).local, 25.08);
});
function round(v) { return Math.round(v * 100) / 100; }
test('Illinois: IL-700-T method, $2,925 basic, $1,000 additional', () => {
  near(stateIncomeTax('illinois', 60000, { ilBasic: 1 }), 2825.21);
  assert.equal(P({ state: 'illinois', stateOpts: { ilBasic: 1 } }).state, 108.66);
  near((2307.69 - 2925 / 26) * 0.0495, 108.66); // booklet per-period method
  near(stateIncomeTax('illinois', 60000, { ilBasic: 1, ilAdditional: 1 }), (60000 - 2925 - 1000) * 0.0495);
  assert.equal(paycheck({ gross: 600, periods: 52, state: 'illinois', stateOpts: { ilBasic: 1 } }).per.net, 498.41);
});
test('Ohio: Aug 2026 optional computer formula, $650 exemptions', () => {
  near(stateIncomeTax('ohio', 60000, { ohExemptions: 1 }), 1412.47);
  near(stateIncomeTax('ohio', 26700, { ohExemptions: 1 }), 416.80);
  near(stateIncomeTax('ohio', 20000, { ohExemptions: 0 }), 320);
  near(stateIncomeTax('ohio', 150650, { ohExemptions: 1 }), 2627.91 + 0.034 * 50000);
  assert.equal(P({ state: 'ohio', stateOpts: { ohExemptions: 1, localRate: 2.5 } }).net, 1828.67);
  assert.equal(P({ state: 'ohio', stateOpts: { ohExemptions: 1, localRate: 2, localRate2: 1 } }).local, 69.23);
});
test('Massachusetts: Circular M (FICA ≤ $2,000, exemption factor, 5% + 4% surtax), PFML 0.46%', () => {
  const r = P({ state: 'massachusetts', stateOpts: { maExemptions: 1 } });
  assert.equal(r.state, 103.08); assert.equal(r.stateOther, 10.62); assert.equal(r.net, 1826.99);
  near(stateIncomeTax('massachusetts', 0, { ficaWages: 60000, ficaTax: 4590, maExemptions: 1 }), 2680);
  near(stateIncomeTax('massachusetts', 0, { ficaWages: 60000, ficaTax: 4590, maExemptions: 3 }), (60000 - 2000 - 6400) * 0.05);
  near(stateIncomeTax('massachusetts', 0, { ficaWages: 60000, ficaTax: 4590, maExemptions: 2, maHoh: true, maBlind: 1 }), (60000 - 2000 - 5400) * 0.05 - 230);
  near(stateIncomeTax('massachusetts', 0, { ficaWages: 1500000, ficaTax: 30000, maExemptions: 1 }), (1500000 - 6400) * 0.05 + (1500000 - 6400 - 1107750) * 0.04);
  assert.equal(P({ state: 'massachusetts', retirement: 138.46, stateOpts: { maExemptions: 1 } }).state, 103.08); // 401(k) not excluded
  near(paycheck({ gross: 300000 / 26, periods: 26, state: 'massachusetts', stateOpts: {} }).annual.stateOther, 0.0046 * 192300);
});
