import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/pennsylvania',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Pennsylvania Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'paycheck calculator pa',
  secondaryKeywords: ['pennsylvania paycheck calculator', 'pa paycheck calculator', 'pennsylvania salary calculator', 'philadelphia paycheck calculator', 'pennsylvania take home pay calculator', 'hourly paycheck calculator pa'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-17',
  updated: '2026-12-19',
  blurb: 'Pennsylvania take-home pay after federal tax, FICA, the 3.07% state tax, local earned income tax, LST and the employee UC contribution.',
  title: 'Paycheck Calculator PA: Pennsylvania Take-Home Pay',
  description: 'Free Pennsylvania paycheck calculator. Take-home pay after federal tax, FICA, PA’s 3.07% tax, local EIT (incl. Philadelphia), LST and UC.',
  h1: 'Pennsylvania Paycheck Calculator',
  lede: 'Estimate your Pennsylvania take-home pay. The calculator applies 2027 federal withholding, Social Security and Medicare, Pennsylvania’s flat 3.07% income tax, your local earned income tax (including Philadelphia’s Wage Tax), the Local Services Tax and the small employee unemployment contribution.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/ohio', 'time-card-calculator'],
  calculator: paycheckForm('pennsylvania'),
  factsTitle: 'Pennsylvania payroll tax at a glance',
  stateFacts: [
    '<strong>Flat 3.07% state tax:</strong> employers withhold 3.07% of compensation from residents and from nonresidents working in Pennsylvania. There is no state W-4, standard deduction or personal exemption.',
    '<strong>401(k) contributions are taxed:</strong> unlike federal tax, Pennsylvania does not exclude employee 401(k) or 403(b) deferrals from taxable compensation.',
    '<strong>Local earned income tax (EIT):</strong> most municipalities and school districts levy an EIT, commonly 1% or more combined. Philadelphia’s Wage Tax is 3.735% for residents and 3.425% for nonresidents from July 1, 2026.',
    '<strong>Local Services Tax (LST):</strong> many workplaces charge up to $52 a year.',
    '<strong>Employees pay unemployment:</strong> Pennsylvania is one of few states where employees contribute to unemployment compensation: 0.07% of gross wages for 2026.',
  ],
  content: `
<h2>How Pennsylvania paycheck taxes work</h2>
<p>Pennsylvania has one of the simplest state income taxes and one of the most complicated sets of local taxes. A Pennsylvania pay stub usually has up to four state and local lines on top of federal tax, Social Security and Medicare:</p>
<div class="formula">PA income tax     = 3.07% × compensation   (no exemptions; 401(k) deferrals included)
Local EIT         = local rate × compensation (resident or work location, whichever is higher)
Local Services Tax = flat amount, up to $52 a year
PA UC (employee)  = 0.07% × gross wages</div>
<p>Because the state rate is flat and there are no allowances, Pennsylvania has no state version of Form W-4. Your federal W-4 still controls federal withholding.</p>

<h2>Example: $60,000 salary in Pennsylvania</h2>
<p>A single employee earning $60,000, paid every two weeks, living and working somewhere with a 1% combined earned income tax:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Pennsylvania income tax (3.07%)</td><td class="num">−$70.85</td></tr>
<tr><td>Local earned income tax (1%)</td><td class="num">−$23.08</td></tr>
<tr><td>PA unemployment (0.07%)</td><td class="num">−$1.62</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,845.14</th></tr></tbody></table></div>
<p>If the workplace also charges the $52 Local Services Tax, take-home falls to about $1,843.14 (the calculator spreads it evenly; many employers deduct it in equal amounts each pay period).</p>

<p>Leave out the local tax and Pennsylvania’s 3.07% plus the 0.07% unemployment contribution leaves $1,868.22 on a $60,000 salary, $18.14 less than the <a href="/paycheck-calculator/ohio">Ohio paycheck calculator</a> shows. Local earned income taxes in both states can change that order; see the notes in our <a href="/take-home-pay-by-state-2027">take-home pay by state study</a>.</p>

<h2>Philadelphia: the Wage Tax</h2>
<p>Philadelphia is outside the statewide local EIT system and levies its own Wage Tax. From July 1, 2026 the rate is <strong>3.735% for residents</strong> and <strong>3.425% for nonresidents</strong> who work in the city. The same $60,000 employee living in Philadelphia pays about $86.19 per paycheck in Wage Tax instead of $23.08, for take-home pay of about <strong>$1,782.03</strong>. Enter 3.735 or 3.425 in the <em>Local earned income tax</em> field to see your figure. The city has been cutting the rate a little each July, so check the current rate on phila.gov.</p>

<h2>Why a 401(k) saves less tax in Pennsylvania</h2>
<p>Pennsylvania taxes employee 401(k) and 403(b) contributions when they are made. If the $60,000 employee above puts 6% ($138.46 per paycheck) into a traditional 401(k), federal income tax falls from $190.46 to $173.85, but Pennsylvania tax stays at $70.85 and local EIT stays at $23.08. Take-home pay is about $1,723.29. The upside is that Pennsylvania generally does not tax the part of your withdrawals that you already paid PA tax on. Health insurance premiums paid through a section 125 cafeteria plan are generally excluded from PA compensation.</p>

<h2>Example: hourly paycheck in PA</h2>
<p>An employee earning $18 an hour for 80 hours every two weeks grosses $1,440. With a 1% EIT and the $52 LST, deductions are $86.34 federal income tax, $89.28 Social Security, $20.88 Medicare, $44.21 Pennsylvania tax, $16.40 local taxes and $1.01 unemployment. Take-home pay is about <strong>$1,181.88</strong>.</p>

<h2>Which local rate applies to you?</h2>
<p>Under Pennsylvania's Act 32, your employer withholds local EIT at the higher of the rate where you live (the resident rate) and the rate where you work (the nonresident rate). Rates are set by each municipality and school district and are identified by a six-digit PSD code. The Pennsylvania Department of Community and Economic Development publishes a searchable list of rates; your employer can also tell you which code they use.</p>

<h2>Bonuses, and neighboring states</h2>
<p>Bonuses and other supplemental pay are withheld at the same flat 3.07%. Pennsylvania has reciprocal agreements with Indiana, Maryland, New Jersey, Ohio, Virginia and West Virginia: residents of those states who work in Pennsylvania can file a certificate of residency so their employer withholds their home state's tax instead.</p>

<h2>Limitations</h2>
<ul>
<li>The Local Services Tax may be deducted unevenly, prorated, or waived for low earners where the municipality allows it.</li>
<li>Withholding is an estimate. Your final tax is settled on your PA-40 and local returns.</li>
</ul>`,
  faqs: [
    { q: 'What is the Pennsylvania income tax rate?', a: 'A flat 3.07% on compensation, the same for every income level. There is no standard deduction or personal exemption.' },
    { q: 'Does Pennsylvania tax 401(k) contributions?', a: 'Yes. Employee 401(k) and 403(b) deferrals are included in Pennsylvania taxable compensation, so they reduce federal tax but not PA tax.' },
    { q: 'What is the Philadelphia wage tax rate?', a: 'From July 1, 2026, 3.735% for Philadelphia residents and 3.425% for nonresidents who work in the city.' },
    { q: 'Why is there an unemployment deduction on my Pennsylvania paycheck?', a: 'Pennsylvania requires employees to contribute to unemployment compensation: 0.07% of gross wages for 2026.' },
    { q: 'What is the Local Services Tax?', a: 'A flat local tax, up to $52 a year, charged by many Pennsylvania municipalities on people who work there.' },
  ],
  sources: [
    { name: 'Pennsylvania Department of Revenue: Employer Withholding', url: 'https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/employer-withholding' },
    { name: 'PA Department of Labor & Industry: Calculating UC Contributions (employee rate)', url: 'https://www.pa.gov/agencies/dli/resources/for-employers-and-educators/how-to-file/uc-tax/calculating-contributions--penalties-and-interest.html' },
    { name: 'City of Philadelphia: Wage Tax (employers)', url: 'https://www.phila.gov/services/payments-assistance-taxes/taxes/business-taxes/business-taxes-by-type/wage-tax-employers/' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
