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
  // Georgia DOR Employer's Withholding Tax Guide (2026, revised June 2026), percentage method:
  // (annual wages − standard deduction − $5,000 × dependents/additional allowances) × 4.99%.
  // HB 463 allows a further 0.125-point cut and higher deductions from 1 Jan 2027 only if revenue
  // triggers are met; DOR had not announced 2027 figures on 12 Dec 2026.
  georgia: {
    name: 'Georgia', abbr: 'GA', type: 'flat-deduction',
    meta: {
      source: "Georgia Department of Revenue, Employer's Withholding Tax Guide 2026 (revised June 2026)",
      urls: ['https://dor.georgia.gov/document/document/2026-employers-tax-guide-updated-june-2026/download', 'https://www.legis.ga.gov/api/legislation/document/20252026/249080'],
      verified: '2026-12-12', reviewBy: '2027-01-31',
      note: 'Uses the 2026 rate and deductions. HB 463 may cut the rate and raise deductions for 2027 if revenue triggers are met.',
    },
    rate: 0.0499, allowance: 5000,
    standardDeduction: { single: 15000, mfs: 15000, mfj1: 30000 },
  },
  // Alabama DOR Withholding Tax Tables and Instructions (revised January 2026), annualized formula.
  alabama: {
    name: 'Alabama', abbr: 'AL', type: 'alabama',
    meta: {
      source: 'Alabama Department of Revenue, Withholding Tax Tables and Instructions for Employers (revised January 2026)',
      urls: ['https://www.revenue.alabama.gov/wp-content/uploads/2026/01/whbooklet_0126.pdf'],
      verified: '2026-12-12', reviewBy: '2027-02-28',
      note: 'ALDOR usually republishes the booklet each January; check the 2027 edition.',
    },
    // [max, maxAtOrBelow, step, cutPerStep, floor, floorFrom]
    standardDeduction: {
      '0': [3000, 25999, 500, 25, 2500, 35500], S: [3000, 25999, 500, 25, 2500, 35500],
      MS: [4250, 12999, 250, 88, 2500, 17750], M: [8500, 25999, 500, 175, 5000, 35500], H: [5200, 25999, 500, 135, 2500, 35500],
    },
    personalExemption: { '0': 0, S: 1500, MS: 1500, M: 3000, H: 3000 },
    dependent: [[50000, 1000], [100000, 500], [Infinity, 300]],
    brackets: { single: [[0, 0, 0.02], [500, 10, 0.04], [3000, 110, 0.05]], married: [[0, 0, 0.02], [1000, 20, 0.04], [6000, 220, 0.05]] },
  },
  // Texas: no personal income tax. Texas Constitution Art. 8, Sec. 24-a (Proposition 4, approved Nov. 5, 2019).
  texas: {
    name: 'Texas', abbr: 'TX', type: 'none',
    meta: {
      source: 'Texas Constitution, Article 8, Section 24-a; Texas Workforce Commission, Unemployment Tax Basics',
      urls: ['https://statutes.capitol.texas.gov/Docs/CN/htm/CN.8.htm#8.24-a', 'https://www.twc.texas.gov/programs/unemployment-tax/unemployment-tax-basics'],
      verified: '2026-12-16', reviewBy: '2027-12-31',
      note: 'Texas has no wage income tax and its constitution bars one. Only federal tables change each year.',
    },
  },
  // Florida: no personal income tax. Florida Constitution Art. VII, Sec. 5(a).
  florida: {
    name: 'Florida', abbr: 'FL', type: 'none',
    meta: {
      source: 'Florida Constitution, Article VII, Section 5; Florida Department of Revenue, Reemployment Tax',
      urls: ['https://www.flsenate.gov/Laws/Constitution', 'https://floridarevenue.com/taxes/taxesfees/pages/rt_rate.aspx'],
      verified: '2026-12-16', reviewBy: '2027-12-31',
      note: 'Florida has no tax on the income of natural persons. Only federal tables change each year.',
    },
  },
  // Michigan Treasury: flat rate after $ per MI-W4 exemption. 2026 values (rate 4.25%, exemption $5,900).
  michigan: {
    name: 'Michigan', abbr: 'MI', type: 'flat-exemption',
    meta: {
      source: 'Michigan Department of Treasury, Withholding Tax Information by Calendar Year (2026: rate 4.25%, personal exemption $5,900)',
      urls: ['https://www.michigan.gov/taxes/business-taxes/withholding/calendar-year-tax-information'],
      verified: '2026-12-16', reviewBy: '2027-01-31',
      note: 'Treasury publishes the 2027 exemption amount (indexed for inflation) and confirms the rate around the start of each year. Update when the 2027 guide (Form 446) is out.',
    },
    rate: 0.0425, exemption: 5900,
  },
  // Pennsylvania Department of Revenue: 3.07% of compensation; employee UC contribution 0.07% of gross wages (PA L&I).
  pennsylvania: {
    name: 'Pennsylvania', abbr: 'PA', type: 'pa', rate: 0.0307,
    employeeContribution: { rate: 0.0007, label: 'PA unemployment (UC) 0.07%' },
    meta: {
      source: 'PA Department of Revenue, Employer Withholding (3.07%); PA Department of Labor & Industry, employee UC contribution 0.07%',
      urls: ['https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/employer-withholding', 'https://www.pa.gov/agencies/dli/resources/for-employers-and-educators/how-to-file/uc-tax/calculating-contributions--penalties-and-interest.html'],
      verified: '2026-12-17', reviewBy: '2027-03-31',
      note: 'Rate unchanged since 2004. Employee UC rate is set each year by L&I; confirm the 2027 rate.',
    },
  },
  // Illinois Booklet IL-700-T (2026): 4.95%, basic allowance $2,925, additional allowance $1,000. 2027 booklet not yet published.
  illinois: {
    name: 'Illinois', abbr: 'IL', type: 'illinois', rate: 0.0495, basicAllowance: 2925, additionalAllowance: 1000,
    meta: {
      source: 'Illinois Department of Revenue, Booklet IL-700-T, effective January 1, 2026',
      urls: ['https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html'],
      verified: '2026-12-17', reviewBy: '2027-01-31',
      note: 'The basic allowance is indexed each year; update to the 2027 IL-700-T when IDOR publishes it.',
    },
  },
  // Ohio Department of Taxation optional computer formula, effective August 1, 2026 ($650 per IT 4 exemption).
  ohio: {
    name: 'Ohio', abbr: 'OH', type: 'ohio', exemption: 650,
    brackets: [[0, 0, 0.016], [26050, 416.80, 0.0299], [100000, 2627.91, 0.034]],
    meta: {
      source: 'Ohio Department of Taxation, Employer Withholding Taxes: Optional Computer Formula (Rev. 07/26, effective August 1, 2026)',
      urls: ['https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/employer_withholding/2026%20Withholding%20Tables/WHT_OptionalComputerFormula_2026.pdf'],
      verified: '2026-12-17', reviewBy: '2027-03-31',
      note: 'Withholding rates (1.6/2.99/3.4%) differ from the 2.75% annual rate on income over $26,050. Check for a 2027 table.',
    },
  },
  // Massachusetts Circular M, effective January 1, 2026 (5%; 4% surtax over $1,107,750); PFML employee share 0.46% for 2027.
  massachusetts: {
    name: 'Massachusetts', abbr: 'MA', type: 'massachusetts', rate: 0.05, surtaxRate: 0.04, surtaxThreshold: 1107750,
    ficaDeductionMax: 2000, exemptionOne: 4400, exemptionPer: 1000, exemptionBase: 3400, hohCredit: 120, blindCredit: 110,
    employeeContribution: { rate: 0.0046, cap: 192300, label: 'MA paid family & medical leave 0.46%' },
    meta: {
      source: 'Massachusetts DOR Circular M (effective January 1, 2026); Department of Family and Medical Leave 2027 contribution rates',
      urls: ['https://www.mass.gov/doc/massachusetts-circular-m-income-tax-withholding-tables-at-50-effective-january-1-2026/download', 'https://www.mass.gov/info-details/calculate-employer-paid-family-and-medical-leave-contributions'],
      verified: '2026-12-17', reviewBy: '2027-01-31',
      note: 'Surtax threshold is indexed yearly; update when the 2027 Circular M is final. PFML employee share 0.18% medical + 0.28% family for 2027.',
    },
  },
  // New Jersey: NJ-WT percentage method tables (wages paid on and after October 1, 2020; still current in the
  // September 2025 NJ-WT). $1,000 per NJ-W4 allowance (annual). 2027 worker contributions from NJDOL.
  newjersey: {
    name: 'New Jersey', abbr: 'NJ', type: 'nj', allowance: 1000,
    tables: {
      A: [[0, 0, 0.015], [20000, 300, 0.02], [35000, 600, 0.039], [40000, 795, 0.061], [75000, 2930, 0.07], [500000, 32680, 0.099], [1000000, 82180, 0.118]],
      B: [[0, 0, 0.015], [20000, 300, 0.02], [50000, 900, 0.027], [70000, 1440, 0.039], [80000, 1830, 0.061], [150000, 6100, 0.07], [500000, 30600, 0.099], [1000000, 80100, 0.118]],
      C: [[0, 0, 0.015], [20000, 300, 0.023], [40000, 760, 0.028], [50000, 1040, 0.035], [60000, 1390, 0.056], [150000, 6430, 0.066], [500000, 29530, 0.099], [1000000, 79030, 0.118]],
      D: [[0, 0, 0.015], [20000, 300, 0.027], [40000, 840, 0.034], [50000, 1180, 0.043], [60000, 1610, 0.056], [150000, 6650, 0.065], [500000, 29400, 0.099], [1000000, 78900, 0.118]],
      E: [[0, 0, 0.015], [20000, 300, 0.02], [35000, 600, 0.058], [100000, 4370, 0.065], [500000, 30370, 0.099], [1000000, 79870, 0.118]],
    },
    employeeContribution: [
      { key: 'ui', rate: 0.00425, cap: 46400, label: 'NJ unemployment & workforce (UI/WF/SWF) 0.425%' },
      { key: 'tdi', rate: 0.0024, cap: 177100, label: 'NJ disability insurance (TDI) 0.24%' },
      { key: 'fli', rate: 0.0024, cap: 177100, label: 'NJ family leave insurance (FLI) 0.24%' },
    ],
    meta: {
      source: 'NJ Division of Taxation, Tables for Percentage Method of Withholding (wages paid on and after October 1, 2020) and NJ-WT (September 2025); NJ Department of Labor 2027 worker contribution rates and wage bases',
      urls: ['https://nj.gov/treasury/taxation/pdf/withholdingtables.pdf', 'https://www.nj.gov/treasury/taxation/pdf/current/njwt.pdf', 'https://www.nj.gov/labor/ea/employer-services/rate-info/index.shtml'],
      verified: '2026-12-19', reviewBy: '2027-03-31',
      note: 'Withholding tables unchanged since October 2020; check NJ-WT for a 2027 revision. Worker rates 2027: UI 0.3825% + WF/SWF 0.0425% on $46,400; TDI 0.24% and FLI 0.24% on $177,100.',
    },
  },
  // Washington: no personal income tax on wages. Employee-paid Paid Family & Medical Leave (70.7% of 1.2% in 2027,
  // capped at the Social Security wage base) and WA Cares Fund (0.58% of gross wages, no cap).
  washington: {
    name: 'Washington', abbr: 'WA', type: 'none',
    employeeContribution: [
      { key: 'pfml', rate: 0.012 * 0.707, cap: 192300, label: 'WA paid family & medical leave 0.848%' },
      { key: 'wacares', rate: 0.0058, label: 'WA Cares Fund 0.58%' },
    ],
    meta: {
      source: 'Washington Employment Security Department: Paid Leave 2027 updates (1.2%, employee share 70.7%) and WA Cares Fund employer information (0.58%)',
      urls: ['https://paidleave.wa.gov/updates', 'https://wacaresfund.wa.gov/employers', 'https://esd.wa.gov/node/3525'],
      verified: '2026-12-19', reviewBy: '2027-12-31',
      note: 'PFML premium is set each year; WA Cares 0.58% is set in statute and has no wage cap. Exempt workers can skip WA Cares in the calculator.',
    },
  },
};
