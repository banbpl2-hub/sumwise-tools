import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ctrMetrics } from '../public/assets/js/calc/ctr.js';
import { paycheck, stateIncomeTax } from '../public/assets/js/calc/paycheck.js';

test('CTR worked example: 600 / 25,000, $450', () => {
  const r = ctrMetrics({ impressions: 25000, clicks: 600, cost: 450, targetCtr: 0.03 });
  assert.equal(r.ctr, 0.024); assert.equal(r.cpc, 0.75); assert.equal(r.cpm, 18);
  assert.equal(r.clicksForTarget, 750); assert.equal(r.extraClicks, 150);
});
test('CTR rejects clicks above impressions and zero impressions', () => {
  assert.throws(() => ctrMetrics({ impressions: 10, clicks: 11 }));
  assert.throws(() => ctrMetrics({ impressions: 0, clicks: 0 }));
});
test('CTR with no clicks has no CPC but has CPM', () => {
  const r = ctrMetrics({ impressions: 1000, clicks: 0, cost: 5 });
  assert.equal(r.cpc, null); assert.equal(r.cpm, 5);
});
test('Texas: no state tax, matches page examples', () => {
  assert.equal(stateIncomeTax('texas', 100000), 0);
  assert.equal(paycheck({ gross: 2307.69, periods: 26, state: 'texas' }).per.net, 1940.69);
  assert.equal(paycheck({ gross: 800, periods: 52, state: 'texas' }).per.net, 686.03);
  assert.equal(paycheck({ gross: 4166.67, periods: 24, status: 'mfj', state: 'texas' }).per.net, 3535.25);
  assert.equal(paycheck({ gross: 2307.69, periods: 26, state: 'texas', retirement: 138.46 }).per.net, 1818.84);
});
