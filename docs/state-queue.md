# State paycheck page queue

Owner's rule: primary keyword Semrush KD ≤ 29 (US); owner-approved exceptions are marked in the row. Data below: owner's Semrush Bulk Keyword Analysis, 2026-12-19
(volume / KD). Build in order, **3 rows per run**, only rows whose "Not before" date (Asia/Karachi) is today or earlier.
Mark each built row `built YYYY-MM-DD`. A row whose official withholding method can't be verified is marked
`skipped: <reason>` and the run moves to the next row.

Already live or scheduled elsewhere (do not rebuild): AL, FL, GA, IL, MA, MI, OH, PA, TX, UT, VA (live);
LA, OK, CO (batch 6, 22 Dec); TN, NE, NC (batch 10, 26 Dec; NC KD 17 given 2026-12-19); NJ, WA (19 Dec, 23:45).

## Standards for every page (all required)
- Slug `paycheck-calculator/<state-name-hyphenated>` (DC: `paycheck-calculator/district-of-columbia`), kind 'state-page',
  parent 'paycheck-calculator', category 'payroll-calculators', reviewCycle 'regulated'. Uses the paycheck engine:
  add the state's rules where the existing states are defined (grep for 'georgia' in public/assets/js/calc and src/paycheck/form.js), the national dropdown, the state links on the main paycheck page,
  the payroll hub, and to the take-home pay study (STUDY_STATES in src/pages/take-home-study.js; regenerate
  public/data/take-home-pay-by-state-2027.csv from studyCsv(); update the state count text and dateModified; keep
  test/take-home-study.test.js passing).
- 2027 figures from the state's OFFICIAL withholding publication (revenue/taxation department) and, where employees pay
  them, official state rates for disability, paid leave or unemployment contributions. If 2027 tables are not yet
  published, use the latest official year, label it clearly on the page, and note it in the report. Never guess a rate.
  Local income taxes (cities/counties/school districts) only from official sources, as a user-entered field with
  verified examples.
- Primary keyword = the row's keyword, at the START of the title (≤ 60 chars incl. any suffix), in the H1, meta
  description and slug. Secondaries: the usual variants ('paycheck calculator <state>', '<abbr> paycheck calculator',
  '<state> salary calculator', '<state> take home pay calculator', '<state> hourly paycheck calculator') unless
  already in keyword-register.json. Variant wording in H2s.
- ORIGINAL content per state (no reworded paragraphs from other state pages): how withholding works there with the
  formula, a $60,000 single example table, a second example (married or hourly), state-specific facts box, 5 FAQs,
  sources that load (open each URL first). State-page word gate must pass.
- **Similarity gate (owner, 2026-12-19):** `npm run build` runs scripts/check-similarity.js, which FAILS if the new
  page shares more than 20% of its wording with any other state page or more than 35% with all of them (state names
  and numbers are ignored). No-tax states (NV, SD, WY, AK, NH) are most at risk: build each around that state's own
  facts (its own payroll deductions, unemployment rules, local quirks, official sources) instead of the Texas/Florida
  wording. If it fails, rewrite the page; never loosen the limits.
- Unit test with the worked examples; `npm test`, `npm run build` (set -e; check-html must pass); Playwright QA desktop
  and mobile; commit, push, confirm the Vercel deploy is READY, fetch each new page live (HTTP 200, right title).

## Queue

| # | Not before | Page | Primary keyword | Vol / KD | Notes | Status |
|---|---|---|---|---|---|---|
| 1 | 2026-12-27 | New York | new york paycheck calculator | 8,100 / 19 | State tax via NYS-50-T-NYS; NYC and Yonkers resident tax as optional fields from NYS-50-T-NYC/Y; NY SDI and PFL employee contributions. No separate NYC page (owner said leave NYC). | todo |
| 2 | 2026-12-27 | Oregon | oregon paycheck calculator | 8,100 / 18 | OR withholding formula; statewide transit tax; Paid Leave Oregon employee share; Portland Metro/Multnomah PFA taxes only as optional verified fields. | todo |
| 3 | 2026-12-27 | No tax on tips | no tax on tips calculator | 1,000 / 15 | NOT a state page: federal qualified tips deduction (cap, phase-out, eligible occupations list, years) from IRS sources; reuse the structure of /no-tax-on-overtime-calculator; payroll or tax hub; link both pages to each other. | todo |
| 4 | 2026-12-28 | Indiana | indiana paycheck calculator | 6,600 / 9 | Flat state rate + county income tax (official DOR county rate list). | todo |
| 5 | 2026-12-28 | Maryland | maryland paycheck calculator | 6,600 / 12 | Graduated state tax + county/Baltimore City local tax (Comptroller tables). | todo |
| 6 | 2026-12-28 | Nevada | nevada paycheck calculator | 4,400 / 10 | No state income tax on wages (verify). Quick page; original content. | todo |
| 7 | 2026-12-29 | Wisconsin | wisconsin paycheck calculator | 5,400 / 12 | WI withholding formula (Pub W-166). | todo |
| 8 | 2026-12-29 | Arizona | arizona paycheck calculator | 4,400 / 12 | Form A-4 percentage elections (employee chooses a rate); explain the default rate. | todo |
| 9 | 2026-12-29 | Missouri | missouri paycheck calculator | 4,400 / 21 | MO withholding formula; Kansas City and St. Louis earnings tax as optional verified fields. | todo |
| 10 | 2026-12-30 | Iowa | iowa paycheck calculator | 3,600 / 20 | Iowa flat tax (verify 2027 rate). | todo |
| 11 | 2026-12-30 | Minnesota | minnesota paycheck calculator | 3,600 / 10 | MN withholding tables; MN Paid Leave employee share (verify start date and rate). | todo |
| 12 | 2026-12-30 | Kansas | kansas paycheck calculator | 2,900 / 6 | KS withholding formula. | todo |
| 13 | 2026-12-31 | Arkansas | arkansas paycheck calculator | 2,400 / 8 | AR withholding formula. | todo |
| 14 | 2026-12-31 | Hawaii | hawaii paycheck calculator | 2,400 / 0 | HI withholding; TDI employee share. | todo |
| 15 | 2026-12-31 | Idaho | idaho paycheck calculator | 2,400 / 14 | ID flat rate. | todo |
| 16 | 2027-01-01 | Kentucky | kentucky paycheck calculator | 2,400 / 14 | KY flat rate + local occupational taxes as optional verified fields. | todo |
| 17 | 2027-01-01 | Maine | maine paycheck calculator | 1,900 / 9 | ME withholding; Maine paid family leave employee share (verify). | todo |
| 18 | 2027-01-01 | South Carolina | south carolina paycheck calculator | 1,900 / 11 | SC withholding formula. | todo |
| 19 | 2027-01-02 | Montana | montana paycheck calculator | 1,600 / 14 | MT withholding. | todo |
| 20 | 2027-01-02 | DC | dc paycheck calculator | 1,300 / 18 | DC withholding; DC paid leave is employer-paid (verify). | todo |
| 21 | 2027-01-02 | Delaware | delaware paycheck calculator | 1,300 / 17 | DE withholding; Wilmington city tax optional; Delaware Paid Leave employee share (verify). | todo |
| 22 | 2027-01-03 | Mississippi | mississippi paycheck calculator | 1,300 / 16 | MS withholding. | todo |
| 23 | 2027-01-03 | New Mexico | new mexico paycheck calculator | 1,300 / 8 | NM withholding. | todo |
| 24 | 2027-01-03 | Alaska | alaska paycheck calculator | 1,000 / 9 | No state income tax; employee unemployment insurance contribution (verify 2027 rate and wage base). | todo |
| 25 | 2027-01-04 | Rhode Island | rhode island paycheck calculator | 1,000 / 12 | RI withholding; TDI employee contribution. | todo |
| 26 | 2027-01-04 | Connecticut | connecticut paycheck calculator | 880 / 8 | CT withholding (Form CT-W4 codes); CT Paid Leave employee contribution. | todo |
| 27 | 2027-01-04 | South Dakota | south dakota paycheck calculator | 880 / 12 | No state income tax (verify). | todo |
| 28 | 2027-01-05 | Wyoming | wyoming paycheck calculator | 880 / 9 | No state income tax (verify). | todo |
| 29 | 2027-01-05 | Vermont | vermont paycheck calculator | 880 / 12 | VT withholding. | todo |
| 30 | 2027-01-05 | New Hampshire | new hampshire paycheck calculator | 720 / 12 | No tax on wages; interest and dividends tax repealed from 2025 (verify). | todo |
| 31 | 2027-01-06 | North Dakota | north dakota paycheck calculator | 720 / 9 | ND withholding. | todo |
| 32 | 2027-01-06 | West Virginia | west virginia paycheck calculator | 480 / 7 | WV withholding. | todo |
| 33 | 2027-01-07 | California | california paycheck calculator | 27,100 / 34 | **Owner exception to the KD rule (2026-12-19, like the mulch page at KD 33).** Build alone that day. State tax via EDD DE 44 (California Employer’s Guide) Method B exact calculation for 2027, DE 4 allowances; CA SDI employee rate for 2027 (no wage cap since 2024: verify on edd.ca.gov). Secondaries if free in the register: 'paycheck calculator california', 'ca paycheck calculator', 'paycheck calculator for california', 'california salary calculator', 'california take home pay calculator', 'california hourly paycheck calculator', 'los angeles paycheck calculator' (no LA city income tax: say so). | todo |

## Waiting on owner
- California: moved into the queue (row 33) on 2026-12-19 as an owner exception to the KD rule.
- Skipped: 'social security cola 2027 calculator' (20 searches).
