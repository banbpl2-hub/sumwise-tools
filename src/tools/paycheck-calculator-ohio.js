import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/ohio',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Ohio Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'paycheck calculator ohio',
  secondaryKeywords: ['ohio paycheck calculator', 'oh paycheck calculator', 'ohio salary calculator', 'ohio take home pay calculator', 'columbus ohio paycheck calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-17',
  updated: '2026-12-19',
  blurb: 'Ohio take-home pay after federal tax, FICA, Ohio withholding with IT 4 exemptions, and city and school district income taxes.',
  title: 'Paycheck Calculator Ohio: Take-Home Pay After Tax',
  description: 'Free Ohio paycheck calculator. Take-home pay after federal tax, FICA, Ohio withholding with IT 4 exemptions, and city and school district taxes.',
  h1: 'Ohio Paycheck Calculator',
  lede: 'Estimate your Ohio take-home pay. The calculator applies 2027 federal withholding, Social Security and Medicare, Ohio’s employer withholding formula effective August 1, 2026 with your IT 4 exemptions, and optional city (municipal) and school district income taxes.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/pennsylvania', 'time-card-calculator'],
  calculator: paycheckForm('ohio'),
  factsTitle: 'Ohio payroll tax at a glance',
  stateFacts: [
    '<strong>New flat rate on the annual return:</strong> from 2026, Ohio taxes nonbusiness income over $26,050 at a flat 2.75%, under House Bill 96.',
    '<strong>Withholding uses its own table:</strong> employers withhold at 1.6%, 2.99% and 3.4% on annualized wages after $650 per IT 4 exemption, under tables effective August 1, 2026, so withholding is usually a little higher than the final tax.',
    '<strong>City income taxes:</strong> most Ohio cities and villages tax wages, commonly 1% to 2.5%, usually where you work, with credit rules for where you live.',
    '<strong>School district income taxes:</strong> some school districts add their own income tax for residents.',
  ],
  content: `
<h2>How Ohio withholding works</h2>
<p>Ohio has three layers of income tax on wages: state, city and, in some places, school district. For the state layer, employers use the Ohio Department of Taxation's withholding formula, which is separate from the rates on your annual return:</p>
<div class="formula">Taxable wage = annual wages − $650 × IT 4 exemptions
Up to $26,050:        1.6% of taxable wage
$26,050 – $100,000:   $416.80 + 2.99% of the amount over $26,050
Over $100,000:        about $2,628 + 3.4% of the amount over $100,000
(effective for payroll periods ending on or after August 1, 2026)</div>
<p>On your annual IT 1040, the 2026 rules tax the first $26,050 of nonbusiness income at 0% and the rest at a flat 2.75%. Because the withholding table starts taxing from the first dollar and uses higher rates, most Ohio employees get some state tax back when they file. Employers had used higher rates (1.775%, 2.99% and 3.64%) from October 1, 2025 until July 31, 2026.</p>

<h2>Example: $60,000 salary in Ohio</h2>
<p>A single employee earning $60,000, paid every two weeks, claiming one IT 4 exemption, before any city tax:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Ohio income tax</td><td class="num">−$54.33</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,886.36</th></tr></tbody></table></div>
<p>The taxable wage is $60,000 − $650 = $59,350, so annual withholding is $416.80 + 2.99% × $33,300 = $1,412.47, or $54.33 per paycheck.</p>

<p>Before any city tax, Ohio comes out ahead of its neighbors to the east and north: $18.14 more per paycheck than the <a href="/paycheck-calculator/pennsylvania">Pennsylvania paycheck calculator</a> and $34.10 more than <a href="/paycheck-calculator/michigan">Michigan take-home pay</a>. Every state is side by side in our <a href="/take-home-pay-by-state-2027">2027 take-home pay study</a>.</p>

<h2>Add your city income tax</h2>
<p>For most Ohio workers the city tax is as large as the state tax, or larger. At a 2.5% city rate, the same employee pays another $57.69 per paycheck and takes home about <strong>$1,828.67</strong>. With a 2% city tax and a 1% school district tax, local taxes are $69.23 and take-home pay is about $1,817.13. Your employer usually withholds tax for the city where you work. If you live in a different city that also taxes income, you may owe it the difference, depending on the credit your home city gives for tax paid to your work city. Check your city's current rate with its tax department or the Regional Income Tax Agency (RITA) or Central Collection Agency (CCA) if your city uses one.</p>

<h2>School district income tax</h2>
<p>About a third of Ohio's school districts levy an income tax, based on where you live, not where you work. Employers withhold it if you tell them your district on Form IT 4. Some districts tax all income, others only earned income; the calculator applies the rate you enter to gross wages, so the figure is approximate.</p>

<h2>Example: married with two children</h2>
<p>A married employee filing jointly, earning $85,000 and paid every two weeks, claiming four IT 4 exemptions (self, spouse and two children) has federal income tax of $219.38, Social Security of $202.69, Medicare of $47.40 and Ohio withholding of <strong>$80.83</strong>, for take-home pay of about $2,718.93 before city tax.</p>

<h2>Bonuses</h2>
<p>For bonuses and other irregular payments, the Ohio Department of Taxation allows employers to withhold at an optional flat rate of 2.75% for 2026, instead of running the payment through the withholding table.</p>

<h2>Limitations</h2>
<ul>
<li>Withholding is an estimate. Your final tax is settled on Ohio IT 1040, city returns and SD 100 school district returns.</li>
<li>The top-bracket base is rounded; the effect is a few cents a year.</li>
<li>City tax is applied to gross wages. Some cities tax a slightly different wage base, such as Medicare wages including 401(k) deferrals.</li>
</ul>`,
  faqs: [
    { q: 'What is the Ohio income tax rate for 2026?', a: 'On the annual return, nonbusiness income up to $26,050 is taxed at 0% and income above that at a flat 2.75%, under House Bill 96.' },
    { q: 'Why is my Ohio withholding higher than 2.75%?', a: 'Employers use separate withholding tables. From August 1, 2026 they withhold at 1.6%, 2.99% and 3.4% on annualized wages after $650 per IT 4 exemption, so many people get a refund.' },
    { q: 'How much is $60,000 a year after taxes in Ohio?', a: 'For a single filer with one exemption paid every two weeks, about $1,886.36 per paycheck before city tax, or roughly $49,045 a year. A 2.5% city tax lowers that to about $1,828.67.' },
    { q: 'Do I pay city income tax in Ohio?', a: 'Most Ohio cities and villages tax wages, usually where you work. Your home city may also tax you, with a credit for tax paid to your work city.' },
  ],
  sources: [
    { name: 'Ohio Department of Taxation: Optional Computer Formula (effective August 1, 2026)', url: 'https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/employer_withholding/2026%20Withholding%20Tables/WHT_OptionalComputerFormula_2026.pdf' },
    { name: 'Ohio Revised Code 5747.02: income tax rates', url: 'https://codes.ohio.gov/assets/laws/revised-code/authenticated/57/5747/5747.02/9-30-2025/5747.02-9-30-2025.pdf' },
    { name: 'Ohio Department of Taxation: 2026 Employer and School District Withholding Filing Guidelines', url: 'https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/employer_withholding/2025-2026%20NYP%20Updates/2026_OH_Employer_School_District_Withholding_Tax_Filing_Guidelines.pdf' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
