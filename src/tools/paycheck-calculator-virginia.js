import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/virginia',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Virginia Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'virginia paycheck calculator',
  secondaryKeywords: ['va paycheck calculator', 'virginia salary calculator', 'virginia take home pay calculator', 'virginia hourly paycheck calculator', 'virginia payroll calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-19',
  blurb: 'Virginia take-home pay for 2027 after federal tax, FICA and Virginia’s 2%–5.75% income tax.',
  title: 'Virginia Paycheck Calculator 2027: Take-Home Pay After Tax',
  description: 'Free Virginia paycheck calculator for 2027. Estimate take-home pay after federal tax, Social Security, Medicare and Virginia income tax, for salary or hourly pay.',
  h1: 'Virginia Paycheck Calculator',
  lede: 'See what you actually take home in Virginia in 2027. The calculator applies the IRS withholding method, Social Security and Medicare, and Virginia’s own withholding formula, including the higher 2027 standard deduction.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/utah', 'time-card-calculator'],
  calculator: paycheckForm('virginia'),
  factsTitle: 'Virginia payroll tax at a glance (2027)',
  stateFacts: [
    '<strong>Income tax rates:</strong> 2% on the first $3,000 of taxable income, 3% up to $5,000, 5% up to $17,000, and 5.75% above $17,000.',
    '<strong>Standard deduction:</strong> $9,200 for single filers and $18,400 for married filing jointly in tax year 2027, up from $8,750 and $17,500.',
    '<strong>Exemptions on Form VA-4:</strong> $930 for you, your spouse and each dependent, plus $800 each for age 65+ or blindness.',
    '<strong>No local income tax:</strong> Virginia cities and counties do not tax wages.',
    '<strong>Reciprocity:</strong> agreements with D.C., Kentucky, Maryland, Pennsylvania and West Virginia can exempt qualifying commuters from the other state’s tax.',
  ],
  content: `
<h2>How Virginia taxes your paycheck</h2>
<p>Virginia has a graduated income tax with four brackets, from 2% to 5.75%. The top rate starts at just $17,000 of taxable income, so most full-time workers pay 5.75% on most of their income. Employers withhold Virginia tax using a formula published by Virginia Tax. It turns each paycheck into a yearly figure, subtracts the standard deduction and your exemptions, applies the brackets and divides the result back over your pay periods.</p>
<div class="formula">Taxable income (T) = annual wages − standard deduction − ($930 × exemptions) − ($800 × age/blind exemptions)
Virginia tax (W)   = 2% of T up to $3,000
                   + 3% of T from $3,000 to $5,000
                   + 5% of T from $5,000 to $17,000
                   + 5.75% of T above $17,000
Per paycheck       = W ÷ pay periods per year</div>
<p>Federal income tax, Social Security and Medicare are calculated as on our main <a href="/paycheck-calculator">paycheck calculator</a>. Virginia tax is then added on top.</p>

<h2>What changed for 2027</h2>
<p>Virginia's 2026 Appropriation Act raised the standard deduction to <strong>$9,200 for single filers and $18,400 for married couples filing jointly</strong> for tax year 2027, and to $9,300 and $18,600 for 2028 and 2029. Without that law, the deduction would have dropped back to $3,000 and $6,000 after 2026.</p>
<div class="callout"><strong>Note on withholding tables:</strong> when this page was last updated, Virginia Tax had not yet published its 2027 employer withholding tables. This calculator applies the 2027 standard deduction set by law to Virginia's current official formula. If your employer still uses the older tables early in 2027, your actual withholding may be a few dollars higher per paycheck. We will update this page when the new tables are released.</div>

<h2>Example: $60,000 salary in Virginia</h2>
<p>A single employee claiming one exemption on Form VA-4, earning $60,000 and paid every two weeks:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Virginia income tax</td><td class="num">−$100.39</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,840.30</th></tr></tbody></table></div>
<p>Virginia's share works out like this: $60,000 − $9,200 − $930 = $49,870 of taxable income. The tax is $720 + 5.75% × $32,870 = $2,610.03 a year, or $100.39 per paycheck. Take-home pay is about $47,848 a year.</p>

<p>Against other states in our <a href="/take-home-pay-by-state-2027">2027 take-home pay study</a>, <a href="/paycheck-calculator/georgia">Georgia take-home pay</a> is $14.02 higher per paycheck on the same salary, and the <a href="/paycheck-calculator/utah">Utah paycheck calculator</a> comes out $2.30 lower.</p>

<h2>Example: married, $90,000, with a 401(k)</h2>
<p>An employee filing jointly on the W-4, claiming two Virginia exemptions, earning $90,000 and putting $200 of each biweekly paycheck into a traditional 401(k), takes home about <strong>$2,625.09 per paycheck</strong>. Virginia tax is $153.18 of that. The 401(k) contribution reduces the wages used for both federal and Virginia income tax, but not for Social Security and Medicare.</p>

<h2>Filling in Form VA-4</h2>
<p>Virginia uses its own withholding certificate, Form VA-4, separate from the federal W-4. You can claim one exemption for yourself, one for your spouse if they don't claim their own, and one for each dependent. Additional exemptions apply if you or your spouse are 65 or older or blind. More exemptions mean less tax withheld. If you work in another state and pay tax there, Form VA-4B may reduce your Virginia withholding.</p>

<h2>Working across state lines</h2>
<p>Virginia has reciprocal agreements with the District of Columbia, Kentucky, Maryland, Pennsylvania and West Virginia. If you qualify, usually by commuting daily and earning only wages there, you pay income tax only to your home state. For example, a Virginia resident who commutes to an office in Maryland generally has only Virginia tax withheld, after giving the employer Maryland's exemption form. The exact conditions differ by state, so check Virginia Tax's reciprocity guidance before you change your withholding.</p>

<h2>Limitations</h2>
<ul>
<li>This estimates withholding. Your final Virginia tax is settled on Form 760, where credits and itemized deductions may change it.</li>
<li>Bonuses can be withheld at Virginia's 5.75% supplemental rate, which this calculator does not model.</li>
<li>Results do not include voluntary deductions beyond those you enter.</li>
</ul>`,
  faqs: [
    { q: 'What is the Virginia income tax rate in 2027?', a: 'Virginia’s brackets are 2%, 3%, 5% and 5.75%. The 5.75% rate applies to taxable income above $17,000, so it is the rate most full-time workers pay on most of their income.' },
    { q: 'What is the Virginia standard deduction for 2027?', a: '$9,200 for single filers and $18,400 for married filing jointly, set by the 2026 Appropriation Act. It rises to $9,300 and $18,600 for 2028 and 2029.' },
    { q: 'Do Virginia cities have a local income tax?', a: 'No. Virginia localities do not levy an income tax on wages, so your paycheck shows only federal and Virginia state income tax.' },
    { q: 'How much is $60,000 a year after taxes in Virginia?', a: 'For a single filer with one exemption and no deductions, about $47,848 a year, or $1,840.30 every two weeks, using 2027 rates.' },
    { q: 'I live in Virginia but work in Maryland. Which state taxes my wages?', a: 'Under the Virginia–Maryland reciprocal agreement, a Virginia resident who commutes daily and earns only wages in Maryland is generally taxed only by Virginia. Give your employer Maryland Form MW507 to stop Maryland withholding.' },
  ],
  sources: [
    { name: 'Virginia Tax: Employer Withholding Tables and Formula', url: 'https://www.tax.virginia.gov/sites/default/files/vatax-pdf/employer-withholding-tables.pdf' },
    { name: 'Virginia Tax: 2026 Legislative Summary, Standard Deduction Extended and Increased', url: 'https://www.tax.virginia.gov/laws-rules-decisions/legislative-summaries/26-82' },
    { name: 'Virginia Tax: Reciprocity', url: 'https://www.tax.virginia.gov/reciprocity' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
