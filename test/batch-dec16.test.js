import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../public/assets/js/calc/construction.js';
import * as H from '../public/assets/js/calc/health.js';
import { nps, tally } from '../public/assets/js/calc/nps.js';
import { gpa, cumulative } from '../public/assets/js/calc/gpa.js';
import { silverValue, coinValue } from '../public/assets/js/calc/silver.js';
const near = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} ≈ ${b}`);

test('cubic yards: rectangle, circle, 324 ÷ depth coverage', () => {
  near(C.volume({ length: 12, width: 10, depthIn: 3 }).yd3, 30 / 27);
  near(C.volume({ shape: 'circle', diameter: 8, depthIn: 4 }).ft3, Math.PI * 16 * 4 / 12);
  near(C.volume({ length: 324, width: 1, depthIn: 1 }).yd3, 1);
  near(C.volume({ length: 10, width: 10, depthIn: 4 }).yd3, 1.2345679, 1e-6);
  assert.throws(() => C.volume({ length: 1, width: 1, depthIn: 0 }));
});
test('dirt: page example', () => {
  const r = C.dirt({ length: 20, width: 10, depthIn: 6, extraPct: 10, tonsPerYd3: 1.1, bagFt3: 0.75 });
  near(r.yd3, 3.7037, 1e-4); near(r.orderYd3, 4.0741, 1e-4); assert.equal(r.bags, 147); near(r.tons, 4.4815, 1e-4);
});
test('asphalt: 40×12×2 in = 5.8 t; 110 lb/yd²/in shortcut', () => {
  const r = C.asphalt({ length: 40, width: 12, thicknessIn: 2 });
  near(r.tons, 5.8); near(r.lbPerYd2PerIn, 108.75);
  near(C.asphalt({ length: 40, width: 12, thicknessIn: 3 }).tons, 8.7);
});
test('bitumen: page examples', () => {
  const m = C.asphaltMixTonnes({ areaM2: 500, thicknessMm: 40 }); near(m.tonnes, 46.5);
  near(C.bitumenInMix({ mixTonnes: 46.5, binderPct: 5.5 }).kg, 2557.5);
  near(C.sprayedBitumen({ areaM2: 500, rateLm2: 0.27 }).litres, 135);
});
test('board feet: extension examples', () => {
  near(C.boardFeet({ thicknessIn: 2, widthIn: 6, lengthFt: 10 }).total, 10);
  near(C.boardFeet({ thicknessIn: 1, widthIn: 8, lengthFt: 8 }).total, 16 / 3);
  near(C.boardFeet({ thicknessIn: 1, widthIn: 8, lengthFt: 8, pieces: 6, pricePerBf: 5.35 }).cost, 171.2);
});
test('FFMI: page example 180 lb, 5 ft 10, 12%', () => {
  const r = H.ffmi({ weightKg: 180 * 0.45359237, heightM: 70 * 0.0254, bodyFatPct: 12 });
  assert.equal(Math.round(r.ffmi * 10) / 10, 22.7); assert.equal(Math.round(r.normalized * 10) / 10, 22.9);
  near(H.ffmi({ weightKg: 80, heightM: 1.8, bodyFatPct: 20 }).normalized, 64 / 3.24);
});
test('water: NAM adequate intakes', () => {
  near(H.waterIntake({ group: 'f-19+' }).drinks, 2.16); near(H.waterIntake({ group: 'm-19+' }).drinks, 2.96);
  near(H.waterIntake({ group: 'm-19+', exerciseMin: 90, sweatRate: 1 }).exercise, 1.5);
  assert.throws(() => H.waterIntake({ group: 'x' }));
});
test('NPS: SurveyMonkey example 140/40/20 = 60; tally', () => {
  assert.equal(nps({ promoters: 140, passives: 40, detractors: 20 }).score, 60);
  assert.deepEqual(tally([10, 9, 8, 7, 6, 0]), { promoters: 2, passives: 2, detractors: 2 });
  assert.equal(nps({ promoters: 0, passives: 0, detractors: 5 }).score, -100);
  assert.throws(() => tally([11]));
});
test('GPA: albert.io worked example 3.61 / 4.19', () => {
  const r = gpa([{ grade: 'A-', credits: 1, level: 'honors' }, { grade: 'B+', credits: 1, level: 'ap' }, { grade: 'A', credits: 1, level: 'regular' },
    { grade: 'A', credits: 1, level: 'ap' }, { grade: 'B', credits: 1, level: 'ap' }, { grade: 'B+', credits: 1, level: 'honors' }, { grade: 'A', credits: 1, level: 'regular' }]);
  assert.equal(r.unweighted.toFixed(2), '3.61'); assert.equal(r.weighted.toFixed(2), '4.19');
  assert.equal(gpa([{ grade: 'F', credits: 1, level: 'ap' }]).weighted, 0);
  near(cumulative({ priorGpa: 3.5, priorCredits: 12, termGpa: 4, termCredits: 6 }), 11 / 3);
});
test('silver: sterling and coins', () => {
  near(silverValue({ weight: 50, unit: 'g', purity: 0.925, spot: 30 }).value, 44.6092, 1e-4);
  near(coinValue({ coin: 'quarter90', count: 40, spot: 30 }).value, 216.96);
  near(silverValue({ weight: 1, unit: 'ozt', purity: 1 }).pureOzt, 1);
  assert.equal(silverValue({ weight: 1, unit: 'g', purity: 0.999 }).value, null);
});
