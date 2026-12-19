import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/new-jersey',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'New Jersey Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'nj paycheck calculator',
  secondaryKeywords: ['nj salary calculator', 'nj tax calculator', 'paycheck calculator nj', 'new jersey paycheck calculator', 'nj income tax calculator', 'paycheck calculator new jersey', 'new jersey income tax calculator', 'new jersey salary calculator', 'nj payroll calculator', 'nj take home pay calculator', 'nj paycheck tax calculator', 'new jersey take home pay calculator', 'new jersey payroll calculator', 'nj hourly paycheck calculator', 'nj net pay calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'New Jersey take-home pay after federal tax, FICA, NJ income tax from rate tables A–E, and the 2027 UI, disability and family leave deductions.',
  title: 'NJ Paycheck Calculator: New Jersey Take-Home Pay',
  description: 'Free NJ paycheck calculator for 2027. New Jersey take-home pay after federal tax, FICA, NJ withholding (rate tables A–E) and UI, TDI and FLI.',
  h1: 'New Jersey Paycheck Calculator',
  lede: 'Work out your New Jersey take-home pay for 2027. The calculator applies federal withholding, Social Security and Medicare, New Jersey income tax using the Division of Taxation’s rate tables and your NJ-W4 allowances, and the three employee deductions New Jersey requires: unemployment and workforce funds, temporary disability insurance and family leave insurance.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/pennsylvania', 'paycheck-calculator/massachusetts'],
  calculator: paycheckForm('newjersey'),
  factsTitle: 'New Jersey payroll deductions at a glance',
  stateFacts: [
    '<strong>Income tax withholding from 1.5% up:</strong> rate table A (single) runs from 1.5% to 11.8%; table B (married filing jointly, head of household) has wider brackets. Each NJ-W4 allowance removes $1,000 a year.',
    '<strong>Unemployment and workforce funds:</strong> 0.425% of wages up to $46,400 in 2027 (0.3825% UI plus 0.0425% WF/SWF), a maximum of $197.20.',
    '<strong>Disability (TDI) and Family Leave (FLI):</strong> 0.24% each in 2027, on wages up to $177,100, a maximum of $425.04 for each.',
    '<strong>401(k) yes, section 125 usually no:</strong> 401(k) deferrals are excluded from New Jersey wages; most cafeteria-plan deductions are not.',
    '<strong>Commuters from Pennsylvania:</strong> under the reciprocal agreement, Pennsylvania residents file Form NJ-165 with their employer and have Pennsylvania tax withheld instead.',
  ],
  content: `
<h2>How New Jersey withholding works</h2>
<p>New Jersey does not use a flat rate or the federal brackets. Employers follow the Division of Taxation’s withholding instructions (publication NJ-WT) and a set of five rate tables, labeled A to E. The steps are short:</p>
<ol>
<li>Start with wages for the pay period. Traditional 401(k) deferrals up to the federal limit come off first.</li>
<li>Subtract the value of your NJ-W4 allowances: $1,000 per allowance on a yearly basis, which is $38.40 per biweekly paycheck.</li>
<li>Apply the rate table. If you check Single or Married/Civil Union Couple Filing Separately on your NJ-W4, your employer uses table A. Married/Civil Union Couple Joint, Head of Household and Qualifying Widow(er) use table B, unless you choose a different letter on Line 3.</li>
</ol>
<div class="formula">NJ taxable wages = annual wages − 401(k) − $1,000 × NJ-W4 allowances
Withholding      = base amount + rate × (taxable wages − bracket start), from table A–E
Per paycheck     = annual withholding ÷ pay periods</div>
<p>The tables currently in force apply to wages paid on and after October 1, 2020; the Division’s September 2025 instructions still point to them. If New Jersey publishes new tables for 2027, we will update this page.</p>

<h2>Example: $60,000 salary in New Jersey</h2>
<p>A single employee earning $60,000, paid every two weeks, claiming one NJ-W4 allowance (table A):</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>New Jersey income tax</td><td class="num">−$75.15</td></tr>
<tr><td>UI/WF/SWF, TDI and FLI</td><td class="num">−$18.66</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,846.88</th></tr></tbody></table></div>
<p>The state tax works out like this: $60,000 − $1,000 = $59,000 of taxable wages. In table A that falls in the 6.1% bracket that starts at $40,000, so the yearly withholding is $795 + 6.1% × $19,000 = $1,954, or $75.15 per paycheck. The three state insurance deductions add $485.20 a year: $197.20 for unemployment and workforce funds, and $144 each for disability and family leave.</p>
<p>On the same salary the take-home figure in our <a href="/take-home-pay-by-state-2027">2027 take-home pay by state study</a> falls between Michigan and Alabama, and at $150,000 New Jersey drops to last place because its brackets climb to 7% above $75,000; <a href="/paycheck-calculator/pennsylvania">Pennsylvania take-home pay</a> before local tax is $21.34 higher per paycheck, which matters to the many people who commute across the Delaware River.</p>

<h2>Example: married couple, $100,000</h2>
<p>An employee filing jointly earns $100,000, is paid twice a month ($4,166.67 per paycheck) and claims three NJ-W4 allowances. Table B applies: $100,000 − $3,000 = $97,000, so New Jersey withholding is $1,830 + 6.1% × $17,000 = $2,867 a year, or <strong>$119.46 per paycheck</strong>. With federal tax of $312.67, Social Security of $258.33, Medicare of $60.42 and $28.22 of state insurance deductions, take-home pay is about <strong>$3,387.57</strong>.</p>

<h2>Example: hourly worker at the 2027 minimum wage</h2>
<p>New Jersey’s minimum wage for most employees rises to $16.48 an hour on January 1, 2027. Forty hours a week, paid weekly, is $659.20 gross. Federal income tax is $35.87, Social Security $40.87, Medicare $9.56, New Jersey income tax $10.88 and the state insurance deductions $5.97, leaving <strong>$556.05 a week</strong>. Choose “By the hour” above to enter your own rate, hours and overtime.</p>

<h2>Rate tables C, D and E and the NJ-W4 wage chart</h2>
<p>Tables A and B assume one earner. When both spouses work, withholding from table B on each salary can fall short of the tax actually owed. The NJ-W4 includes a wage chart for that case: you look up your wages against your spouse’s and write the letter it gives, C, D or E, on Line 3. Those tables withhold more in the middle brackets. Choose the letter in the calculator if you used the chart. The letter changes the result noticeably: on table C the $60,000 earner above would have $52.12 withheld per paycheck instead of $75.15, because $59,000 of taxable wages sits in table C’s 3.5% bracket rather than table A’s 6.1% bracket.</p>

<h2>UI, WF/SWF, TDI and FLI: the extra lines on your pay stub</h2>
<p>New Jersey is one of a handful of states where employees pay into state insurance programs. The Department of Labor and Workforce Development sets the 2027 worker rates:</p>
<div class="table-scroll"><table><thead><tr><th>Deduction</th><th class="num">2027 worker rate</th><th class="num">Wage base</th><th class="num">Yearly maximum</th></tr></thead><tbody>
<tr><td>Unemployment insurance (UI)</td><td class="num">0.3825%</td><td class="num">$46,400</td><td class="num">$177.48</td></tr>
<tr><td>Workforce Development / Supplemental Workforce Fund (WF/SWF)</td><td class="num">0.0425%</td><td class="num">$46,400</td><td class="num">$19.72</td></tr>
<tr><td>Temporary Disability Insurance (TDI)</td><td class="num">0.24%</td><td class="num">$177,100</td><td class="num">$425.04</td></tr>
<tr><td>Family Leave Insurance (FLI)</td><td class="num">0.24%</td><td class="num">$177,100</td><td class="num">$425.04</td></tr>
</tbody></table></div>
<p>Once your wages for the year pass $46,400, the UI and WF/SWF deductions stop, so a higher earner’s paychecks grow slightly later in the year; this calculator spreads them evenly instead. Some employers run approved private disability plans, in which case your TDI line may differ.</p>

<h2>Who pays New Jersey tax: commuters and Pennsylvania residents</h2>
<p>New Jersey residents have New Jersey tax withheld on their wages wherever their employer is based, unless the employer withholds another state’s tax at a rate at least as high. Under a reciprocal agreement, Pennsylvania residents who work in New Jersey file Form NJ-165 with their employer and pay Pennsylvania tax instead of New Jersey tax. New Jersey residents working in New York usually have New York tax withheld and claim a credit on their New Jersey return, a case this calculator does not model.</p>

<h2>Limitations</h2>
<ul>
<li>Bonuses paid separately are withheld without NJ-W4 allowances; this calculator treats all pay as regular wages.</li>
<li>Section 125 benefits are added back for New Jersey tax, following NJ-WT; a few cafeteria-plan designs are exempt, so check your pay stub.</li>
<li>Withholding is not your final tax bill. Your New Jersey return, credits and property tax relief programs settle the year.</li>
</ul>`,
  faqs: [
    { q: 'How much tax is taken out of a paycheck in New Jersey?', a: 'For a single $60,000 earner paid every two weeks, about $75.15 of New Jersey income tax and $18.66 of state insurance deductions per paycheck, on top of federal tax and FICA. Take-home pay is $1,846.88.' },
    { q: 'What are UI, TDI and FLI on a New Jersey pay stub?', a: 'Employee contributions to unemployment insurance (with the workforce funds, 0.425% up to $46,400 in 2027), temporary disability insurance (0.24%) and family leave insurance (0.24%), both on wages up to $177,100.' },
    { q: 'Which NJ withholding table should I use?', a: 'Table A for single or married filing separately, table B for married filing jointly or head of household. If both spouses work, the NJ-W4 wage chart may point you to table C, D or E.' },
    { q: 'Do 401(k) contributions lower New Jersey tax?', a: 'Yes. Traditional 401(k) deferrals up to the federal limit are excluded from New Jersey wages. Most section 125 cafeteria-plan deductions are not excluded for New Jersey tax.' },
  ],
  sources: [
    { name: 'NJ Division of Taxation: Tables for Percentage Method of Withholding (wages paid on and after October 1, 2020)', url: 'https://nj.gov/treasury/taxation/pdf/withholdingtables.pdf' },
    { name: 'NJ Division of Taxation: NJ-WT, New Jersey Income Tax Withholding Instructions', url: 'https://www.nj.gov/treasury/taxation/pdf/current/njwt.pdf' },
    { name: 'NJ Department of Labor and Workforce Development: Rate information, contributions and due dates (2027)', url: 'https://www.nj.gov/labor/ea/employer-services/rate-info/index.shtml' },
    { name: 'NJ Department of Labor: Minimum wage to increase to $16.48 on January 1, 2027', url: 'https://www.nj.gov/labor/lwdhome/press/2026/20260929_min_wage.shtml' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
