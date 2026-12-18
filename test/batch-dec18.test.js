import { test } from 'node:test';
import assert from 'node:assert/strict';
import { wheelOffset, offsetFromBackspacing } from '../public/assets/js/calc/auto.js';
import { bricks, linearFeet, linearFeetFromArea, tankVolume } from '../public/assets/js/calc/construction3.js';
import { parallel, missingParallel, awgDiameterIn, awgCmil, wireSize, voltageDrop } from '../public/assets/js/calc/electrical.js';
const near = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} ≈ ${b}`);

test('wheel offset: 8 in +45 → 9 in +35 (page example)', () => {
  const r = wheelOffset({ widthIn: 8, offsetMm: 45, newWidthIn: 9, newOffsetMm: 35 });
  near(r.old.backspacing, 6.2717, 1e-3); near(r.new.backspacing, 6.3780, 1e-3); near(r.innerMm, 2.7, 0.05); near(r.outerMm, 22.7, 0.05);
  near(offsetFromBackspacing({ widthIn: 9, backspacingIn: 5 }), 0, 1e-9); near(offsetFromBackspacing({ widthIn: 9, backspacingIn: 4.5 }), -12.7, 1e-9);
  near(wheelOffset({ widthIn: 8, offsetMm: 40, newWidthIn: 8, newOffsetMm: 30 }).outerMm, 10, 1e-9);
});
test('bricks: BIA TN10 modular 6.75/ft², page example and FAQ', () => {
  const r = bricks({ lengthFt: 20, heightFt: 8, openingsFt2: 21 });
  near(r.netBricks, 938.25, 1e-9); assert.equal(r.order, 986); near(r.mortarFt3, 7.60, 0.01); near(r.mortarOrderFt3, 8.74, 0.01);
  const f = bricks({ lengthFt: 10, heightFt: 8 }); assert.equal(f.netBricks, 540); assert.equal(f.order, 567);
  assert.throws(() => bricks({ lengthFt: 2, heightFt: 2, openingsFt2: 10 }));
  assert.equal(bricks({ lengthFt: 10, heightFt: 10, custom: { lengthIn: 7.625, heightIn: 2.25, jointIn: 0.375 } }).mortarFt3, null);
});
test('linear feet: pieces and deck example', () => {
  assert.equal(linearFeet([{ length: 8, unit: 'ft', qty: 12 }, { length: 10, unit: 'ft', qty: 6 }]).feet, 156);
  near(linearFeet([{ length: 36, unit: 'in', qty: 1 }, { length: 1, unit: 'm', qty: 1 }]).feet, 3 + 3.28084, 1e-4);
  const d = linearFeetFromArea({ areaFt2: 192, coverageIn: 5.625, wastePct: 10, boardLengthFt: 16 });
  near(d.feet, 409.6, 1e-9); near(d.order, 450.56, 1e-9); assert.equal(d.boards, 29);
});
test('tank volume: horizontal 48×72 in = 564 gal; 12 in fill = 110.27 gal; half = 282', () => {
  const t = tankVolume({ shape: 'horizontal', unit: 'in', diameter: 48, length: 72, fill: 12 });
  near(t.total.gal, 564.02); near(t.filled.gal, 110.27); near(t.pct, 0.1955, 1e-3);
  near(tankVolume({ shape: 'horizontal', unit: 'in', diameter: 48, length: 72, fill: 24 }).filled.gal, 282.01);
  near(tankVolume({ shape: 'rect', unit: 'in', length: 48, width: 24, height: 30 }).total.gal, 149.61);
  near(tankVolume({ shape: 'vertical', unit: 'ft', diameter: 1, height: 1 }).total.gal, Math.PI / 4 * 1728 / 231, 1e-9);
  const c = tankVolume({ shape: 'capsule', unit: 'in', diameter: 24, length: 0, fill: 12 }); near(c.filled.in3, c.total.in3 / 2, 1e-6);
  near(tankVolume({ shape: 'rect', unit: 'cm', length: 10, width: 10, height: 10 }).total.l, 1, 1e-9);
});
test('parallel resistors: OpenStax 10/25/15 Ω at 3 V; missing resistor', () => {
  const r = parallel([10, 25, 15], { voltage: 3 });
  near(r.req, 4.839, 1e-3); near(r.current, 0.62, 0.001); assert.deepEqual(r.branches.map((b) => +b.current.toFixed(2)), [0.3, 0.12, 0.2]); near(r.power, 1.86, 1e-9);
  near(parallel([100, 100]).req, 50, 1e-12); near(missingParallel({ target: 100, known: [150] }), 300, 1e-9);
  assert.throws(() => missingParallel({ target: 200, known: [150] }));
});
test('wire: AWG geometry matches NBS Handbook 100; 20 A / 100 ft / 120 V → 8 AWG', () => {
  near(awgDiameterIn(14) * 1000, 64.1, 0.05); near(awgDiameterIn(-3), 0.46, 1e-9); near(awgDiameterIn(36), 0.005, 1e-12);
  near(10.371 / awgCmil(10) * 1000, 0.9988, 1e-4); near(10.371 / awgCmil(14) * 1000, 2.525, 1e-3);
  const w = wireSize({ amps: 20, lengthFt: 100, volts: 120 });
  assert.equal(w.pick.label, '8 AWG'); near(w.rows[1].pct, 6.44, 0.01); near(w.rows[2].pct, 4.05, 0.01); near(w.rows[3].pct, 2.55, 0.01);
  const three = voltageDrop({ amps: 10, lengthFt: 100, volts: 208, phase: 'three', cmil: 10000, tempC: 20 });
  near(three.vd, Math.sqrt(3) * 100 * 10 * 10.371 / 10000, 1e-9);
  assert.ok(wireSize({ amps: 20, lengthFt: 100, volts: 120, metal: 'aluminum' }).pick.cmil > w.pick.cmil);
});
import { qocFromHours, overtimeDeduction } from '../public/assets/js/calc/overtime-tax.js';
test('no tax on overtime: IRC §225 cap, phase-out and page examples', () => {
  const h = qocFromHours({ regularRate: 25, otHoursPerWeek: 6, weeks: 50 });
  assert.equal(h.overtimePay, 11250); assert.equal(h.qoc, 3750);
  const a = overtimeDeduction({ qoc: 3750, magi: 70000, marginalRate: 0.22 }); assert.equal(a.deduction, 3750); near(a.taxSaved, 825, 1e-9);
  const b = overtimeDeduction({ qoc: 30000, status: 'mfj', magi: 320000, marginalRate: 0.24 }); assert.equal(b.deduction, 23000); near(b.taxSaved, 5520, 1e-9);
  assert.equal(overtimeDeduction({ qoc: 14000, magi: 180000 }).deduction, 9500);
  assert.equal(overtimeDeduction({ qoc: 14000, magi: 275000 }).deduction, 0);
  assert.equal(overtimeDeduction({ qoc: 30000, status: 'mfj', magi: 550000 }).deduction, 0);
  assert.equal(overtimeDeduction({ qoc: 20000, status: 'hoh', magi: 100000 }).deduction, 12500);
  assert.throws(() => overtimeDeduction({ qoc: 1000, status: 'mfs' }));
  // FAQ: $20/h, 10 OT hours, only the $10/h premium counts (FS-2026-13 A16 example: $100)
  assert.equal(qocFromHours({ regularRate: 20, otHoursPerWeek: 10, weeks: 1 }).qoc, 100);
});
