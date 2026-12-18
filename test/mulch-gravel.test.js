import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mulch, mulchArea } from '../public/assets/js/calc/mulch.js';
import { stone } from '../public/assets/js/calc/construction2.js';
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);

test('mulch: 12 × 10 ft bed at 3 in = 30 ft³, 1.11 yd³, 15 two-cu-ft bags (page example)', () => {
  const r = mulch({ shape: 'rect', length: 12, width: 10, depthIn: 3 });
  near(r.ft3, 30, 1e-9); near(r.yd3, 1.111, 1e-3); assert.equal(r.bags, 15); near(r.coverageFt2PerYd3, 108, 1e-9);
  assert.equal(mulch({ shape: 'rect', length: 12, width: 10, depthIn: 3, bagFt3: 3 }).bags, 10);
});
test('mulch: top-up from 1 in to 3 in adds 2 in; already deep enough needs none', () => {
  const r = mulch({ shape: 'rect', length: 12, width: 10, depthIn: 3, existingIn: 1 });
  near(r.addIn, 2, 1e-9); near(r.ft3, 20, 1e-9); assert.equal(r.bags, 10);
  assert.equal(mulch({ shape: 'rect', length: 12, width: 10, depthIn: 3, existingIn: 4 }).bags, 0);
});
test('mulch: tree ring 8 ft across with a 1 ft bare circle at 3 in (page example)', () => {
  near(mulchArea({ shape: 'ring', diameter: 8, innerDiameter: 1 }), 49.48, 0.01);
  const r = mulch({ shape: 'ring', diameter: 8, innerDiameter: 1, depthIn: 3 });
  near(r.ft3, 12.37, 0.01); assert.equal(r.bags, 7);
  assert.throws(() => mulchArea({ shape: 'ring', diameter: 2, innerDiameter: 2 }));
});
test('mulch: costs, 400 sq ft at 3 in: 100 ft³ = 3.70 yd³ = 50 bags', () => {
  const r = mulch({ shape: 'area', areaFt2: 400, depthIn: 3, pricePerBag: 4, pricePerYd3: 40, deliveryFee: 50 });
  near(r.yd3, 3.7037, 1e-4); assert.equal(r.bags, 50); near(r.bagCost, 200, 1e-9); near(r.bulkCost, 198.15, 0.01);
});
test('gravel page tables at 139 lb/ft³: per 100 sq ft and patio example', () => {
  for (const [d, t] of [[2, 1.16], [3, 1.74], [4, 2.32], [6, 3.48]]) near(stone({ length: 10, width: 10, depthIn: d }).tons, t, 0.005);
  near(stone({ length: 12, width: 12, depthIn: 4, extraPct: 10 }).tons, 3.67, 0.01);
});
