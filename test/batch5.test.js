import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recessedLights, simplifyRadical, formatRadical, describe, parseData, seMean, seProportion, tCritical, zCritical, ufCollegeGpa, ufAdmissionsGpa } from '../public/assets/js/calc/batch5.js';
const near = (a, b, e = 0.001) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);

test('Recessed lighting: 15 × 12 living room, 8 ft ceiling (page example)', () => {
  const r = recessedLights({ lengthFt: 15, widthFt: 12, ceilingFt: 8, fc: 15, lumensPerLight: 650 });
  assert.equal(r.cols, 4); assert.equal(r.rows, 3); assert.equal(r.gridCount, 12);
  near(r.spacingX, 3.75); near(r.wallX, 1.875); near(r.wallY, 2);
  assert.equal(r.lumens, 2700); near(r.lumensNeededEach, 225); assert.equal(r.lumenCount, 5); near(r.gridFc, 43.33, 0.01);
  // FAQ: 12 × 12 bedroom → 3 × 3
  assert.equal(recessedLights({ lengthFt: 12, widthFt: 12, ceilingFt: 8, fc: 10, lumensPerLight: 500 }).gridCount, 9);
  assert.equal(recessedLights({ lengthFt: 20, widthFt: 10, ceilingFt: 10, fc: 30, lumensPerLight: 800, spacingFt: 5 }).gridCount, 8);
  assert.throws(() => recessedLights({ lengthFt: 10, widthFt: 10, ceilingFt: 4, fc: 10, lumensPerLight: 500 }));
});

test('Radicals: page table', () => {
  const f = (radicand, index = 2, coefficient = 1) => { const s = simplifyRadical({ radicand, index, coefficient }); return [formatRadical(s), s.decimal ?? s.imagDecimal]; };
  const cases = [[[72], '6√2', 8.4853], [[50], '5√2', 7.0711], [[12, 2, 3], '6√3', 10.3923], [[54, 3], '3∛2', 3.7798], [[-16, 3], '−2∛2', -2.5198], [[48, 4], '2∜3', 2.6321], [[64, 6], '2', 2], [[17], '√17', 4.1231], [[9, 4], '√3', 1.7321], [[-50], '5i√2', 7.0711]];
  for (const [args, txt, dec] of cases) { const [t, d] = f(...args); assert.equal(t, txt); near(d, dec, 0.0001); }
  assert.equal(simplifyRadical({ radicand: 0 }).outside, 0);
  assert.throws(() => simplifyRadical({ radicand: 2.5 }));
  assert.throws(() => simplifyRadical({ radicand: 8, index: 1 }));
});

test('Standard error: raw data, SD and n, proportion (page examples)', () => {
  const d = describe(parseData('4, 8, 6, 5, 3, 7, 9, 6'));
  assert.equal(d.n, 8); assert.equal(d.mean, 6); near(d.sd, 2);
  const m = seMean({ sd: d.sd, n: d.n }); near(m.se, 0.7071, 0.0001); near(m.t, 2.365, 0.001); near(m.margin, 1.672, 0.001);
  near(seMean({ sd: 15, n: 25 }).se, 3);
  near(tCritical(0.95, 9), 2.262, 0.001); near(tCritical(0.99, 4), 4.604, 0.001); near(zCritical(0.95), 1.96, 0.001); near(zCritical(0.9), 1.645, 0.001);
  const p = seProportion({ successes: 120, n: 400 }); near(p.se, 0.0229, 0.0001); near(p.margin, 0.0449, 0.0001); assert.equal(p.okNormal, true);
  assert.equal(seProportion({ successes: 3, n: 50 }).okNormal, false);
  assert.throws(() => parseData('1, two, 3')); assert.throws(() => describe([5]));
});

test('UF GPA: college scale and admissions recalculation (page examples)', () => {
  const c = ufCollegeGpa([{ grade: 'A', credits: 3 }, { grade: 'B+', credits: 4 }, { grade: 'A-', credits: 3 }, { grade: 'C+', credits: 3 }, { grade: 'S', credits: 1 }]);
  near(c.points, 43.32); assert.equal(c.credits, 13); assert.equal(c.excluded, 1); near(c.gpa, 3.3323, 0.0001);
  near(ufCollegeGpa([{ grade: 'A', credits: 3 }], { priorGpa: 3, priorCredits: 9 }).cumulative, 3.25);
  const a = ufAdmissionsGpa([
    { grade: 'A', level: 'honors', core: true, credits: 1 }, { grade: 'B', level: 'regular', core: true, credits: 1 }, { grade: 'A', level: 'ap', core: true, credits: 1 },
    { grade: 'B', level: 'ap', core: true, credits: 1 }, { grade: 'A', level: 'regular', core: true, credits: 1 }, { grade: 'A', level: 'ap', core: false, credits: 1 },
    { grade: 'A', level: 'honors', core: false, credits: 1 }, { grade: 'A', level: 'regular', core: false, credits: 1 }, { grade: 'A', level: 'de', core: false, credits: 1 }]);
  near(a.gpa, 4.25); near(a.points, 25.5); assert.equal(a.credits, 6);
  // no weight on a failing grade; dual enrollment in a core subject gets +1.0
  near(ufAdmissionsGpa([{ grade: 'F', level: 'ap', core: true, credits: 1 }, { grade: 'B', level: 'de', core: true, credits: 1 }]).gpa, 2);
  assert.throws(() => ufAdmissionsGpa([{ grade: 'A', level: 'regular', core: false, credits: 1 }]));
});
