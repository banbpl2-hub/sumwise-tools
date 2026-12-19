import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/utah',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Utah Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'utah paycheck calculator',
  secondaryKeywords: ['utah salary calculator', 'utah take home pay calculator', 'utah hourly paycheck calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-19',
  blurb: 'Utah take-home pay for 2027 after federal tax, FICA and Utah’s flat 4.45% income tax.',
  title: 'Utah Paycheck Calculator 2027: Take-Home Pay After Tax',
  description: 'Free Utah paycheck calculator for 2027. Estimate take-home pay after federal tax, Social Security, Medicare and Utah’s flat 4.45% income tax, for salary or hourly pay.',
  h1: 'Utah Paycheck Calculator',
  lede: 'Estimate your Utah take-home pay for 2027. The calculator uses the IRS withholding method, Social Security and Medicare, and the Utah State Tax Commission’s withholding schedule, including the taxpayer allowance that shrinks as income rises.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/virginia', 'time-card-calculator'],
  calculator: paycheckForm('utah'),
  factsTitle: 'Utah payroll tax at a glance',
  stateFacts: [
    '<strong>Flat rate:</strong> 4.45% on taxable wages, lowered from 4.5% by S.B. 60, retroactive to January 1, 2026. Utah has cut its rate six years in a row.',
    '<strong>No state W-4:</strong> Utah employers base withholding on your federal Form W-4.',
    '<strong>Built-in allowance:</strong> withholding is reduced by a base allowance ($485 a year single, $970 married) that phases out at 1.3% of wages above $9,348 (single) or $18,696 (married).',
    '<strong>No local income tax:</strong> Utah cities and counties do not tax wages.',
    '<strong>Where it goes:</strong> Utah income tax revenue funds education.',
  ],
  content: `
<h2>How Utah withholding works</h2>
<p>Utah taxes income at a single flat rate, currently 4.45%. Withholding is not simply 4.45% of your pay, though. The Utah State Tax Commission's formula, in Publication 14, gives every employee a small <strong>base allowance</strong> that reduces withholding. The allowance shrinks by 1.3 cents for every dollar of wages above a threshold, so it mostly helps lower earners and disappears entirely at moderate incomes.</p>
<div class="formula">Gross tax        = annual wages × 4.45%
Allowance        = base allowance − 1.3% × (annual wages − threshold), not below 0
                   single/head of household: base $485, threshold $9,348
                   married filing jointly:   base $970, threshold $18,696
Utah withholding = gross tax − allowance, not below 0</div>
<p>Because Utah uses the federal Form W-4, your Utah column (single or married) follows the filing status on your W-4. Head of household filers use the single column.</p>

<h2>Example: $60,000 salary in Utah</h2>
<p>A single employee earning $60,000, paid every two weeks, with no pre-tax deductions:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Utah income tax</td><td class="num">−$102.69</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,838.00</th></tr></tbody></table></div>
<p>At $60,000 the allowance has fully phased out: $485 − 1.3% × ($60,000 − $9,348) is below zero. Utah withholding is therefore the full 4.45%: $2,670 a year, or $102.69 per paycheck. Take-home pay is about $47,788 a year.</p>

<p>Utah’s flat rate leaves $1,838.00 per paycheck, $2.30 behind the <a href="/paycheck-calculator/virginia">Virginia paycheck calculator</a> and $102.69 behind <a href="/paycheck-calculator/texas">Texas, where wages are not taxed</a>. Our <a href="/take-home-pay-by-state-2027">study of take-home pay by state</a> has the full table.</p>

<h2>Example: hourly worker, married</h2>
<p>A married employee filing jointly, earning $21.50 an hour for 80 hours every two weeks, grosses $1,720 per paycheck, or $44,720 a year. Utah's gross tax is $1,990.04. The married allowance of $970 is reduced by 1.3% × ($44,720 − $18,696) = $338.31, leaving $631.69. Utah withholding is $1,358.35 a year, or <strong>$52.24 per paycheck</strong>, and take-home pay is about $1,491.87.</p>

<h2>Utah's schedules for each pay frequency</h2>
<p>Publication 14 gives employers a separate schedule for each pay frequency, so payroll software does not have to annualise wages. The base allowance and threshold are the annual figures divided by pay periods and rounded:</p>
<div class="table-scroll"><table><thead><tr><th>Pay frequency</th><th class="num">Single allowance</th><th class="num">Single threshold</th><th class="num">Married allowance</th><th class="num">Married threshold</th></tr></thead><tbody>
<tr><td>Weekly</td><td class="num">$9</td><td class="num">$180</td><td class="num">$19</td><td class="num">$360</td></tr>
<tr><td>Every two weeks</td><td class="num">$19</td><td class="num">$360</td><td class="num">$37</td><td class="num">$719</td></tr>
<tr><td>Twice a month</td><td class="num">$20</td><td class="num">$390</td><td class="num">$40</td><td class="num">$779</td></tr>
<tr><td>Monthly</td><td class="num">$40</td><td class="num">$779</td><td class="num">$81</td><td class="num">$1,558</td></tr>
</tbody></table></div>
<p>Because of that rounding, a paycheck worked out with the per-period schedule can differ from this calculator's annualised estimate by a few cents.</p>

<h2>Utah's falling tax rate</h2>
<p>Utah has cut its income tax rate six years in a row. The two most recent cuts were to 4.5% for 2025 (H.B. 106) and to 4.45% for 2026 (S.B. 60). The changes are usually passed early in the year and applied back to January 1, after which the Tax Commission publishes new withholding schedules. This calculator uses the 4.45% schedule from Publication 14 (Rev. 04/26), the most recent official version when this page was updated. If the 2027 legislative session cuts the rate again, we will update the calculator and this page.</p>

<h2>Pre-tax deductions in Utah</h2>
<p>Utah's withholding starts from the same wages as federal income tax. Traditional 401(k) and 403(b) contributions and section 125 health benefits therefore lower your Utah withholding as well as your federal income tax. Social Security and Medicare are reduced only by section 125 benefits, not by 401(k) contributions. Add your deductions under <em>Deductions and W-4 details</em> to see the effect.</p>

<h2>Limitations</h2>
<ul>
<li>This estimates withholding. Your final Utah tax is settled on your TC-40 return, where the taxpayer tax credit and other credits are calculated exactly.</li>
<li>If the 2027 Utah rate changes during the year, withholding schedules change too. Check the date at the top of this page.</li>
<li>Voluntary deductions not entered in the calculator are not included.</li>
</ul>`,
  faqs: [
    { q: 'What is the Utah income tax rate?', a: '4.45%, a flat rate that applies to all taxable income. It was lowered from 4.5% by S.B. 60, retroactive to January 1, 2026.' },
    { q: 'Does Utah have a state W-4?', a: 'No. Utah employers calculate state withholding from your federal Form W-4, using the single or married column that matches your filing status.' },
    { q: 'Why is my Utah withholding less than 4.45% of my pay?', a: 'Utah’s formula subtracts a base allowance ($485 single, $970 married per year) that phases out at 1.3% of wages above $9,348 or $18,696. Lower earners keep part of the allowance, so their withholding is below 4.45%.' },
    { q: 'How much is $60,000 a year after taxes in Utah?', a: 'For a single filer with no deductions, about $47,788 a year, or $1,838.00 every two weeks, using 2027 federal rules and Utah’s 4.45% rate.' },
    { q: 'Do Utah cities have income taxes?', a: 'No. Utah has no local income tax on wages, so your paycheck shows only federal and state income tax.' },
  ],
  sources: [
    { name: 'Utah State Tax Commission: Publication 14, Withholding Tax Guide (Rev. 04/26)', url: 'https://tax.utah.gov/forms-pubs/pub-14' },
    { name: 'Utah State Tax Commission: Employer Withholding', url: 'https://tax.utah.gov/withholding/employers' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
