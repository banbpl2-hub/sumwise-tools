import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/michigan',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Michigan Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'michigan paycheck calculator',
  secondaryKeywords: ['paycheck calculator michigan', 'mi paycheck calculator', 'michigan salary calculator', 'michigan take home pay calculator', 'michigan hourly paycheck calculator', 'detroit paycheck calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Michigan take-home pay after federal tax, FICA, the 4.25% state tax and optional city income tax such as Detroit’s.',
  title: 'Michigan Paycheck Calculator: Take-Home Pay After Tax',
  description: 'Free Michigan paycheck calculator. Take-home pay after federal tax, FICA, Michigan’s 4.25% flat tax with MI-W4 exemptions, and city income tax.',
  h1: 'Michigan Paycheck Calculator',
  lede: 'Estimate your Michigan take-home pay. The calculator applies 2027 federal withholding, Social Security and Medicare, Michigan’s flat 4.25% rate after $5,900 for each MI-W4 exemption, and an optional city income tax for Detroit, Grand Rapids and other taxing cities.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/utah', 'time-card-calculator'],
  calculator: paycheckForm('michigan'),
  factsTitle: 'Michigan payroll tax at a glance',
  stateFacts: [
    '<strong>Flat rate:</strong> 4.25% on wages after exemptions. Michigan Treasury confirmed the 4.25% rate for the 2026 tax year.',
    '<strong>Exemptions, not a standard deduction:</strong> each exemption on Form MI-W4 (you, a spouse, each dependent) removes $5,900 a year from withholding wages for 2026.',
    '<strong>City income taxes:</strong> about two dozen Michigan cities tax income. Detroit charges 2.4% for residents and 1.2% for nonresidents; most other taxing cities charge 1% and 0.5%.',
    '<strong>Unemployment tax is employer-paid:</strong> it is not deducted from employee wages.',
  ],
  content: `
<h2>How Michigan withholding works</h2>
<p>Michigan has a single flat income tax rate and no standard deduction. Instead, employees claim <strong>exemptions</strong> on Form MI-W4: usually one for themselves, one for a spouse if filing jointly, and one for each dependent. Each exemption removes a fixed amount from annual wages before the rate is applied.</p>
<div class="formula">Michigan withholding (annual) = (annual wages − $5,900 × MI-W4 exemptions) × 4.25%
Per paycheck = annual withholding ÷ pay periods</div>
<p>For an employee paid every two weeks with one exemption, that is the same as subtracting $226.92 from each paycheck and withholding 4.25% of the rest. "Wages" here are the wages subject to federal income tax, so traditional 401(k) contributions reduce Michigan withholding too.</p>
<p><strong>About 2027 figures:</strong> the exemption amount is adjusted for inflation each year, and Michigan law can trigger a temporary rate cut when state revenue grows faster than inflation. Treasury confirmed 4.25% and $5,900 for 2026. This calculator uses those figures until Treasury publishes the 2027 withholding guide, and we will update it when that happens.</p>

<h2>How many MI-W4 exemptions to claim</h2>
<p>Most people claim one exemption for themselves, one for a spouse if they file jointly, and one for each dependent. If you have two jobs, or you and your spouse both work, claim each exemption on only one MI-W4, or your combined withholding will be too low. Form MI-W4 also lets you ask for extra withholding each pay period, and lets you claim exemption from withholding entirely if you expect to owe no Michigan income tax for the year, for example a student with a small part-time job. Bonuses and other supplemental pay are withheld at the same flat 4.25%.</p>

<h2>Example: $60,000 salary in Michigan</h2>
<p>A single employee earning $60,000, paid every two weeks, claiming one exemption:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Michigan income tax</td><td class="num">−$88.43</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,852.26</th></tr></tbody></table></div>
<p>Michigan tax is ($60,000 − $5,900) × 4.25% = $2,299.25 a year, or $88.43 per paycheck.</p>

<p>In our <a href="/take-home-pay-by-state-2027">2027 comparison of take-home pay by state</a>, Michigan lands between Ohio and Illinois: $34.10 per paycheck less than <a href="/paycheck-calculator/ohio">Ohio take-home pay</a> (before Ohio city taxes) and $20.23 more than the <a href="/paycheck-calculator/illinois">Illinois paycheck calculator</a> gives at the same salary.</p>

<h2>City income tax: Detroit and others</h2>
<p>If you live or work in a Michigan city with an income tax, your employer withholds it too. The same $60,000 employee living in Detroit pays the 2.4% resident rate: about <strong>$55.38</strong> more per paycheck, for take-home pay of about $1,796.88. In a city with a 1% resident rate, the city tax is about $23.08 and take-home pay about $1,829.18. Enter your city's rate in the <em>City income tax</em> field.</p>
<p>City taxes allow their own personal exemptions, often $600 per exemption, which slightly reduce the tax. This calculator applies the city rate to gross wages without those exemptions, so its city figure may be a few dollars a year high.</p>

<h2>Example: married, hourly, with children</h2>
<p>A married employee earning $21.50 an hour for 80 hours every two weeks ($1,720 per paycheck), filing jointly on the federal W-4 and claiming three Michigan exemptions, pays $44.31 federal income tax, $106.64 Social Security, $24.94 Medicare and <strong>$44.17</strong> Michigan tax. Take-home pay is $1,499.94 per paycheck.</p>

<h2>Example: 401(k) contributions</h2>
<p>A single employee earning $85,000 who contributes 6% to a traditional 401(k) ($196.15 per biweekly paycheck) pays Michigan tax on ($85,000 − $5,100 − $5,900) = $74,000, so $120.96 per paycheck instead of $129.30. Federal income tax falls too. Take-home pay is about $2,376.36.</p>

<h2>Limitations</h2>
<ul>
<li>Withholding is an estimate. Your final tax is settled on your MI-1040, where credits such as the homestead property tax credit may apply.</li>
<li>City tax is applied at a flat rate without city exemptions; check your city's rules for exact figures.</li>
<li>Pension and retirement income follow different Michigan withholding rules and are not covered here.</li>
</ul>`,
  faqs: [
    { q: 'What is the Michigan income tax rate?', a: '4.25%, a flat rate. Michigan Treasury confirmed 4.25% for the 2026 tax year.' },
    { q: 'How much is the Michigan personal exemption?', a: '$5,900 per exemption for 2026, claimed on Form MI-W4 for yourself, a spouse and each dependent.' },
    { q: 'How much is $60,000 a year after taxes in Michigan?', a: 'For a single filer with one exemption, paid every two weeks, about $1,852.26 per paycheck, or roughly $48,159 a year, before any city income tax.' },
    { q: 'What is the Detroit city income tax rate?', a: '2.4% for residents and 1.2% for nonresidents who work in Detroit. Most other Michigan cities with an income tax charge 1% for residents and 0.5% for nonresidents.' },
  ],
  sources: [
    { name: 'Michigan Department of Treasury: Withholding Tax Information by Calendar Year', url: 'https://www.michigan.gov/taxes/business-taxes/withholding/calendar-year-tax-information' },
    { name: 'Michigan Department of Treasury: 4.25% Income Tax Rate for the 2026 Tax Year', url: 'https://www.michigan.gov/treasury/reference/taxpayer-notices/2026/04/15/425-income-tax-rate-for-individuals-and-fiduciaries-in-2026-tax-year' },
    { name: 'Michigan Department of Treasury: Which cities impose an income tax?', url: 'https://www.michigan.gov/taxes/questions/iit/accordion/general/what-cities-impose-an-income-tax' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
