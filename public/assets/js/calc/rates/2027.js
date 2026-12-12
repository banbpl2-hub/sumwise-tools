// ─────────────────────────────────────────────────────────────
// 2027 payroll tax rate tables. VERSIONED: copy this file to
// 2028.js for the next tax year; never edit past years.
// Every value has a source. `reviewBy` makes the build warn
// when the table is due for a check.
// ─────────────────────────────────────────────────────────────
export const TAX_YEAR = 2027;

// IRS Publication 15-T (2027), Section 1, Annual Percentage Method
// Tables for Automated Payroll Systems (Form W-4 2020 or later).
// Rows: [wage at least (A), tentative amount (C), rate (D)]
export const FEDERAL = {
  meta: {
    source: 'IRS Publication 15-T (2027), Worksheet 1A and Annual Percentage Method Tables',
    url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf',
    verified: '2026-12-12', reviewBy: '2027-03-31',
  },
  step1g: { mfj: 12900, other: 8600 },
  standard: {
    mfj: [[0, 0, 0], [20300, 0, 0.10], [45900, 2560, 0.12], [124350, 11974, 0.22], [238550, 37098, 0.24], [436950, 84714, 0.32], [549400, 120698, 0.35], [813950, 213290.5, 0.37]],
    single: [[0, 0, 0], [8000, 0, 0.10], [20800, 1280, 0.12], [60025, 5987, 0.22], [117125, 18549, 0.24], [216325, 42357, 0.32], [272550, 60349, 0.35], [669375, 199237.75, 0.37]],
    hoh: [[0, 0, 0], [16325, 0, 0.10], [34575, 1825, 0.12], [85975, 7993, 0.22], [125425, 16672, 0.24], [224625, 40480, 0.32], [280875, 58480, 0.35], [677675, 197360, 0.37]],
  },
  step2: {
    mfj: [[0, 0, 0], [16600, 0, 0.10], [29400, 1280, 0.12], [68625, 5987, 0.22], [125725, 18549, 0.24], [224925, 42357, 0.32], [281150, 60349, 0.35], [413425, 106645.25, 0.37]],
    single: [[0, 0, 0], [8300, 0, 0.10], [14700, 640, 0.12], [34313, 2993.5, 0.22], [62863, 9274.5, 0.24], [112463, 21178.5, 0.32], [140575, 30174.5, 0.35], [338988, 99618.88, 0.37]],
    hoh: [[0, 0, 0], [12463, 0, 0.10], [21588, 912.5, 0.12], [47288, 3996.5, 0.22], [67013, 8336, 0.24], [116613, 20240, 0.32], [144738, 29240, 0.35], [343138, 98680, 0.37]],
  },
};

// SSA, Cost-of-Living Increase and Other Determinations for 2027 (wage base);
// rates per IRS Publication 15. Additional Medicare: employers withhold 0.9%
// on wages over $200,000 in a calendar year, regardless of filing status.
export const FICA = {
  meta: {
    source: 'Social Security Administration, 2027 contribution and benefit base; IRS Publication 15',
    url: 'https://public-inspection.federalregister.gov/2026-21796.pdf',
    verified: '2026-12-12', reviewBy: '2027-10-31',
  },
  ssRate: 0.062, ssWageBase: 192300, medicareRate: 0.0145, addlMedicareRate: 0.009, addlMedicareThreshold: 200000,
};

export const STATES = {
  // Virginia Tax employer formula (Employer Withholding Tables): annualize, subtract
  // standard deduction + $930 per personal/dependent exemption + $800 per age-65/blind
  // exemption, apply 2/3/5/5.75% brackets. 2027 standard deduction $9,200 per the
  // 2026 Appropriation Act (HB 30, Sp. Sess. I, Ch. 1), Virginia Tax Legislative Summary 26-82.
  virginia: {
    name: 'Virginia', abbr: 'VA', type: 'brackets',
    meta: {
      source: 'Virginia Tax employer withholding formula; 2027 standard deduction from Virginia Tax 2026 Legislative Summary',
      urls: ['https://www.tax.virginia.gov/sites/default/files/vatax-pdf/employer-withholding-tables.pdf', 'https://www.tax.virginia.gov/laws-rules-decisions/legislative-summaries/26-82'],
      verified: '2026-12-12', reviewBy: '2027-02-28',
      note: 'Virginia Tax had not published 2027 employer withholding tables on 12 Dec 2026. This applies the 2027 standard deduction set by law to the current official formula.',
    },
    standardDeduction: 9200, personalExemption: 930, ageBlindExemption: 800,
    brackets: [[0, 0, 0.02], [3000, 60, 0.03], [5000, 120, 0.05], [17000, 720, 0.0575]],
  },
  // Utah State Tax Commission Publication 14 (Rev. 04/26), Schedule 7 (annual).
  utah: {
    name: 'Utah', abbr: 'UT', type: 'utah',
    meta: {
      source: 'Utah State Tax Commission, Publication 14 Withholding Tax Guide (Rev. 04/26), annual schedule',
      urls: ['https://tax.utah.gov/forms-pubs/pub-14'],
      verified: '2026-12-12', reviewBy: '2027-04-30',
      note: 'Utah has cut its rate in each of the last six years, usually by law passed in the first months of the year. Check for a 2027 change after the legislative session.',
    },
    rate: 0.0445, phaseoutRate: 0.013,
    allowance: { single: 485, married: 970 }, threshold: { single: 9348, married: 18696 },
  },
};
