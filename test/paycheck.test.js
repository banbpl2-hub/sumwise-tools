import test from 'node:test';
import assert from 'node:assert/strict';
import { federalIncomeTax, ficaTaxes, stateIncomeTax, paycheck, grossFromHourly } from '../public/assets/js/calc/paycheck.js';
import { FEDERAL } from '../public/assets/js/calc/rates/2027.js';
const close = (a, b, t = 0.01) => assert.ok(Math.abs(a - b) <= t, `${a} vs ${b}`);

test('federal tables are internally consistent (tentative amounts chain)', () => {
  for (const sched of ['standard', 'step2']) for (const st of ['mfj', 'single', 'hoh']) {
    const rows = FEDERAL[sched][st];
    for (let i = 1; i < rows.length - 1; i++) close(rows[i][1] + rows[i][2] * (rows[i + 1][0] - rows[i][0]), rows[i + 1][1], 1);
  }
});
test('federal: single $60,000, standard', () => {
  // adjusted = 60,000 - 8,600 = 51,400 → 1,280 + 12% × (51,400 − 20,800) = 4,952
  close(federalIncomeTax({ wages: 60000, status: 'single' }), 4952);
});
test('federal: MFJ $100,000 with $4,000 credits', () => {
  // adjusted = 87,100 → 2,560 + 12% × (87,100 − 45,900) = 7,504 − 4,000 = 3,504
  close(federalIncomeTax({ wages: 100000, status: 'mfj', credits: 4000 }), 3504);
});
test('federal never negative', () => assert.equal(federalIncomeTax({ wages: 5000, credits: 2000 }), 0));
test('FICA under and over wage base, additional Medicare', () => {
  let f = ficaTaxes(50000); close(f.ss, 3100); close(f.medicare, 725);
  f = ficaTaxes(250000); close(f.ss, 11922.6); close(f.medicare, 3625 + 450);
});
test('Virginia: $60,000, 1 exemption', () => {
  // T = 60,000 − 9,200 − 930 = 49,870 → 720 + 5.75% × 32,870 = 2,610.03
  close(stateIncomeTax('virginia', 60000, { exemptions: 1 }), 2610.03);
});
test('Utah: $60,000 single, allowance fully phased out', () => {
  // tax 2,670; allowance 485 − 1.3% × (60,000 − 9,348) < 0 → 0; withholding 2,670
  close(stateIncomeTax('utah', 60000, { status: 'single' }), 2670);
});
test('Utah: low wage keeps part of allowance', () => {
  // 15,000: tax 667.5; allowance 485 − 1.3% × 5,652 = 411.52 → 255.98
  close(stateIncomeTax('utah', 15000, { status: 'single' }), 255.98);
});
test('paycheck: 401(k) cuts income tax not FICA; health cuts both', () => {
  const a = paycheck({ gross: 2000, periods: 26, retirement: 100, health: 50, state: 'virginia', stateOpts: { exemptions: 1 } });
  close(a.annual.incomeWages, 1850 * 26); close(a.annual.ficaWages, 1950 * 26);
  close(a.per.net, a.per.gross - a.per.totalTaxes - 150, 0.02);
});
test('paycheck rejects pre-tax above gross', () => assert.throws(() => paycheck({ gross: 100, retirement: 200 })));
test('hourly gross with overtime', () => close(grossFromHourly({ rate: 20, hours: 80, overtimeHours: 4 }), 1720));
test('Georgia: $60,000 single, no allowances', () => close(stateIncomeTax('georgia', 60000, { gaStatus: 'single' }), 2245.5));
test('Georgia: $80,000 MFJ one earner, 2 dependents', () => close(stateIncomeTax('georgia', 80000, { gaStatus: 'mfj1', allowances: 2 }), 1996));
test('Georgia never negative', () => assert.equal(stateIncomeTax('georgia', 10000, { gaStatus: 'single' }), 0));
test('Alabama: $60,000 S, federal $4,952 deducted', () => close(stateIncomeTax('alabama', 60000, { alStatus: 'S', federal: 4952 }), 2512.4));
test('Alabama: $30,000 M, 2 dependents, sliding standard deduction', () => close(stateIncomeTax('alabama', 30000, { alStatus: 'M', dependents: 2, federal: 0 }), 823.75));
test('Alabama standard deduction floors and maximums', () => {
  // S at $25,000 → $3,000 max; tax on 25,000−3,000−1,500 = 20,500 → 110 + 5% × 17,500 = 985
  close(stateIncomeTax('alabama', 25000, { alStatus: 'S', federal: 0 }), 985);
  // MS at $20,000 → floor $2,500; 20,000−2,500−1,500 = 16,000 → 110 + 5% × 13,000 = 760
  close(stateIncomeTax('alabama', 20000, { alStatus: 'MS', federal: 0 }), 760);
});
test('paycheck: Alabama uses federal withholding and local occupational tax', () => {
  const r = paycheck({ gross: 60000 / 26, periods: 26, state: 'alabama', stateOpts: { alStatus: 'S', localRate: 1 } });
  close(r.annual.state, stateIncomeTax('alabama', 60000, { alStatus: 'S', federal: r.annual.federal }), 0.01);
  close(r.per.local, 600 / 26, 0.01);
});
