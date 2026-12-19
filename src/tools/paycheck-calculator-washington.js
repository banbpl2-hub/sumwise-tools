import { paycheckForm } from '../paycheck/form.js';

export default {
  slug: 'paycheck-calculator/washington',
  parent: 'paycheck-calculator',
  kind: 'state-page',
  name: 'Washington Paycheck Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'washington paycheck calculator',
  secondaryKeywords: ['paycheck calculator washington', 'wa paycheck calculator', 'washington state paycheck calculator', 'paycheck calculator wa', 'washington salary calculator', 'washington take home pay calculator', 'washington state salary calculator', 'wa salary calculator', 'seattle paycheck calculator', 'seattle salary calculator'],
  country: 'US',
  reviewCycle: 'regulated',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Washington take-home pay after federal tax, FICA and the two state deductions that remain: Paid Family and Medical Leave and WA Cares.',
  title: 'Washington Paycheck Calculator: WA Take-Home Pay 2027',
  description: 'Free Washington paycheck calculator for 2027. Take-home pay after federal tax, FICA, Paid Family and Medical Leave and WA Cares. No state income tax.',
  h1: 'Washington Paycheck Calculator',
  lede: 'Find your Washington take-home pay for 2027. Washington has no state income tax on wages, but two state programs still take a small slice of each paycheck: Paid Family and Medical Leave and the WA Cares Fund. The calculator applies both, together with federal withholding, Social Security and Medicare.',
  script: '/assets/js/ui/paycheck.js',
  related: ['paycheck-calculator', 'paycheck-calculator/texas', 'time-card-calculator'],
  calculator: paycheckForm('washington'),
  factsTitle: 'Washington payroll deductions at a glance',
  stateFacts: [
    '<strong>No income tax on wages:</strong> Washington does not tax salaries or hourly pay, at the state or city level.',
    '<strong>Paid Family and Medical Leave:</strong> the 2027 premium is 1.2% of gross wages; employees pay 70.7% of it (about 0.848% of pay), on wages up to the Social Security wage base of $192,300.',
    '<strong>WA Cares Fund:</strong> 0.58% of gross wages with no wage cap, for long-term care benefits. Some workers hold an approved exemption.',
    '<strong>Capital gains tax is separate:</strong> the state’s 7% capital gains excise tax (9.9% on the part above $1 million) applies to long-term investment gains above a yearly deduction, not to wages.',
    '<strong>2027 minimum wage:</strong> $17.73 an hour statewide; $22.14 within Seattle city limits.',
  ],
  content: `
<h2>What a Washington paycheck deducts</h2>
<p>People moving to Washington often expect a paycheck with nothing but federal lines on it, the way it looks in Texas or Florida. It is close, but not quite. Your pay stub will usually show five required deductions:</p>
<ul>
<li><strong>Federal income tax</strong>, from your Form W-4 and the IRS percentage method.</li>
<li><strong>Social Security</strong> at 6.2% and <strong>Medicare</strong> at 1.45% (plus 0.9% on wages over $200,000).</li>
<li><strong>Paid Family and Medical Leave (PFML)</strong>, the employee share of a 1.2% premium.</li>
<li><strong>WA Cares Fund</strong>, 0.58% of gross wages.</li>
</ul>
<p>Retirement contributions, health premiums and other benefits then come out on top of these, if you have them.</p>

<h2>Example: $60,000 salary in Washington</h2>
<p>A single employee earning $60,000, paid every two weeks, with a standard W-4 and no pre-tax benefits:</p>
<div class="table-scroll"><table><tbody>
<tr><td>Gross pay</td><td class="num">$2,307.69</td></tr>
<tr><td>Federal income tax</td><td class="num">−$190.46</td></tr>
<tr><td>Social Security</td><td class="num">−$143.08</td></tr>
<tr><td>Medicare</td><td class="num">−$33.46</td></tr>
<tr><td>Washington income tax</td><td class="num">None</td></tr>
<tr><td>Paid Family and Medical Leave</td><td class="num">−$19.58</td></tr>
<tr><td>WA Cares Fund</td><td class="num">−$13.38</td></tr>
<tr><th>Take-home pay</th><th class="num">$1,907.73</th></tr></tbody></table></div>
<p>Over a year that is about $49,601. The two state programs cost this worker $856.96 a year, or $32.96 a paycheck, which is the entire difference from the <a href="/paycheck-calculator/texas">Texas take-home pay</a> figure on the same salary. In our <a href="/take-home-pay-by-state-2027">take-home pay by state study</a>, Washington ranks third, right behind the two states with no wage deductions at all, and ahead of <a href="/paycheck-calculator/ohio">Ohio</a>, the cheapest state that does tax wages.</p>

<h2>How the PFML deduction is worked out</h2>
<p>Washington’s Employment Security Department sets one total premium for Paid Family and Medical Leave each year. For 2027 it is 1.2% of gross wages. Employers may withhold up to 70.7% of that from employees and must pay at least the remaining 29.3% themselves (employers with fewer than 50 employees in Washington are not required to pay the employer share, but their workers still pay theirs). Tips are not counted, and wages above the Social Security wage base, $192,300 for 2027, are not charged.</p>
<div class="formula">Employee PFML = gross wages × 1.2% × 70.7%   (wages capped at $192,300 a year)
WA Cares       = gross wages × 0.58%          (no cap)</div>
<p>Some employers choose to pay the whole premium for you. If your pay stub shows no PFML line, that is the likely reason; the calculator assumes the usual case where the employee share is withheld.</p>

<h2>WA Cares and exemptions</h2>
<p>WA Cares is Washington’s long-term care insurance program, paid for by a 0.58% premium on all wages. Unlike PFML it has no wage cap, so a $250,000 earner pays $1,450 a year. Certain groups can apply to the program for a permanent or conditional exemption; once approved, it is up to you to notify your employer, which then stops the deduction. Tick <em>I have an approved WA Cares exemption</em> in the calculator if that applies to you: on the $60,000 example, take-home pay rises to $1,921.11 per paycheck.</p>

<h2>Seattle paychecks</h2>
<p>Seattle does not have a city income tax, so a Seattle paycheck is calculated exactly like one in Spokane, Tacoma or Vancouver, and you do not need a separate Seattle paycheck calculator. What does differ is the minimum wage. From January 1, 2027, the Seattle Office of Labor Standards requires at least $22.14 an hour for employees working within city limits, regardless of employer size. A full-time worker at that rate, 40 hours a week and paid weekly, grosses $885.60 and takes home about <strong>$742.16</strong> after federal income tax ($63.04), Social Security ($54.91), Medicare ($12.84) and the two state programs ($12.65). Overtime is paid at 1.5 times, or $33.21 an hour at the Seattle minimum.</p>
<p>Outside Seattle, the statewide minimum wage set by the Department of Labor &amp; Industries is $17.73 an hour for 2027. Forty hours a week at that rate is $709.20 gross and about <strong>$602.95</strong> take-home.</p>

<h2>Higher earners: where the PFML cap kicks in</h2>
<p>On a $200,000 salary paid every two weeks ($7,692.31 per paycheck), federal income tax is $1,399.04, Social Security $458.56 and Medicare $111.54. PFML stops at the $192,300 wage base, so it costs $1,631.47 for the year, while WA Cares, with no cap, costs $1,160. Spread over the year, the two programs take $107.36 a paycheck, and take-home pay is about <strong>$5,615.81</strong>. Like Social Security, the PFML deduction actually stops late in the year once you cross the wage base; the calculator averages it across every paycheck.</p>

<h2>401(k) contributions in Washington</h2>
<p>Because there is no state income tax, a traditional 401(k) only lowers your federal tax. PFML and WA Cares are charged on gross wages, before the 401(k) comes out, so they do not change. A 6% contribution ($138.46 per paycheck) on the $60,000 example cuts federal tax from $190.46 to $173.85 and leaves take-home pay of $1,785.88.</p>

<h2>Is investment income taxed in Washington?</h2>
<p>Washington has a capital gains excise tax, but it does not touch your paycheck. According to the Department of Revenue, it applies to long-term gains from selling assets such as stocks and bonds, at 7% on taxable gains up to $1 million and 9.9% above that, and only after a standard deduction that is adjusted for inflation each year. Real estate and assets in retirement accounts are exempt. Wages, salaries and tips are not part of it.</p>`,
  faqs: [
    { q: 'Does Washington have a state income tax on wages?', a: 'No. Washington does not tax wages or salaries. Your paycheck still has two small state deductions: Paid Family and Medical Leave and the WA Cares Fund.' },
    { q: 'How much is taken out for Paid Family and Medical Leave in 2027?', a: 'The total premium is 1.2% of gross wages and employees usually pay 70.7% of it, about 0.848% of pay. On a $60,000 salary that is $509.04 a year, or $19.58 every two weeks.' },
    { q: 'What is the WA Cares deduction on my paycheck?', a: 'It is the 0.58% premium for Washington’s long-term care insurance program. It applies to all wages with no cap, unless you have an approved exemption.' },
    { q: 'Does Seattle have a city income tax?', a: 'No. A Seattle paycheck has the same deductions as anywhere else in Washington. Seattle’s minimum wage, $22.14 an hour in 2027, is higher than the state’s $17.73.' },
  ],
  sources: [
    { name: 'Washington Paid Leave: 2027 premium rate and updates', url: 'https://paidleave.wa.gov/updates/' },
    { name: 'WA Cares Fund: information for employers', url: 'https://wacaresfund.wa.gov/employers/' },
    { name: 'Washington Employment Security Department', url: 'https://esd.wa.gov/node/3525' },
    { name: 'Washington Department of Revenue: New tiered rates for capital gains tax', url: 'https://dor.wa.gov/forms-publications/publications-subject/special-notices/new-tiered-rates-washingtons-capital-gains-tax' },
    { name: 'Washington L&I: minimum wage rises to $17.73 an hour in 2027', url: 'https://www.lni.wa.gov/news-events/article/26-17' },
    { name: 'Seattle Office of Labor Standards: 2027 minimum wage announcement', url: 'https://content.govdelivery.com/accounts/WASEATTLE/bulletins/42cdd03' },
    { name: 'IRS Publication 15-T (2027)', url: 'https://www.irs.gov/pub/irs-prior/p15t--2027.pdf' },
  ],
};
