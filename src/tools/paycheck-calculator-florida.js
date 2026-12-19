import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/florida',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Florida Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'paycheck calculator florida',
  secondaryKeywords: ['florida paycheck calculator', 'fl paycheck calculator', 'florida salary calculator', 'florida take home pay calculator', 'florida hourly paycheck calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Florida take-home pay for 2027 after federal tax, Social Security and Medicare. Florida has no state income tax.',
  title: 'Paycheck Calculator Florida 2027: Take-Home Pay After Tax',
  description: 'Free Florida paycheck calculator for 2027. Florida has no state income tax, so see take-home pay after federal tax, Social Security and Medicare for salary or hourly pay.',
  h1: 'Florida Paycheck Calculator',
  lede: 'Estimate your Florida take-home pay for 2027. Florida’s constitution bars a state tax on personal income, so the only taxes taken from your paycheck are federal income tax, Social Security and Medicare. Results use the IRS percentage method from Publication 15-T.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/texas', 'time-card-calculator'],
  calculator: paycheckForm('florida'),
  factsTitle: 'Florida payroll tax at a glance',
  stateFacts: [
    '<strong>No state income tax:</strong> Article VII, Section 5 of the Florida Constitution prohibits a state tax on the income of natural persons who are residents or citizens.',
    '<strong>No local income tax:</strong> Florida counties and cities do not tax wages.',
    '<strong>Reemployment tax is employer-paid:</strong> Florida’s unemployment insurance (called reemployment tax) is paid by employers on the first $7,000 of each employee’s wages and is not deducted from pay.',
    '<strong>Minimum wage:</strong> $15.00 an hour from September 30, 2026 ($11.98 for tipped employees), the last of the annual $1 increases approved by voters in 2020.',
    '<strong>No state W-4:</strong> only your federal Form W-4 affects withholding.',
  ],
  content: `
<h2>What comes out of a Florida paycheck</h2>
<p>Florida is one of the few states that does not tax wages at all, so a Florida pay stub is short. Federal income tax withholding is worked out from your Form W-4 and your pay period. Social Security is 6.2% of wages up to the 2027 wage base of $192,300, and Medicare is 1.45% of all wages. Once your wages for the year pass $200,000, your employer also withholds the 0.9% Additional Medicare Tax on the excess, whatever your filing status. After that come only the deductions you choose, such as 401(k) contributions and health insurance premiums.</p>

<h2>Example: $55,000 salary in Florida</h2>
<p>A single employee earning $55,000 a year, paid every two weeks, with no pre-tax deductions:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,115.38</td></tr>
<tr><td>Federal income tax</td><td class="num">−$167.38</td></tr>
<tr><td>Social Security</td><td class="num">−$131.15</td></tr>
<tr><td>Medicare</td><td class="num">−$30.67</td></tr>
<tr><td>Florida income tax</td><td class="num">None</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,786.18</th></tr></tbody></table></div>
<p>That is about $46,441 a year. A head of household on the same salary takes home $1,828.79 per paycheck, because the head-of-household withholding schedule taxes less of the first part of income.</p>

<p>At $60,000, a Florida worker keeps $1,940.69 every two weeks, more than in either neighboring state: $86.37 more than <a href="/paycheck-calculator/georgia">take-home pay in Georgia</a> and $96.63 more than the <a href="/paycheck-calculator/alabama">Alabama paycheck calculator</a> shows. The full ranking is in our <a href="/take-home-pay-by-state-2027">take-home pay by state comparison</a>.</p>

<h2>Example: minimum wage worker</h2>
<p>From September 30, 2026, Florida's minimum wage is $15.00 an hour. A full-time employee working 80 hours every two weeks earns $1,200.00 gross. Federal income tax is $57.54, Social Security $74.40 and Medicare $17.40, leaving <strong>$1,050.66</strong> per paycheck, about $27,317 a year. Overtime over 40 hours in a workweek is paid at time and a half under federal law; add overtime hours in the hourly fields to include it.</p>

<h2>Example: $120,000, married</h2>
<p>A married employee filing jointly, earning $120,000 and paid twice a month ($5,000 per paycheck), has federal income tax of $412.67, Social Security of $310.00 and Medicare of $72.50. Take-home pay is about <strong>$4,204.83 per paycheck</strong>, roughly $100,916 a year.</p>

<h2>Moving to Florida, or working remotely from Florida</h2>
<p>Many people compare paychecks before moving to Florida. The difference is real: on a $55,000 salary, a state with a 5% income tax would take roughly $2,500 to $2,750 a year, depending on its deductions. Two things are worth checking, though:</p>
<ul>
<li><strong>Remote work for an out-of-state employer.</strong> Living in Florida removes Florida income tax, but a few states tax nonresidents who work remotely for an employer based there, under so-called "convenience of the employer" rules. New York is the best-known example. Check how your employer's state treats remote workers.</li>
<li><strong>Other costs.</strong> Florida funds government mainly through sales tax and property tax, and home insurance costs have risen sharply in parts of the state. Our <a href="/property-tax-calculator">property tax calculator</a> helps with that side of the comparison.</li>
</ul>

<h2>Pay periods and pay frequency in Florida</h2>
<p>Florida has no general state law setting how often private employers must pay wages, so pay schedules follow the employer's policy and federal law. Weekly, every-two-weeks, twice-a-month and monthly schedules are all common. Your annual federal tax is the same whichever schedule you are on; only the amount per paycheck changes. Choose your pay frequency in the calculator to see your per-paycheck figures.</p>

<h2>How pre-tax deductions change a Florida paycheck</h2>
<p>Traditional 401(k) and 403(b) contributions reduce the wages used for federal income tax, but not for Social Security and Medicare. Section 125 benefits, such as employer health insurance premiums, reduce both. Because Florida has no income tax, these deductions save only federal tax here, so the saving per dollar contributed is smaller than in a state with an income tax. Enter them under <em>Deductions and W-4 details</em> to see the effect.</p>

<h2>Limitations</h2>
<ul>
<li>This estimates federal withholding. Your final federal tax is settled on your Form 1040.</li>
<li>Social Security is averaged across the year. High earners see it stop once wages pass $192,300.</li>
<li>Deductions you do not enter, such as union dues or garnishments, are not included.</li>
</ul>`,
  faqs: [
    { q: 'Does Florida have a state income tax?', a: 'No. Article VII, Section 5 of the Florida Constitution prohibits a state tax on the income of natural persons who are residents or citizens, and Florida cities and counties do not tax wages.' },
    { q: 'What taxes come out of a Florida paycheck?', a: 'Federal income tax, Social Security (6.2%) and Medicare (1.45%, plus 0.9% above $200,000). There are no state or local income taxes on wages.' },
    { q: 'How much is $55,000 a year after taxes in Florida?', a: 'For a single filer paid every two weeks with no deductions, about $1,786.18 per paycheck, or roughly $46,441 a year, under 2027 federal withholding rules.' },
    { q: 'Do Florida employees pay unemployment tax?', a: 'No. Florida reemployment tax is paid by employers on the first $7,000 of each employee’s wages and is not deducted from paychecks.' },
    { q: 'What is the Florida minimum wage?', a: '$15.00 an hour from September 30, 2026, and $11.98 for tipped employees.' },
  ],
  sources: [
    { name: 'Florida Constitution, Article VII, Section 5 (Florida Senate)', url: 'https://www.flsenate.gov/Laws/Constitution' },
    { name: 'Florida Department of Revenue: Reemployment Tax Rates', url: 'https://floridarevenue.com/taxes/taxesfees/pages/rt_rate.aspx' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
