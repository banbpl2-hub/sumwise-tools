import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/georgia',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Georgia Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'georgia paycheck calculator',
  secondaryKeywords: ['ga paycheck calculator', 'georgia salary calculator', 'georgia take home pay calculator', 'georgia hourly paycheck calculator', 'paycheck estimator ga', 'georgia income tax estimator', 'how much tax is deducted from a paycheck in georgia', 'bonus calculator georgia', 'overtime calculator georgia'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-19',
  blurb: 'Georgia take-home pay after federal tax, FICA and Georgia’s flat 4.99% income tax.',
  title: 'Georgia Paycheck Calculator 2027: Take-Home Pay After Tax',
  description: 'Free Georgia paycheck calculator. Estimate take-home pay after federal tax, Social Security, Medicare and Georgia’s flat 4.99% income tax, for salary or hourly pay.',
  h1: 'Georgia Paycheck Calculator',
  lede: 'Estimate your Georgia take-home pay. The calculator uses the 2027 IRS withholding method, Social Security and Medicare, and the Georgia Department of Revenue’s percentage method, with the larger standard deductions and dependent allowance introduced in 2026.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/alabama', 'time-card-calculator'],
  calculator: paycheckForm('georgia'),
  factsTitle: 'Georgia payroll tax at a glance',
  stateFacts: [
    '<strong>Flat rate:</strong> 4.99% on taxable wages, cut from 5.19% by HB 463, retroactive to January 1, 2026.',
    '<strong>Standard deduction for withholding:</strong> $15,000 for single, head of household, married filing separately or married with both spouses working; $30,000 for married filing jointly with one spouse working.',
    '<strong>Dependents:</strong> $5,000 for each dependent or additional allowance claimed on Form G-4 (up from $4,000).',
    '<strong>No local income tax:</strong> Georgia cities and counties do not tax wages.',
    '<strong>Possible further cuts:</strong> HB 463 lowers the rate by 0.125 points a year toward 3.99%, but only in years when state revenue targets are met.',
  ],
  content: `
<h2>How Georgia withholding works</h2>
<p>Georgia moved to a single flat income tax rate in 2024 and has cut it every year since: 5.39% for 2024, 5.19% for 2025 and 4.99% for 2026. Employers use the Department of Revenue's percentage method. It converts your pay to a yearly figure, subtracts a standard deduction based on your Form G-4 filing status and $5,000 for each dependent or additional allowance, then applies the flat rate.</p>
<div class="formula">Taxable wages   = annual wages − standard deduction − ($5,000 × dependents and allowances)
                  standard deduction: $15,000 (single, head of household, married filing
                  separately, or married with both spouses working)
                  $30,000 (married filing jointly, one spouse working)
Georgia tax     = taxable wages × 4.99%
Per paycheck    = Georgia tax ÷ pay periods per year</div>
<p>Federal income tax, Social Security and Medicare are worked out as on our main <a href="/paycheck-calculator">paycheck calculator</a>. Georgia tax is added on top.</p>

<h2>Which Georgia filing status to choose</h2>
<p>Form G-4 asks for a filing status that sets your standard deduction for withholding. A married couple where <em>both</em> spouses work should each use the $15,000 deduction, so that the household isn't under-withheld. A couple where only <em>one</em> spouse earns wages can use the $30,000 deduction on that paycheck. Head of household filers use the same $15,000 as single filers for withholding. Each dependent you list, plus any additional allowances you are entitled to, takes another $5,000 off the wages that are taxed.</p>

<h2>Example: $60,000 salary in Georgia</h2>
<p>A single employee with no dependents, earning $60,000 and paid every two weeks:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Georgia income tax</td><td class="num">−$86.37</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,854.32</th></tr></tbody></table></div>
<p>Georgia's share: ($60,000 − $15,000) × 4.99% = $2,245.50 a year, or $86.37 per paycheck. Take-home pay is about $48,212 a year.</p>

<p>How does Georgia stack up? Our <a href="/take-home-pay-by-state-2027">study of 2027 take-home pay by state</a> ran the same $60,000 salary through every state we cover. Moving the job to Florida adds $86.37 per paycheck (<a href="/paycheck-calculator/florida">Florida paycheck calculator</a>), while Alabama withholding leaves $10.26 less (<a href="/paycheck-calculator/alabama">Alabama take-home pay</a>).</p>

<h2>How much tax is deducted from a paycheck in Georgia?</h2>
<p>In the $60,000 example above, $453.37 comes out of each $2,307.69 paycheck: $190.46 federal income tax, $176.54 Social Security and Medicare, and $86.37 Georgia income tax. That is about 19.6% of gross pay, and Georgia's share is under 4% of it. Because the standard deduction is subtracted first, Georgia takes a smaller share of a small paycheck than of a large one, even though the rate is flat. Use the calculator as a paycheck estimator for your own pay, or read its yearly Georgia line as a Georgia income tax estimator for wages.</p>

<h2>Example: one earner, married, two children</h2>
<p>An employee earning $85,000, married filing jointly with one spouse working and two dependents on Form G-4, has Georgia taxable wages of $85,000 − $30,000 − $10,000 = $45,000. That is $2,245.50 a year, the same Georgia tax as the single $60,000 earner. Take-home pay is about <strong>$2,713.39 every two weeks</strong>.</p>
<p>For hourly workers the steps are the same. At $20 an hour for 80 hours every two weeks ($41,600 a year), a single filer pays $51.05 in Georgia tax per paycheck and takes home about $1,321.01.</p>

<h2>Will Georgia's rate fall again in 2027?</h2>
<p>Possibly. HB 463 lowers the rate by 0.125 percentage points a year from January 1, 2027, until it reaches 3.99%, and raises the standard deductions over time. Each step only happens if the state meets revenue conditions set in the law, so a 2027 cut is not automatic. This calculator uses the rate and deductions in the Department of Revenue's current employer guide. We will update it as soon as the Department publishes 2027 withholding figures.</p>

<h2>Bonus pay in Georgia</h2>
<p>Georgia withholds tax on bonuses and other supplemental pay at the flat rate in effect on the day they are paid, now 4.99%. For federal tax, an employer that pays a bonus separately from regular wages may withhold a flat 22%. Social Security and Medicare apply as usual. On a $1,000 bonus that works out as:</p>
<div class="formula">Federal income tax (22%)   $220.00
Social Security (6.2%)      $62.00
Medicare (1.45%)            $14.50
Georgia income tax (4.99%)  $49.90
Bonus after tax            $653.60</div>
<p>Some employers add the bonus to a regular paycheck instead and withhold as if you earned that much every pay period, which can take more up front. Either way, the withholding is only a payment toward your tax. The final figure is settled when you file.</p>

<h2>Overtime and tips in Georgia</h2>
<p>To see your overtime pay before tax, enter the extra hours in the hourly fields above: non-exempt workers in Georgia earn time and a half for hours over 40 in a workweek under federal law. For 2026 through 2028, HB 463 lets workers subtract up to $1,750 of qualified overtime pay and up to $1,750 of qualified cash tips from Georgia taxable income on their tax return. The Department of Revenue tells employers <em>not</em> to reduce withholding for these amounts. They show up as a smaller tax bill or a larger refund when you file, not in your paycheck, which is why this calculator doesn't subtract them. The federal deduction for overtime pay works the same way, and our <a href="/no-tax-on-overtime-calculator">no tax on overtime calculator</a> estimates it.</p>

<h2>Limitations</h2>
<ul>
<li>This estimates withholding. Your final Georgia tax is settled on Form 500, where credits and other subtractions may change it.</li>
<li>The calculator treats all pay as regular wages. Use the bonus section above for a separate bonus payment.</li>
<li>Voluntary deductions not entered above are not included.</li>
</ul>`,
  faqs: [
    { q: 'What is the Georgia income tax rate?', a: '4.99%, a flat rate on all taxable income, set by HB 463 retroactive to January 1, 2026. It may fall by 0.125 points a year from 2027 if state revenue targets are met.' },
    { q: 'What is the Georgia standard deduction for withholding?', a: '$15,000 for single, head of household, married filing separately, or married with both spouses working, and $30,000 for married filing jointly with one spouse working.' },
    { q: 'How much does each dependent reduce Georgia withholding?', a: 'Each dependent or additional allowance on Form G-4 removes $5,000 of wages from Georgia tax, saving about $249.50 a year at 4.99%.' },
    { q: 'How much is $60,000 a year after taxes in Georgia?', a: 'For a single filer with no dependents and no deductions, about $48,212 a year, or $1,854.32 every two weeks.' },
    { q: 'How much tax is taken from a bonus in Georgia?', a: 'Georgia withholds 4.99% of the bonus. If your employer uses the federal flat rate, 22% federal tax, 6.2% Social Security and 1.45% Medicare also come out, leaving about $653.60 of a $1,000 bonus.' },
    { q: 'Do Georgia cities have an income tax?', a: 'No. Georgia has no local income tax on wages, so your paycheck shows only federal and state income tax.' },
  ],
  sources: [
    { name: "Georgia Department of Revenue: Employer's Withholding Tax Guide 2026 (revised June 2026)", url: 'https://dor.georgia.gov/document/document/2026-employers-tax-guide-updated-june-2026/download' },
    { name: 'Georgia General Assembly: HB 463 (2026), as passed', url: 'https://www.legis.ga.gov/api/legislation/document/20252026/249080' },
    { name: 'IRS Publication 15: supplemental wages', url: 'https://www.irs.gov/publications/p15' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
