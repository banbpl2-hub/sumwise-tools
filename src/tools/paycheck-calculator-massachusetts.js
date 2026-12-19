import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/massachusetts',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Massachusetts Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'massachusetts paycheck calculator',
  secondaryKeywords: ['paycheck calculator massachusetts', 'ma paycheck calculator', 'massachusetts salary calculator', 'boston paycheck calculator', 'massachusetts take home pay calculator', 'paycheck calculator ma'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-17',
  updated: '2026-12-19',
  blurb: 'Massachusetts take-home pay after federal tax, FICA, the 5% state tax under Circular M, the 4% surtax and the PFML deduction.',
  title: 'Massachusetts Paycheck Calculator: Take-Home Pay',
  description: 'Free Massachusetts paycheck calculator. Take-home pay after federal tax, FICA, the 5% state tax with M-4 exemptions, the 4% surtax and PFML.',
  h1: 'Massachusetts Paycheck Calculator',
  lede: 'Estimate your Massachusetts take-home pay. The calculator applies 2027 federal withholding, Social Security and Medicare, the 5% state income tax using the Department of Revenue’s Circular M method with your Form M-4 exemptions, the 4% surtax for very high earners, and the employee Paid Family and Medical Leave contribution.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/pennsylvania', 'time-card-calculator'],
  calculator: paycheckForm('massachusetts'),
  factsTitle: 'Massachusetts payroll tax at a glance',
  stateFacts: [
    '<strong>5% flat rate plus a 4% surtax:</strong> wages are taxed at 5%; taxable income above $1,107,750 (2026 threshold) pays an extra 4%.',
    '<strong>FICA deduction:</strong> up to $2,000 a year of Social Security and Medicare tax is subtracted before Massachusetts tax is calculated.',
    '<strong>401(k) contributions are taxed:</strong> Massachusetts does not exclude employee 401(k) deferrals from state wages.',
    '<strong>Paid Family and Medical Leave (PFML):</strong> employees contribute 0.46% of wages in 2027 (0.18% medical plus 0.28% family), up to the Social Security wage base.',
    '<strong>No local income tax:</strong> Boston and other Massachusetts cities do not tax wages.',
  ],
  content: `
<h2>How Massachusetts withholding works</h2>
<p>Massachusetts taxes wages at a flat 5%, but withholding does not simply take 5% of gross pay. The Department of Revenue's <strong>Circular M</strong> percentage method first subtracts two amounts:</p>
<div class="formula">Taxable wages = annual wages
              − Social Security and Medicare withheld (up to $2,000 a year)
              − exemption factor ($4,400 for 1 exemption; $1,000 × exemptions + $3,400 for 2 or more)
Withholding   = 5% × taxable wages (+ 4% on the part over $1,107,750)
              − $120 if head of household − $110 for each blind person</div>
<p>On Form M-4 you claim one exemption for yourself. A spouse you claim counts as four exemptions, and each dependent adds one. Section 125 benefits such as employer health premiums are excluded from Massachusetts wages, but traditional 401(k) and 403(b) deferrals are not.</p>
<p><strong>About 2027:</strong> the 4% surtax threshold is indexed for inflation each year. It is $1,107,750 for 2026, and the Department of Revenue had not yet published the 2027 Circular M when we last checked. The surtax affects only very high earners.</p>

<h2>Example: $60,000 salary in Massachusetts</h2>
<p>A single employee earning $60,000, paid every two weeks, claiming one exemption:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Massachusetts income tax</td><td class="num">−$103.08</td></tr>
<tr><td>Paid Family and Medical Leave (0.46%)</td><td class="num">−$10.62</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,826.99</th></tr></tbody></table></div>
<p>Massachusetts tax is ($60,000 − $2,000 − $4,400) × 5% = $2,680 a year, or $103.08 per paycheck. That is about 4.5% of gross pay: a little below the headline 5% rate, because of the FICA deduction and the exemption.</p>

<p>In our <a href="/take-home-pay-by-state-2027">take-home pay by state study</a>, that is $113.70 per paycheck less than the <a href="/paycheck-calculator/texas">Texas paycheck calculator</a> gives on the same salary, and $41.23 less than <a href="/paycheck-calculator/pennsylvania">Pennsylvania, which also withholds an employee contribution</a>.</p>

<h2>Paid Family and Medical Leave (PFML)</h2>
<p>Massachusetts PFML provides paid leave for your own serious health condition, to care for a family member, or to bond with a new child. It is funded by a contribution of 0.88% of eligible wages for employers with 25 or more covered workers. From January 1, 2027, the most an employer can deduct from employees is 0.46% of wages: 0.18% for medical leave and 0.28% for family leave. Contributions stop once your wages for the year reach the Social Security wage base ($192,300 in 2027). Some employers pay the employee share themselves. The calculator always includes it, so if your employer covers it, add the PFML line back to your take-home pay.</p>

<h2>Example: married, $120,000</h2>
<p>A married employee filing jointly, earning $120,000 and paid every two weeks, claiming six exemptions on Form M-4 (one for self, four for a spouse, one for a child) has federal income tax of $380.92, Social Security of $286.15, Medicare of $66.92, Massachusetts tax of <strong>$208.85</strong> and PFML of $21.23. Take-home pay is about $3,651.31.</p>

<h2>Why a 401(k) saves less Massachusetts tax</h2>
<p>A single employee earning $85,000 who puts 6% into a traditional 401(k) still pays Massachusetts tax on the full $85,000: ($85,000 − $2,000 − $4,400) × 5% = $3,930 a year, or $151.15 per paycheck. Federal tax falls, but state tax does not. Massachusetts generally does not tax withdrawals of contributions you already paid state tax on.</p>

<h2>Bonuses, and working in Massachusetts from out of state</h2>
<p>Massachusetts withholds 5% on bonuses and other supplemental pay when employers use the flat method. People who live in New Hampshire or another state and work in Massachusetts generally owe Massachusetts tax on the wages they earn for work performed in Massachusetts, so their employers withhold it. Massachusetts residents who work in another state generally pay that state's tax and claim a credit on their Massachusetts return.</p>

<h2>Limitations</h2>
<ul>
<li>Withholding is an estimate. Your final tax is settled on Form 1, where deductions such as the rent deduction and credits may apply.</li>
<li>PFML may differ if your employer has an approved private plan or pays the employee share.</li>
</ul>`,
  faqs: [
    { q: 'What is the Massachusetts income tax rate?', a: '5% on wages and most income, plus a 4% surtax on taxable income above $1,107,750 for 2026.' },
    { q: 'How is Massachusetts withholding calculated?', a: 'Under Circular M, employers subtract up to $2,000 a year of Social Security and Medicare tax and an exemption factor ($4,400 for one exemption), then withhold 5% of the rest.' },
    { q: 'What is the PFML deduction on my Massachusetts paycheck?', a: 'Your contribution to Paid Family and Medical Leave. For 2027 the maximum employee share is 0.46% of wages: 0.18% for medical leave and 0.28% for family leave.' },
    { q: 'Does Massachusetts tax 401(k) contributions?', a: 'Yes. Traditional 401(k) and 403(b) deferrals are included in Massachusetts wages, so they reduce federal tax but not state tax.' },
  ],
  sources: [
    { name: 'Massachusetts DOR: Circular M, Income Tax Withholding Tables (effective January 1, 2026)', url: 'https://www.mass.gov/doc/massachusetts-circular-m-income-tax-withholding-tables-at-50-effective-january-1-2026/download' },
    { name: 'Massachusetts DOR: 4% Surtax on Taxable Income', url: 'https://www.mass.gov/info-details/4-surtax-on-taxable-income-over-1000000' },
    { name: 'Massachusetts DFML: PFML employer contribution rates and calculator', url: 'https://www.mass.gov/info-details/calculate-employer-paid-family-and-medical-leave-contributions' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
