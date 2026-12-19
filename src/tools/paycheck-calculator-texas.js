import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/texas',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Texas Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'texas paycheck calculator',
  secondaryKeywords: ['paycheck calculator texas', 'tx paycheck calculator', 'texas salary calculator', 'texas take home pay calculator', 'texas hourly paycheck calculator', 'payroll check calculator texas', 'texas wage calculator', 'texas after tax calculator', 'dallas paycheck calculator', 'austin paycheck calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Texas take-home pay for 2027: federal tax, Social Security and Medicare only, because Texas has no state income tax.',
  title: 'Texas Paycheck Calculator 2027: Take-Home Pay, No State Tax',
  description: 'Free Texas paycheck calculator for 2027. Texas has no state income tax, so see take-home pay after federal tax, Social Security and Medicare for salary or hourly pay.',
  h1: 'Texas Paycheck Calculator',
  lede: 'Estimate your Texas take-home pay for 2027. Texas does not tax wages, so the only taxes taken from a Texas paycheck are federal income tax, Social Security and Medicare. The calculator uses the IRS percentage method from Publication 15-T.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'time-card-calculator', 'paycheck-calculator/utah'],
  calculator: paycheckForm('texas'),
  factsTitle: 'Texas payroll tax at a glance',
  stateFacts: [
    '<strong>No state income tax:</strong> Article 8, Section 24-a of the Texas Constitution, added by voters in November 2019, bars the Legislature from taxing individuals’ net income.',
    '<strong>No local income tax:</strong> Texas cities and counties do not tax wages either.',
    '<strong>Unemployment tax is employer-paid:</strong> Texas unemployment insurance tax is never deducted from employee wages. Employers pay it on the first $9,000 of each worker’s pay.',
    '<strong>No state W-4:</strong> Texas has no state withholding form. Only your federal Form W-4 matters.',
    '<strong>Payday rules:</strong> under the Texas Payday Law, non-exempt employees must be paid at least twice a month and exempt employees at least once a month.',
  ],
  content: `
<h2>What comes out of a Texas paycheck</h2>
<p>A Texas paycheck is one of the simplest in the country, because the state takes nothing from wages. Every deduction you see is either federal or one you chose yourself:</p>
<ul>
<li><strong>Federal income tax</strong>, worked out from your Form W-4 with the IRS percentage method.</li>
<li><strong>Social Security</strong>, 6.2% of wages up to the $192,300 wage base for 2027.</li>
<li><strong>Medicare</strong>, 1.45% of all wages, plus an extra 0.9% on wages above $200,000.</li>
<li><strong>Your own deductions</strong>, such as 401(k) contributions, health insurance premiums or a Roth 401(k).</li>
</ul>
<p>So a "Texas paycheck calculator" is really a federal paycheck calculator with no state line. That is still useful: the federal formula has many moving parts, and most people want to know what lands in their bank account, not what their salary is.</p>

<h2>Example: $60,000 salary in Texas</h2>
<p>A single employee earning $60,000, paid every two weeks, with no pre-tax deductions and a standard W-4:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Texas income tax</td><td class="num">None</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,940.69</th></tr></tbody></table></div>
<p>That is about $50,458 a year, or 84% of gross pay. The same worker in Utah, with its 4.45% flat tax, would take home $1,838.00 per paycheck, about $102.69 less every two weeks.</p>

<p>The <a href="/paycheck-calculator/florida">Florida paycheck calculator</a> gives exactly the same $1,940.69, since neither state taxes wages. Against a state with an income tax the gap is real: <a href="/paycheck-calculator/massachusetts">Massachusetts take-home pay</a> is $113.70 lower per paycheck. More states are compared in our <a href="/take-home-pay-by-state-2027">take-home pay by state study</a>.</p>

<h2>Example: hourly worker in Texas</h2>
<p>A single employee earning $20 an hour for 40 hours a week, paid weekly, grosses $800 per paycheck, or $41,600 a year. Federal income tax is $52.77, Social Security $49.60 and Medicare $11.60, so take-home pay is <strong>$686.03 a week</strong>. If you work overtime, enter the extra hours in the hourly fields: federal law requires time and a half for hours over 40 in a workweek for non-exempt employees, and Texas follows the federal rule.</p>

<h2>Example: $100,000 salary, married</h2>
<p>A married employee filing jointly, earning $100,000 and paid twice a month ($4,166.67 per paycheck), has federal income tax of $312.67, Social Security of $258.33 and Medicare of $60.42. Take-home pay is about <strong>$3,535.25 per paycheck</strong>, or roughly $84,846 a year.</p>

<h2>Dallas, Houston, Austin and San Antonio paychecks</h2>
<p>Because no Texas city or county taxes wages, a paycheck in Dallas, Houston, Austin, San Antonio or Fort Worth is worked out exactly the same way, and the same salary gives the same take-home pay anywhere in the state. You do not need a separate Dallas or Austin paycheck calculator: enter your pay above. Where you live in Texas changes your sales tax and property tax, not your payroll check.</p>

<h2>How 401(k) contributions change a Texas paycheck</h2>
<p>Traditional 401(k) and 403(b) contributions reduce the wages used for federal income tax, but not for Social Security and Medicare. If the $60,000 single employee above puts 6% ($138.46 per paycheck) into a traditional 401(k), federal income tax falls from $190.46 to $173.85. Take-home pay drops by only $121.85, not the full $138.46, because about $16.61 of the contribution is effectively paid by the tax saving. Section 125 health premiums go further and also reduce Social Security and Medicare. Add both under <em>Deductions and W-4 details</em>.</p>

<h2>Why your Texas paycheck still varies</h2>
<p>Even without a state tax, two Texans with the same salary can see different paychecks. The main reasons:</p>
<ul>
<li><strong>Your W-4.</strong> Filing status, the multiple-jobs box (Step 2), dependents (Step 3) and extra withholding (Step 4c) all change federal tax.</li>
<li><strong>Pay frequency.</strong> Weekly, every-two-weeks, twice-a-month and monthly paychecks divide the same annual tax differently. Texas law lets employers choose any schedule that pays non-exempt staff at least twice a month.</li>
<li><strong>High earners.</strong> Once your wages for the year pass $192,300, Social Security stops for the rest of the year and late-year paychecks get bigger. This calculator spreads Social Security evenly across the year instead.</li>
<li><strong>Benefits.</strong> Health, dental and vision premiums, HSA contributions and retirement deferrals come out before you are paid.</li>
</ul>

<h2>Taxes Texas workers pay instead</h2>
<p>No income tax does not mean no tax. Texas raises money mainly through a 6.25% state sales tax, to which cities, counties and special districts can add up to 2%, and through local property taxes, which fund schools and local government. If you are comparing a job offer in Texas with one in a state that taxes income, the paycheck difference is real, but housing costs and property tax belong in the comparison too. Our <a href="/property-tax-calculator">property tax calculator</a> can help with that side.</p>

<h2>Limitations</h2>
<ul>
<li>This estimates federal withholding. Your final federal tax is settled on your Form 1040, where credits and other income can change the result.</li>
<li>Wage garnishments, union dues and other deductions you do not enter are not included. Under the Texas Payday Law, most deductions need your written authorization.</li>
<li>Your employer's payroll software may differ from this estimate by a few cents per paycheck because of rounding.</li>
</ul>`,
  faqs: [
    { q: 'Does Texas have a state income tax?', a: 'No. Texas does not tax wages, and since voters approved Proposition 4 in November 2019, Article 8, Section 24-a of the Texas Constitution prohibits the Legislature from imposing a personal income tax.' },
    { q: 'What taxes come out of a Texas paycheck?', a: 'Only federal income tax, Social Security (6.2%) and Medicare (1.45%, plus 0.9% above $200,000). There is no state or local income tax on wages in Texas.' },
    { q: 'How much is $60,000 a year after taxes in Texas?', a: 'For a single filer paid every two weeks with no deductions, about $1,940.69 per paycheck, or roughly $50,458 a year, using 2027 federal withholding rules.' },
    { q: 'Do Texas employees pay unemployment tax?', a: 'No. Texas unemployment insurance tax is paid entirely by employers and is never deducted from employee wages.' },
    { q: 'How often must Texas employers pay employees?', a: 'Under the Texas Payday Law, at least twice a month for employees who are not exempt from overtime, and at least once a month for exempt employees.' },
  ],
  sources: [
    { name: 'Texas Constitution, Article 8, Section 24-a (Texas Legislature)', url: 'https://statutes.capitol.texas.gov/Docs/CN/htm/CN.8.htm' },
    { name: 'Texas Workforce Commission: Unemployment Tax Basics', url: 'https://www.twc.texas.gov/programs/unemployment-tax/unemployment-tax-basics' },
    { name: 'Texas Workforce Commission: Texas Payday Law', url: 'https://twc.texas.gov/jobseekers/texas-payday-law' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
