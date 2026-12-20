export default {
  slug: 'pto-calculator',
  name: 'PTO Calculator',
  category: 'payroll-calculators',
  primaryKeyword: 'pto calculator',
  secondaryKeywords: ['pto accrual calculator', 'paid time off calculator', 'pto payout calculator', 'vacation accrual calculator', 'pto per pay period calculator', 'how much pto do i have'],
  country: 'United States',
  reviewCycle: 'stable',
  published: '2026-12-20',
  updated: '2026-12-20',
  blurb: 'PTO accrued per pay period and per hour worked, your balance a year from now with an accrual cap, and what unused hours are worth.',
  title: 'PTO Calculator: Accrual per Pay Period and Payout Value',
  description: 'Free PTO calculator. Turn your yearly paid time off into hours per pay period and per hour worked, project your balance with a cap, and value a payout.',
  h1: 'PTO Calculator',
  lede: 'Work out how fast you earn paid time off and what it is worth. Enter your PTO policy the way your handbook states it, per year, per pay period or per hour worked, and the calculator converts it, projects your balance over the next year with any accrual cap, and puts a dollar value on unused hours.',
  script: '/assets/js/ui/pto.js',
  related: ['time-card-calculator', 'paycheck-calculator', 'no-tax-on-overtime-calculator'],
  calculator: `
<form class="panel" id="pt-form" novalidate aria-labelledby="pt-h">
  <h2 id="pt-h">Your PTO policy</h2>
  <div class="row2">
    <div class="field"><label for="pt-mode">Policy states PTO as</label><select id="pt-mode">
      <option value="year">Hours per year</option><option value="period">Hours per pay period</option><option value="hour">Hours per hour worked</option></select></div>
    <div class="field"><label for="pt-amt">PTO earned</label><input id="pt-amt" type="number" inputmode="decimal" min="0" step="0.0001" value="120"><span class="hint" id="pt-amt-hint">120 hours = 15 eight-hour days</span></div>
  </div>
  <div class="row2">
    <div class="field"><label for="pt-freq">Pay frequency</label><select id="pt-freq">
      <option value="26">Every two weeks (26)</option><option value="52">Weekly (52)</option><option value="24">Twice a month (24)</option><option value="12">Monthly (12)</option></select></div>
    <div class="field"><label for="pt-hrs">Hours worked per pay period</label><input id="pt-hrs" type="number" inputmode="decimal" min="0" step="0.25" value="80"></div>
  </div>
  <div class="row3">
    <div class="field"><label for="pt-bal">Current balance (hours)</label><input id="pt-bal" type="number" inputmode="decimal" min="0" step="0.25" value="40"></div>
    <div class="field"><label for="pt-use">Hours you plan to use in the next year</label><input id="pt-use" type="number" inputmode="decimal" min="0" step="1" value="40"></div>
    <div class="field"><label for="pt-cap">Accrual cap (hours)</label><input id="pt-cap" type="number" inputmode="decimal" min="0" step="1" value="160"><span class="hint">0 if your policy has none</span></div>
  </div>
  <div class="field"><label for="pt-rate">Hourly pay rate</label><div class="affix"><span class="pre">$</span><input id="pt-rate" type="number" inputmode="decimal" min="0" step="0.01" value="25"></div></div>
  <p class="error" id="pt-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="pt-res">
  <h2 id="pt-res">Result</h2>
  <p class="big-label">PTO earned per pay period</p>
  <p class="big" id="pt-out">—</p>
  <p class="muted small" id="pt-sub"></p>
  <dl class="kv" id="pt-kv"></dl>
</section>`,
  content: `
<h2>How PTO accrual works</h2>
<p>Most employers that offer paid time off let it build up gradually instead of handing over the whole year’s allowance on January 1. The policy is usually written in one of three ways, and they all describe the same thing at different scales:</p>
<div class="formula">Hours per pay period = hours per year ÷ pay periods per year
Hours per hour worked = hours per pay period ÷ hours worked per pay period
Hours per year      = hours per pay period × pay periods per year</div>
<p>Two weeks of vacation for a full-time employee is 80 hours a year. Three weeks is 120 hours, four weeks is 160. Paid every two weeks, 120 hours a year comes to 4.62 hours per paycheck. For someone working 80 hours per pay period, that is 0.0577 hours of PTO for every hour worked, the kind of figure that shows up in hourly-accrual policies (often rounded to something like 0.0577 or “1 hour for every 17.33 hours worked”).</p>

<h2>Example: three weeks a year, paid biweekly</h2>
<p>An employee earns 120 hours of PTO a year, is paid every two weeks, already has 40 hours banked, expects to take 40 hours over the next year, and the policy caps the balance at 160 hours. Pay is $25 an hour.</p>
<ul>
<li>Accrual: <strong>4.62 hours per paycheck</strong>, or 0.0577 hours per hour worked.</li>
<li>After a year of earning 120 hours and using 40, the balance grows from 40 to <strong>120 hours</strong>.</li>
<li>At that pace, net growth is about 3.08 hours per paycheck, so the 160-hour cap is reached after <strong>39 paychecks</strong>, roughly a year and a half. After that, nothing more accrues until some hours are used.</li>
<li>The current 40 hours are worth <strong>$1,000</strong> at $25 an hour; 120 hours would be worth $3,000.</li>
</ul>

<h2>Accrual caps and “use it or lose it”</h2>
<p>A <strong>cap</strong> stops new hours from being added once your balance reaches a ceiling. You keep what you already earned, but you stop earning more until you take time off. That is why the calculator never cuts a balance that is already above the cap; it only stops accrual. A <strong>use-it-or-lose-it</strong> rule is different: it erases unused hours at a deadline. Whether that is allowed depends on your state. California’s Labor Commissioner, for example, treats vacation as earned wages and does not allow forfeiture, while permitting a reasonable cap.</p>

<h2>Is unused PTO paid out when you leave?</h2>
<p>There is no federal rule. The Department of Labor says the Fair Labor Standards Act does not require payment for time not worked, such as vacations, sick leave or holidays; those benefits are a matter of agreement between employer and employee. Payout therefore depends on your state’s law and your employer’s written policy:</p>
<ul>
<li>In <strong>California</strong>, all earned and unused vacation must be paid at the final rate of pay when employment ends (Labor Code section 227.3), and PTO that combines vacation and sick time is treated as vacation.</li>
<li>In many other states, payout follows the employer’s written policy, so a handbook that says unused PTO is not paid out may be enforced.</li>
<li>Separate sick-leave banks often follow different rules from vacation.</li>
</ul>
<p>Use the payout figure as the value of your hours at your current rate, then check your handbook and your state labor department for whether, and when, it must be paid.</p>

<h2>Tips for tracking PTO</h2>
<ul>
<li>Check your pay stub: most payroll systems print the accrual for the period and the running balance.</li>
<li>Policies that accrue per hour worked usually exclude overtime hours or cap the hours that count; enter only the hours your policy counts.</li>
<li>Part-time employees on hourly accrual earn PTO in proportion to the hours they work, so a 20-hour week earns half as much as a 40-hour week.</li>
<li>If you are close to a cap, schedule time off before you reach it so you do not lose accrual.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>The calculator spreads planned time off evenly across the year; in practice balances dip after a vacation and recover afterwards.</li>
<li>Some policies increase accrual with years of service or have waiting periods before PTO can be used. Enter the rate that applies now.</li>
<li>Payout value is before tax; PTO paid out is taxed as wages.</li>
</ul>`,
  faqs: [
    { q: 'How do I calculate PTO per pay period?', a: 'Divide your yearly PTO hours by the number of pay periods. 120 hours a year paid every two weeks is 120 ÷ 26 = 4.62 hours per paycheck.' },
    { q: 'How do I calculate PTO per hour worked?', a: 'Divide PTO per pay period by the hours worked in that period. 4.62 hours over 80 hours worked is about 0.0577 hours of PTO per hour.' },
    { q: 'Does federal law require PTO payout when I quit?', a: 'No. The Department of Labor says the FLSA does not require payment for time not worked. Payout depends on state law and your employer’s policy; California, for example, requires earned vacation to be paid when employment ends.' },
    { q: 'What happens when I hit my PTO cap?', a: 'You stop earning more PTO until your balance drops below the cap. You keep the hours you already have.' },
  ],
  sources: [
    { name: 'U.S. Department of Labor: Vacation Leave', url: 'https://www.dol.gov/general/topic/workhours/vacation_leave' },
    { name: 'U.S. Department of Labor, FLSA Advisor: How are vacation pay, sick pay and holiday pay computed?', url: 'https://webapps.dol.gov/elaws/faq/esa/flsa/006.htm' },
    { name: 'California Labor Commissioner: Vacation FAQ', url: 'https://www.dir.ca.gov/dlse/faq_vacation.htm' },
  ],
};
