const cur = '<span class="pre cur">$</span>';
export default {
  slug: 'coast-fire-calculator',
  name: 'Coast FIRE Calculator',
  category: 'retirement-calculators',
  primaryKeyword: 'coast fire calculator',
  secondaryKeywords: ['coast fi calculator', 'coast fire calc', 'coast fire retirement calculator', 'coast fire calculator for couples', 'coast fire number'],
  country: 'US, UK, CA, AU',
  blurb: 'See how much you need invested today to coast to retirement, and the age you can stop saving.',
  reviewCycle: 'stable',
  published: '2026-12-12',
  updated: '2026-12-19',
  title: 'Coast FIRE Calculator: Find Your Coast FIRE Number',
  description: 'Free Coast FIRE calculator. See the amount you need invested today to coast to retirement, the age you can stop saving, and a year-by-year projection chart.',
  h1: 'Coast FIRE Calculator',
  lede: 'Find out how much you need invested today so that growth alone carries you to a full retirement fund, with no more contributions. Every figure is in today’s money.',
  script: '/assets/js/ui/coast-fire.js',
  related: ['annuity-calculator', 'property-tax-calculator', 'time-card-calculator'],
  calculator: `
<form class="panel" id="cf-form" novalidate aria-labelledby="cf-in">
  <h2 id="cf-in">Your numbers</h2>
  <div class="row2">
    <div class="field"><label for="cf-cur">Currency</label>
      <select id="cf-cur"><option value="USD">US dollar ($)</option><option value="GBP">British pound (£)</option><option value="CAD">Canadian dollar ($)</option><option value="AUD">Australian dollar ($)</option><option value="EUR">Euro (€)</option></select></div>
    <div class="field"><label for="cf-swr">Withdrawal rate</label>
      <div class="affix post"><input id="cf-swr" type="number" inputmode="decimal" step="0.1" min="1" max="10" value="4"><span class="suf">%</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="cf-age">Current age</label><input id="cf-age" type="number" inputmode="numeric" min="16" max="90" value="30"></div>
    <div class="field"><label for="cf-ret">Retirement age</label><input id="cf-ret" type="number" inputmode="numeric" min="17" max="100" value="65"></div>
  </div>
  <div class="field"><label for="cf-port">Current invested portfolio</label>
    <div class="affix">${cur}<input id="cf-port" type="number" inputmode="decimal" min="0" step="1000" value="100000"></div>
    <span class="hint">Retirement accounts and taxable investments. Leave out home equity and emergency cash.</span></div>
  <div class="field"><label for="cf-contrib">Annual contribution</label>
    <div class="affix">${cur}<input id="cf-contrib" type="number" inputmode="decimal" min="0" step="500" value="12000"></div>
    <span class="hint">What you add each year until you choose to coast.</span></div>
  <div class="row2">
    <div class="field"><label for="cf-ret-rate">Expected annual return</label>
      <div class="affix post"><input id="cf-ret-rate" type="number" inputmode="decimal" step="0.1" min="-5" max="20" value="7"><span class="suf">%</span></div></div>
    <div class="field"><label for="cf-inf">Inflation rate</label>
      <div class="affix post"><input id="cf-inf" type="number" inputmode="decimal" step="0.1" min="0" max="15" value="3"><span class="suf">%</span></div></div>
  </div>
  <div class="field"><label for="cf-exp">Annual spending in retirement (today’s money)</label>
    <div class="affix">${cur}<input id="cf-exp" type="number" inputmode="decimal" min="0" step="1000" value="40000"></div></div>
  <div class="field"><label for="cf-target">Desired retirement nest egg <span class="muted">(optional)</span></label>
    <div class="affix">${cur}<input id="cf-target" type="number" inputmode="decimal" min="0" step="10000" placeholder="Auto: spending ÷ withdrawal rate"></div>
    <span class="hint">Fill this in only to override the automatic FIRE number.</span></div>
  <p class="error" id="cf-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="cf-out">
  <h2 id="cf-out">Your Coast FIRE result</h2>
  <p class="big-label">Coast FIRE number today</p>
  <p class="big" id="cf-coast">—</p>
  <div class="status" id="cf-status"></div>
  <dl class="kv">
    <dt>FIRE number (full retirement fund)</dt><dd id="cf-fire">—</dd>
    <dt>Years until retirement</dt><dd id="cf-years">—</dd>
    <dt>Projected portfolio at retirement, if you keep contributing</dt><dd id="cf-proj">—</dd>
    <dt>Projected portfolio if you stop contributing today</dt><dd id="cf-proj0">—</dd>
    <dt>Extra lump sum needed today to coast</dt><dd id="cf-gap">—</dd>
    <dt>Annual saving needed to reach FIRE on time</dt><dd id="cf-need">—</dd>
    <dt>Age you could stop contributing</dt><dd id="cf-coastage">—</dd>
    <dt>Real (after-inflation) return used</dt><dd id="cf-real">—</dd>
  </dl>
  <div class="chart-wrap" id="cf-chart"></div>
  <details class="data-table"><summary>Show year-by-year table</summary><div class="table-scroll" id="cf-table"></div></details>
  <div class="btn-row no-print"><button class="btn ghost small" type="button" id="cf-share">Copy link to these numbers</button></div>
</section>`,
  content: `
<h2>How to use this Coast FIRE calculator</h2>
<p>Enter your age, the age you want to retire, what you have invested now and what you spend in a year. The calculator turns those numbers into two targets. The first is your <strong>FIRE number</strong>, the portfolio that could fund your spending for good. The second is your <strong>Coast FIRE number</strong>, the smaller amount that would grow into the FIRE number by your retirement age with no further contributions. If your portfolio is already above the Coast FIRE number, you have reached Coast FIRE. From there your paycheck only needs to cover today’s bills, and you can save more if you want to.</p>
<p>Results update as you type. The chart compares three lines: the Coast FIRE number at each age, your portfolio if you keep contributing, and your portfolio if you stop today. The point where your contribution line crosses the Coast FIRE line is the earliest age you could stop saving for retirement.</p>

<h2>What each input means</h2>
<ul>
<li><strong>Current invested portfolio.</strong> Money that is invested for the long run: a 401(k), IRA, ISA, RRSP, TFSA, super or brokerage account. Cash you need for emergencies does not belong here.</li>
<li><strong>Annual contribution.</strong> What you plan to add each year until you choose to coast. The calculator adds it at the end of each year.</li>
<li><strong>Expected annual return.</strong> Your long-run average return before inflation, after fund fees. Many planners test a range, for example 5% to 8% for a stock-heavy portfolio, instead of trusting a single number.</li>
<li><strong>Inflation rate.</strong> Used to convert everything into today’s money, so the results stay comparable with what you spend now.</li>
<li><strong>Annual spending in retirement.</strong> What you expect to spend each year once you retire, in today’s prices.</li>
<li><strong>Withdrawal rate.</strong> The share of the portfolio you plan to withdraw in your first year of retirement. A 4% rate means a FIRE number of 25 times spending. A 3.5% rate means about 28.6 times.</li>
<li><strong>Desired nest egg.</strong> An optional override if you already have a target in mind, for example from a financial planner.</li>
</ul>

<h2>The Coast FIRE formula</h2>
<p>The calculator works in real terms, which means returns after inflation. That keeps every amount in today’s money.</p>
<div class="formula">Real return     r = (1 + nominal return) ÷ (1 + inflation) − 1
FIRE number     F = annual spending ÷ withdrawal rate
Coast number    C = F ÷ (1 + r)^n        where n = retirement age − current age
Projection      P(t) = portfolio × (1 + r)^t + contribution × [(1 + r)^t − 1] ÷ r</div>
<p>Dividing by <code>(1 + r)^n</code> discounts the FIRE number back to today. If your portfolio is at least C now, compound growth alone is expected to reach F by retirement. The “age you could stop contributing” is the first year in which P(t) reaches the Coast number for that age, <code>F ÷ (1 + r)^(n − t)</code>.</p>

<h2>Worked example</h2>
<p>A 30-year-old plans to retire at 65 and spend $40,000 a year. At a 4% withdrawal rate the FIRE number is $40,000 ÷ 0.04 = <strong>$1,000,000</strong>. With a 7% return and 3% inflation, the real return is 1.07 ÷ 1.03 − 1 ≈ <strong>3.88%</strong>. Over 35 years that compounds to about 3.79×, so the Coast FIRE number today is about <strong>$263,555</strong>.</p>
<p>With $100,000 invested, this person is about $163,555 short of coasting today. If they stopped saving now, the $100,000 would grow to about $379,428 in today’s money by 65. If they keep adding $12,000 a year, they cross the Coast FIRE line at <strong>age 50</strong>, when the target has risen to about $564,679. From then on they could stop retirement contributions and still be on track. The table below shows how the Coast FIRE number rises with age for the same $1,000,000 target.</p>
<div class="table-scroll"><table><thead><tr><th>Current age</th><th class="num">Coast FIRE number (retire at 65)</th></tr></thead><tbody>
<tr><td>25</td><td class="num">$217,840</td></tr><tr><td>30</td><td class="num">$263,555</td></tr><tr><td>35</td><td class="num">$318,862</td></tr>
<tr><td>40</td><td class="num">$385,777</td></tr><tr><td>45</td><td class="num">$466,733</td></tr><tr><td>50</td><td class="num">$564,679</td></tr></tbody></table></div>
<p class="small muted">Assumes $40,000 annual spending, a 4% withdrawal rate, a 7% return and 3% inflation.</p>

<h2>How to read your result</h2>
<p>A <strong>green</strong> result means your current investments already meet the Coast FIRE number. You could, on these assumptions, stop retirement saving and let time do the rest. Many people at this stage move to lower-stress work, go part-time or put more money toward shorter-term goals. An <strong>amber</strong> result shows the gap two ways: a one-off lump sum that would close it today, and the yearly saving that would still get you to the full FIRE number on schedule.</p>
<p>Treat the result as a direction, not a guarantee. Coast FIRE depends heavily on the return you assume. A one-point drop in real return over 30 years can raise your Coast FIRE number by roughly a third. Run the calculator at a cautious and an optimistic return to see your range.</p>

<p>The calculator treats your savings as one portfolio growing at a single rate. If part of it is physical silver, value that part with the <a href="/silver-calculator">silver melt value calculator</a> from its weight, purity and the current spot price.</p>

<h2>Assumptions and limitations</h2>
<ul>
<li>Returns are a constant average. Real markets vary from year to year, and a weak decade just before retirement (sequence-of-returns risk) can matter a great deal.</li>
<li>Taxes are not modelled. Withdrawals from tax-deferred accounts such as a traditional 401(k) or RRSP are usually taxable, so your spending figure may need to include tax.</li>
<li>Government pensions such as Social Security, the UK State Pension, CPP/OAS or the Age Pension are not included. They reduce the portfolio you need. Lower your spending input by the amount you expect to receive.</li>
<li>Until you coast, your job still has to pay all of your living costs.</li>
<li>The withdrawal rate comes from historical research. William Bengen’s 1994 study tested 30-year retirements. Longer early retirements are often planned at 3%–3.5%.</li>
</ul>
<p>This calculator is for education and planning. It is not personal financial advice. For decisions about your own retirement, think about speaking with a qualified, fee-only financial planner.</p>`,
  faqs: [
    { q: 'What is Coast FIRE?', a: 'Coast FIRE is the point where your existing investments, left to grow with no further contributions, are expected to reach your full retirement target by a chosen age. You still work to pay current expenses, but you no longer need to save for retirement.' },
    { q: 'How do I calculate my Coast FIRE number?', a: 'Divide your yearly retirement spending by your withdrawal rate to get your FIRE number. Then divide the FIRE number by (1 + real return) raised to the number of years until retirement. Example: $1,000,000 ÷ 1.0388^35 ≈ $263,555.' },
    { q: 'What return should I use?', a: 'Use a long-run average after fees, and test more than one. Because this calculator converts everything to today’s money, entering 7% return and 3% inflation is the same as assuming about a 3.9% real return.' },
    { q: 'Is Coast FIRE the same as Barista FIRE?', a: 'No. Coast FIRE means your portfolio will grow into a full retirement fund without new savings, while work covers today’s costs. Barista FIRE means you have stopped full-time work and are drawing on investments, with part-time income covering part of your spending.' },
    { q: 'Does this work for couples?', a: 'Yes. Combine both partners’ invested assets, contributions and joint retirement spending, and use the age of the partner who will retire first. If your retirement dates are far apart, run the calculator separately for each scenario.' },
    { q: 'Does it work outside the US?', a: 'Yes. The math is the same in any currency. Choose GBP, CAD, AUD or EUR and enter your own return and inflation assumptions. Remember that pension access ages differ: UK private pensions, Canadian RRSPs and Australian super all have their own rules.' },
  ],
  sources: [
    { name: 'Bengen, W. P. (1994), “Determining Withdrawal Rates Using Historical Data”, Journal of Financial Planning (FPA reprint)', url: 'https://www.financialplanningassociation.org/sites/default/files/2021-04/MAR04%20Determining%20Withdrawal%20Rates%20Using%20Historical%20Data.pdf' },
    { name: 'U.S. SEC, Investor.gov: Compound interest calculator', url: 'https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator' },
  ],
};
