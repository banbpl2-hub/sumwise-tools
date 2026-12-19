import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator',
  name: 'Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'paycheck calculator',
  secondaryKeywords: ['salary paycheck calculator', 'take home pay calculator', 'hourly paycheck calculator', 'net pay calculator', 'paycheck tax calculator', 'gross to net calculator', 'hourly payroll calculator', 'easy payroll calculator', 'how to calculate check amount', 'bi weekly paycheck calculator', 'paycheck calculator with 401k', 'paycheck calculator by salary', 'paycheck calculator exempt', 'how much will my next paycheck be'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-12',
  updated: '2026-12-19',
  blurb: 'Turn salary or hourly pay into take-home pay after 2027 federal tax, Social Security, Medicare and state tax.',
  title: 'Paycheck Calculator 2027: Salary and Hourly Take-Home Pay',
  description: 'Free 2027 paycheck calculator. See take-home pay after federal income tax, Social Security, Medicare, state tax and deductions, for salary or hourly pay.',
  h1: 'Paycheck Calculator',
  lede: 'Work out your take-home pay for 2027 from a salary or an hourly wage. The calculator uses the IRS withholding method employers use, the 2027 Social Security wage base, and state withholding rules for the states listed.',
  script: '/assets/js/ui/paycheck.js',
  related: ['time-card-calculator', 'paycheck-calculator/georgia', 'paycheck-calculator/virginia'],
  calculator: paycheckForm(null),
  content: `
<h2>State paycheck calculators</h2>
<p>Each state page uses that state's own withholding formula, explains its rules and has worked examples:</p>
<div class="state-links"><a class="btn ghost small" href="/paycheck-calculator/alabama">Alabama</a><a class="btn ghost small" href="/paycheck-calculator/florida">Florida</a><a class="btn ghost small" href="/paycheck-calculator/georgia">Georgia</a><a class="btn ghost small" href="/paycheck-calculator/illinois">Illinois</a><a class="btn ghost small" href="/paycheck-calculator/massachusetts">Massachusetts</a><a class="btn ghost small" href="/paycheck-calculator/michigan">Michigan</a><a class="btn ghost small" href="/paycheck-calculator/new-jersey">New Jersey</a><a class="btn ghost small" href="/paycheck-calculator/ohio">Ohio</a><a class="btn ghost small" href="/paycheck-calculator/pennsylvania">Pennsylvania</a><a class="btn ghost small" href="/paycheck-calculator/texas">Texas</a><a class="btn ghost small" href="/paycheck-calculator/utah">Utah</a><a class="btn ghost small" href="/paycheck-calculator/virginia">Virginia</a><a class="btn ghost small" href="/paycheck-calculator/washington">Washington</a></div>
<p>We add a state only after checking every rate against that state's tax department. If you live in a state without a wage income tax, such as Washington or Nevada, choose "Federal only" above. Texas and Florida have no state income tax, but their pages cover state-specific pay rules.</p>
<p>How do the states compare? See our <a href="/take-home-pay-by-state-2027">2027 take-home pay by state study</a>: the same $60,000 salary ranked across all 11 states.</p>

<h2>How to use the paycheck calculator</h2>
<ol>
<li>Choose your state, or "Federal only".</li>
<li>Enter your yearly salary, or your hourly rate and the hours in one pay period. Overtime hours are paid at 1.5× your rate.</li>
<li>Pick how often you are paid and the filing status on your Form W-4.</li>
<li>Open <em>Deductions and W-4 details</em> to add 401(k) contributions, health premiums, or the amounts in Steps 2–4 of your W-4.</li>
</ol>
<p>The result shows your take-home pay per paycheck and per year, with every deduction listed. It is meant to be an easy payroll calculator: one screen, sensible defaults, and nothing to sign up for. Nothing you enter leaves your browser.</p>

<h2>How to calculate your check amount</h2>
<p>Take-home pay, also called net pay, is your gross pay minus taxes and deductions. To work out a check amount by hand, follow the same order a payroll system uses:</p>
<ol>
<li><strong>Gross pay:</strong> salary divided by the number of pay periods, or hourly rate × hours, plus overtime.</li>
<li><strong>Pre-tax deductions:</strong> subtract traditional 401(k) contributions and section 125 benefits to get the wages that are taxed.</li>
<li><strong>Federal income tax:</strong> annualize your taxable income, subtract the W-4 standard deduction allowance, apply the federal tax brackets (tax rates of 10% to 37%), then divide by your pay periods.</li>
<li><strong>Social Security and Medicare:</strong> 6.2% and 1.45% of wages, with the limits shown below.</li>
<li><strong>State and local taxes:</strong> state income tax, and in some places a city, county or school district tax.</li>
<li><strong>After-tax deductions:</strong> Roth 401(k), union dues and similar items. What remains is your check amount.</li>
</ol>
<p>In formula form, each paycheck loses four main things:</p>
<div class="formula">Take-home pay = gross pay
               − federal income tax withholding
               − Social Security tax (6.2% of wages up to $192,300 in 2027)
               − Medicare tax (1.45% of all wages, plus 0.9% over $200,000)
               − state income tax withholding (if your state has one)
               − pre-tax and after-tax deductions</div>
<h3>Federal income tax</h3>
<p>Employers use the <strong>percentage method</strong> from IRS Publication 15-T. Your pay is converted to a yearly figure and reduced by an allowance for the standard deduction: $8,600 for single filers and $12,900 for married filing jointly, unless the W-4 Step 2 box is checked. The 2027 withholding brackets of 10% to 37% are then applied, any Step 3 dependent credits are subtracted, and the result is divided back over your pay periods.</p>
<h3>Social Security and Medicare (FICA)</h3>
<p>Social Security tax is 6.2% of wages up to the 2027 wage base of $192,300, a maximum of $11,922.60 for the year. Medicare is 1.45% with no limit. Employers also withhold an extra 0.9% Medicare tax on wages above $200,000 in a calendar year. Your employer pays a matching 6.2% and 1.45%, which does not come out of your paycheck.</p>
<h3>Pre-tax deductions</h3>
<p>Traditional 401(k) and 403(b) contributions lower the wages subject to income tax, but not Social Security and Medicare. Section 125 benefits such as health, dental and vision premiums, FSA and HSA contributions through payroll lower both. After-tax deductions, such as Roth 401(k) contributions, lower take-home pay without reducing tax.</p>

<h2>Bi-weekly paycheck example: $60,000 salary</h2>
<p>A single filer earning $60,000 a year is paid $2,307.69 every two weeks. With no state income tax and no deductions:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,940.69</th></tr></tbody></table></div>
<p>That is about $50,458 a year, with 15.9% of gross pay going to taxes. Through our state calculators, the same salary takes home $1,854.32 per paycheck in Georgia, $1,844.06 in Alabama, $1,840.30 in Virginia and $1,838.00 in Utah.</p>

<h2>Paycheck calculator with 401(k): what a contribution really costs</h2>
<p>A traditional 401(k) contribution comes out of your pay before federal income tax is figured, so your take-home pay drops by less than the amount you save. Using the same $60,000 single filer paid every two weeks, a 5% contribution is $115.38 per paycheck:</p>
<div class="table-scroll"><table><thead><tr><th>Per paycheck</th><th class="num">No 401(k)</th><th class="num">5% to 401(k)</th></tr></thead><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td><td class="num">$2,307.69</td></tr>
<tr><td>401(k) contribution</td><td class="num">$0.00</td><td class="num">−$115.38</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td><td class="num">−$176.62</td></tr>
<tr><td>Social Security and Medicare</td><td class="num">−$176.54</td><td class="num">−$176.54</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,940.69</th><th class="num">$1,839.15</th></tr></tbody></table></div>
<p>Saving $115.38 lowers the check by $101.54, because federal withholding falls by $13.84 (this earner’s top withholding bracket is 12%). Social Security and Medicare do not change, since they still apply to 401(k) wages. In a state with an income tax, the state withholding usually falls too. To try your own numbers, open <em>Deductions and W-4 details</em> above and enter your contribution per paycheck. A Roth 401(k) is different: it goes in the after-tax box and does not lower your withholding.</p>

<h2>Paycheck if you claim exempt on Form W-4</h2>
<p>Claiming exempt tells your employer not to withhold federal income tax at all. The 2027 Form W-4 allows it only if you had no federal income tax liability in 2026 and expect none in 2027, and the exemption has to be renewed with a new Form W-4 by February 15, 2028. Exempt status does not stop Social Security and Medicare, and it does not change state withholding unless your state has its own exemption form.</p>
<p>For the $60,000 bi-weekly example, an exempt paycheck would be $2,307.69 − $143.08 − $33.46 = <strong>$2,131.15</strong>. This calculator has no exempt switch, so treat the federal line in the results as $0 if that is your situation. Most people earning a regular salary owe some tax, so claiming exempt when you don’t qualify usually means a bill, and possibly a penalty, when you file.</p>

<h2>Hourly payroll calculator: salary vs. hourly pay</h2>
<p>Choose <strong>By the hour</strong> to use this as an hourly payroll calculator, for your own paycheck or an employee’s. Gross pay per paycheck is the hourly rate times regular hours, plus overtime hours at 1.5× the rate. For example, 4 overtime hours at $22 an hour add 4 × $33 = $132, so 80 regular hours plus 4 overtime hours gross $1,892. Someone earning $22 an hour for 80 hours every two weeks grosses $1,760 and, filing single with no state tax, takes home about $1,500.62. If you track hours on a time sheet, our <a href="/time-card-calculator">time card calculator</a> totals your week, including overtime, before you estimate taxes here.</p>

<p>Physicians and other clinicians paid on productivity often earn per work RVU rather than per hour. The <a href="/rvu-calculator">RVU calculator</a> turns RVUs into a Medicare payment and wRVU pay; enter that yearly figure here as a salary to see the take-home amount.</p>

<h2>Limitations</h2>
<ul>
<li>Results are estimates of <em>withholding</em>, not your final tax bill. Your actual tax is settled when you file your return.</li>
<li>Social Security is averaged across the year. In reality withholding stops once your wages pass $192,300, so later paychecks are larger.</li>
<li>Local income taxes, state disability or family-leave premiums, wage garnishments and bonuses taxed at the supplemental rate are not included.</li>
<li>Rates are 2027 figures. See the sources below and the date at the top of this page.</li>
</ul>`,
  faqs: [
    { q: 'How do I calculate my take-home pay?', a: 'Subtract federal income tax withholding, Social Security (6.2%), Medicare (1.45%), any state income tax and your deductions from your gross pay. This calculator does each step using 2027 IRS and state rules.' },
    { q: 'What percentage of my paycheck goes to taxes?', a: 'It depends on income, filing status and state. A single filer earning $60,000 with no state income tax pays about 15.9% in federal income tax, Social Security and Medicare combined.' },
    { q: 'What is the Social Security wage limit for 2027?', a: '$192,300. Social Security tax of 6.2% applies only up to that amount of wages, so the maximum an employee pays in 2027 is $11,922.60.' },
    { q: 'Does a 401(k) reduce my taxes?', a: 'Traditional 401(k) contributions reduce the wages used for federal (and most state) income tax, but not Social Security and Medicare. Roth contributions do not reduce current taxes.' },
    { q: 'How much will my next paycheck be?', a: 'Enter your salary or hourly rate and hours for the pay period, your pay frequency and your W-4 filing status. The result per paycheck is your estimated next check. It will match closely if nothing changes: no bonus, overtime, new deduction or wage-base limit reached that period.' },
    { q: 'Are online paycheck calculators accurate?', a: 'They are estimates. A good one uses the current IRS Publication 15-T percentage method and the state’s official withholding tables, as this one does for 2027, and lets you enter your W-4 and deductions. Small differences from your pay stub of a few dollars are normal; large ones usually mean a deduction or local tax was left out.' },
    { q: 'Which paycheck calculator is the most accurate?', a: 'Your employer’s payroll system is the only exact answer, because it knows every deduction. Among online tools, look for one that names its tax year and sources, follows the IRS percentage method, and lets you add 401(k), benefits and W-4 details. Then check it against a recent pay stub.' },
    { q: 'Why is my real paycheck slightly different?', a: 'Employers round differently, may use wage-bracket tables instead of the percentage method, and may include items this calculator does not, such as local taxes or benefit deductions.' },
  ],
  sources: [
    { name: 'IRS Publication 15-T (2027), Federal Income Tax Withholding Methods', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
    { name: 'Social Security Administration, Cost-of-Living Increase and Other Determinations for 2027 (Federal Register)', url: 'https://public-inspection.federalregister.gov/2026-21796.pdf' },
    { name: 'IRS Publication 15 (Circular E), Employer’s Tax Guide', url: 'https://www.irs.gov/publications/p15' },
    { name: 'IRS Form W-4 (2027), Employee’s Withholding Certificate', url: 'https://www.irs.gov/pub/irs-pdf/fw4.pdf' },
  ],
};
