import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/illinois',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Illinois Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'paycheck calculator illinois',
  secondaryKeywords: ['illinois paycheck calculator', 'il paycheck calculator', 'illinois salary calculator', 'chicago paycheck calculator', 'illinois take home pay calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-17',
  updated: '2026-12-19',
  blurb: 'Illinois take-home pay after federal tax, FICA and the 4.95% state tax with IL-W-4 allowances.',
  title: 'Paycheck Calculator Illinois: Take-Home Pay After Tax',
  description: 'Free Illinois paycheck calculator. Take-home pay after federal tax, Social Security, Medicare and Illinois’s flat 4.95% tax with IL-W-4 allowances.',
  h1: 'Illinois Paycheck Calculator',
  lede: 'Estimate your Illinois take-home pay. The calculator applies 2027 federal withholding, Social Security and Medicare, and Illinois’s flat 4.95% income tax after the allowances on your Form IL-W-4, using the method in the state’s withholding booklet IL-700-T.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/michigan', 'time-card-calculator'],
  calculator: paycheckForm('illinois'),
  factsTitle: 'Illinois payroll tax at a glance',
  stateFacts: [
    '<strong>Flat 4.95% rate:</strong> Illinois taxes all wages at one rate, with no filing statuses.',
    '<strong>Allowances, not a standard deduction:</strong> each basic allowance on Form IL-W-4 Line 1 removes $2,925 a year from withholding wages for 2026; each Line 2 allowance (age 65 or older, or legally blind) removes $1,000.',
    '<strong>No local income tax:</strong> Chicago and other Illinois cities do not tax wages.',
    '<strong>Minimum wage $15:</strong> the statewide minimum wage reached $15.00 an hour on January 1, 2025. Chicago and Cook County set their own, higher minimums.',
  ],
  content: `
<h2>How Illinois withholding works</h2>
<p>Illinois has a single flat income tax rate of 4.95% and no filing statuses. Instead of a standard deduction, employees claim allowances on <strong>Form IL-W-4</strong>. The Illinois Department of Revenue's booklet IL-700-T tells employers how to turn those allowances into withholding:</p>
<div class="formula">Illinois withholding (annual) = (annual wages − $2,925 × Line 1 allowances − $1,000 × Line 2 allowances) × 4.95%
Per paycheck = annual withholding ÷ pay periods</div>
<p>Line 1 allowances usually count you, a spouse if you file jointly and do not have them claimed elsewhere, and your dependents. Line 2 allowances are for you or your spouse being 65 or older or legally blind. If you do not file an IL-W-4, your employer withholds as if you claimed none. "Wages" follow federal taxable wages, so traditional 401(k) contributions and section 125 benefits reduce Illinois withholding too.</p>
<p><strong>About 2027:</strong> the basic allowance is indexed for inflation each year. It is $2,925 for 2026. The Department of Revenue has not yet published the 2027 booklet; we will update this page when it does.</p>

<h2>Example: $60,000 salary in Illinois</h2>
<p>A single employee earning $60,000, paid every two weeks, claiming one basic allowance:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Illinois income tax</td><td class="num">−$108.66</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,832.03</th></tr></tbody></table></div>
<p>Illinois tax is ($60,000 − $2,925) × 4.95% = $2,825.21 a year, or $108.66 per paycheck. Using the booklet's per-paycheck method gives the same answer: $2,925 ÷ 26 = $112.50 off each check, then 4.95% of the rest.</p>

<p>The flat 4.95% leaves Illinois workers with less than nearby Michigan or Ohio. In our <a href="/take-home-pay-by-state-2027">2027 state take-home pay study</a>, the same salary pays $1,852.26 per check with the <a href="/paycheck-calculator/michigan">Michigan paycheck calculator</a> and $1,886.36 in <a href="/paycheck-calculator/ohio">Ohio, before any city tax</a>, against $1,832.03 here. <a href="/paycheck-calculator/massachusetts">Massachusetts take-home pay</a> comes out $5.04 lower still.</p>

<h2>Example: married with two children, $100,000</h2>
<p>A married employee filing jointly, paid $100,000 twice a month ($4,166.67 per paycheck), claiming four basic allowances (self, spouse and two children) has federal income tax of $312.67, Social Security of $258.33, Medicare of $60.42 and Illinois tax of <strong>$182.12</strong>. Take-home pay is about $3,353.13 per paycheck.</p>

<h2>Example: minimum wage worker</h2>
<p>An employee earning the $15.00 Illinois minimum wage for 40 hours a week grosses $600 per weekly paycheck. With one allowance, deductions are $28.77 federal income tax, $37.20 Social Security, $8.70 Medicare and $26.92 Illinois tax, leaving <strong>$498.41</strong>.</p>

<h2>Living in Illinois, working nearby</h2>
<p>Illinois has reciprocal agreements with Iowa, Kentucky, Michigan and Wisconsin. If you live in one of those states and work in Illinois, you can file Form IL-W-5-NR so your employer does not withhold Illinois tax, and you pay tax to your home state instead. Illinois residents who work in another state generally owe Illinois tax and claim a credit for tax paid to the other state; employers may withhold Illinois tax for them on Form IL-W-5.</p>

<h2>Chicago paychecks</h2>
<p>Chicago does not have a city income tax, so a Chicago paycheck is calculated the same way as one anywhere else in Illinois. Chicago's high sales tax and property taxes affect the cost of living, but not take-home pay.</p>

<h2>Bonuses and other supplemental pay</h2>
<p>Illinois withholds tax on bonuses, commissions and other supplemental pay at the same flat 4.95% as regular wages. That makes Illinois bonus withholding easy to predict: a $1,000 bonus has $49.50 of Illinois tax withheld, on top of federal withholding, Social Security and Medicare.</p>

<h2>Retirement income in Illinois</h2>
<p>Illinois is unusual in exempting most retirement income from state tax. Social Security benefits, qualified pensions and distributions from 401(k) plans and IRAs are generally not taxed by Illinois. That does not change your paycheck today, but it matters when you compare a traditional 401(k) with a Roth: traditional contributions lower your Illinois tax now, and the withdrawals are generally not taxed by Illinois later.</p>

<h2>Limitations</h2>
<ul>
<li>This estimates withholding. Your final Illinois tax is settled on Form IL-1040, where credits such as the property tax credit may apply.</li>
<li>High earners can lose the Illinois exemption allowance on the annual return if their income exceeds the state's limits.</li>
</ul>`,
  faqs: [
    { q: 'What is the Illinois income tax rate?', a: '4.95%, a flat rate on all taxable income.' },
    { q: 'How much is an Illinois withholding allowance?', a: '$2,925 a year for each basic allowance on Form IL-W-4 Line 1 for 2026, and $1,000 for each Line 2 allowance (age 65 or older, or legally blind).' },
    { q: 'How much is $60,000 a year after taxes in Illinois?', a: 'For a single filer with one allowance, paid every two weeks, about $1,832.03 per paycheck, or roughly $47,633 a year.' },
    { q: 'Does Chicago have a city income tax?', a: 'No. Chicago and other Illinois cities do not tax wages.' },
  ],
  sources: [
    { name: 'Illinois Department of Revenue: 2026 IL-700-T Illinois Withholding Tax Tables', url: 'https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html' },
    { name: 'Illinois Department of Revenue: Withholding forms (IL-W-4, IL-W-5-NR)', url: 'https://tax.illinois.gov/forms/withholding/currentyear.html' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
