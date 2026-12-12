const cur = '<span class="pre">$</span>';
export default {
  slug: 'annuity-calculator',
  name: 'Annuity Calculator',
  category: 'retirement-calculators',
  primaryKeyword: 'annuity calculator',
  secondaryKeywords: ['annuity payment calculator', 'annuity payout calculator', 'present value of annuity calculator', 'future value of annuity calculator', 'deferred annuity calculator'],
  country: 'US, UK, CA',
  blurb: 'Estimate the income a lump sum can pay, or how regular deposits grow, with immediate or deferred payouts.',
  reviewCycle: 'stable',
  published: '2026-12-12',
  updated: '2026-12-12',
  title: 'Annuity Calculator: Payout, Future Value and Present Value',
  description: 'Free annuity calculator: estimate annuity payouts or the future value of regular deposits. Immediate and deferred annuities, with chart and formulas.',
  h1: 'Annuity Calculator',
  lede: 'Estimate the regular income a lump sum can pay, with immediate or deferred payouts, or see how regular deposits grow. It uses standard time-value-of-money formulas, so the results are math estimates, not insurance quotes.',
  script: '/assets/js/ui/annuity.js',
  related: ['coast-fire-calculator', 'property-tax-calculator', 'time-card-calculator'],
  calculator: `
<form class="panel" id="an-form" novalidate aria-labelledby="an-in">
  <h2 id="an-in">Annuity details</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">What do you want to calculate?</legend>
    <div class="seg" role="radiogroup">
      <label><input type="radio" name="an-mode" value="pay" checked><span>Income (payout)</span></label>
      <label><input type="radio" name="an-mode" value="grow"><span>Growth (savings)</span></label>
    </div></fieldset>
  <div class="field"><label for="an-initial" id="an-initial-l">Starting balance or premium</label>
    <div class="affix">${cur}<input id="an-initial" type="number" inputmode="decimal" min="0" step="1000" value="300000"></div></div>
  <div class="field" data-show="grow" hidden><label for="an-pmt">Payment you add each period</label>
    <div class="affix">${cur}<input id="an-pmt" type="number" inputmode="decimal" min="0" step="50" value="500"></div></div>
  <div class="row2">
    <div class="field"><label for="an-rate">Annual interest rate</label>
      <div class="affix post"><input id="an-rate" type="number" inputmode="decimal" step="0.05" min="-5" max="25" value="4.5"><span class="suf">%</span></div></div>
    <div class="field"><label for="an-freq">Payment frequency</label>
      <select id="an-freq"><option value="12">Monthly</option><option value="4">Quarterly</option><option value="2">Semi-annual</option><option value="1">Annual</option></select></div>
  </div>
  <div class="row2">
    <div class="field"><label for="an-years" id="an-years-l">Payout length (years)</label><input id="an-years" type="number" inputmode="numeric" min="1" max="60" value="25"></div>
    <div class="field" data-show="pay"><label for="an-defer">Years before payouts start</label><input id="an-defer" type="number" inputmode="numeric" min="0" max="50" value="0">
      <span class="hint">0 = immediate annuity. More than 0 = deferred.</span></div>
  </div>
  <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="legend">Payment timing</legend>
    <div class="seg" role="radiogroup">
      <label><input type="radio" name="an-due" value="end" checked><span>End of period</span></label>
      <label><input type="radio" name="an-due" value="begin"><span>Start of period</span></label>
    </div><span class="hint">End = ordinary annuity. Start = annuity due.</span></fieldset>
  <p class="error" id="an-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="an-out">
  <h2 id="an-out">Estimate</h2>
  <p class="big-label" id="an-big-l">Payment per period</p>
  <p class="big" id="an-big">—</p>
  <div class="status warn" style="font-size:.88rem">This is a mathematical estimate. A real annuity quote from an insurer also reflects your age, life expectancy, fees, riders and the insurer’s pricing.</div>
  <dl class="kv" id="an-kv"></dl>
  <div class="chart-wrap" id="an-chart"></div>
  <details class="data-table"><summary>Show year-by-year balance</summary><div class="table-scroll" id="an-table"></div></details>
</section>`,
  content: `
<h2>What this annuity calculator does</h2>
<p>An annuity is a stream of equal payments made at regular intervals. The same math sits behind a pension payout, a structured settlement, a lottery annuity and an insurance company’s income annuity. This calculator has two modes:</p>
<ul>
<li><strong>Income (payout)</strong> answers “If I hand over this amount, how much could it pay me each month, and for how long?” You can start payments straight away (an <em>immediate annuity</em>) or after a waiting period (a <em>deferred annuity</em>). During the wait the balance keeps earning interest.</li>
<li><strong>Growth (savings)</strong> answers “If I invest a starting amount and add the same payment every period, what will it be worth?” This is the <em>future value of an annuity</em>. The calculator also shows the <em>present value</em>, what that whole series of deposits is worth in today’s money at the same rate.</li>
</ul>

<h2>How to use it</h2>
<ol>
<li>Choose <em>Income</em> or <em>Growth</em>.</li>
<li>Enter the starting balance (the premium or lump sum), and in Growth mode the amount you add each period.</li>
<li>Enter an annual interest rate. For a quote-like estimate, use the guaranteed rate an insurer is offering. For a savings plan, use a realistic long-run return after fees.</li>
<li>Pick the payment frequency and the number of years. In Income mode, add any years to wait before payouts begin.</li>
<li>Choose the timing. Most loans and income annuities pay at the end of each period. Rent and many savings plans pay at the start.</li>
</ol>

<h2>The formulas</h2>
<p>Let <code>i</code> be the rate per period (annual rate ÷ payments per year) and <code>n</code> the number of payments. The calculator assumes interest compounds at the same frequency as the payments.</p>
<div class="formula">Payment from a balance (ordinary):  PMT = PV × i ÷ [1 − (1 + i)^−n]
Future value of payments:          FV  = PMT × [(1 + i)^n − 1] ÷ i
Present value of payments:         PV  = PMT × [1 − (1 + i)^−n] ÷ i
Annuity due (payments at start):   FV_due = FV × (1 + i),  PMT_due = PMT ÷ (1 + i)
Deferred start after d periods:    balance at start = PV × (1 + i)^d</div>
<p>When the rate is 0%, the formulas reduce to simple division and multiplication. For example, the payment is the balance ÷ n.</p>

<h2>Worked examples</h2>
<h3>Immediate income annuity</h3>
<p>$300,000 paid out monthly over 25 years at 4.5% gives a payment of about <strong>$1,667.50 a month</strong>. Over 300 payments you receive about $500,249, so roughly $200,249 of the total is interest.</p>
<h3>Deferred annuity</h3>
<p>Put $200,000 in at 5% and wait 10 years before payments start. Compounding monthly, the balance grows to about $329,402. Paying that out monthly over 20 years gives about <strong>$2,173.91 a month</strong>, or about $521,738 in total.</p>
<h3>Growth of regular savings</h3>
<p>Start with $50,000 and add $500 a month for 20 years at 5%. The account grows to about <strong>$341,149</strong>. You contribute $170,000, so about $171,149 comes from interest.</p>

<h2>Reading your results</h2>
<p><strong>Payment per period</strong> is the level amount the balance can support until it reaches zero at the end of the term. <strong>Total payments</strong> is that payment multiplied by the number of payments. <strong>Interest earned</strong> is the difference between what goes in and what comes out. The chart shows the balance year by year. In payout mode it rises during any deferral period, then falls to zero.</p>

<h2>Calculator estimate vs. an insurance annuity quote</h2>
<p>This tool models a <em>period-certain</em> annuity: payments for a fixed number of years. Commercial annuities from insurers are often <em>life</em> annuities, which pay for as long as you live. Their pricing depends on mortality tables, your age and sometimes your health, the insurer’s costs and profit margin, and any riders such as inflation protection or a death benefit. The U.S. SEC notes that annuities can carry substantial surrender charges and tax penalties for early withdrawals. Use this calculator to understand the math and to sanity-check offers. Get written quotes from licensed providers before you buy, and read the contract.</p>

<h2>Assumptions and limitations</h2>
<ul>
<li>A constant interest rate for the whole term. Variable and indexed annuities do not work like this.</li>
<li>No fees, commissions, taxes or inflation adjustments.</li>
<li>Payments are level, with no cost-of-living increases.</li>
<li>Results are rounded for display. Small differences from other calculators usually come from compounding assumptions.</li>
</ul>
<p>This page is educational. It is not financial, tax or insurance advice.</p>`,
  faqs: [
    { q: 'How is an annuity payment calculated?', a: 'For payments at the end of each period, payment = balance × i ÷ (1 − (1 + i)^−n), where i is the rate per period and n is the number of payments. For example, $100,000 at 5% a year paid monthly for 20 years gives about $659.96 a month.' },
    { q: 'What is the difference between an immediate and a deferred annuity?', a: 'An immediate annuity starts paying within about one period of purchase. A deferred annuity accumulates for a set number of years first, so the balance, and therefore each payment, is larger when payouts begin.' },
    { q: 'What is an annuity due?', a: 'An annuity due makes each payment at the start of the period instead of the end. Because each payment has one extra period of interest, its future value is the ordinary value × (1 + i).' },
    { q: 'Will an insurance company pay what this calculator shows?', a: 'Not necessarily. Insurers price life annuities using mortality assumptions, costs and current interest rates. Use this as a benchmark, and compare it with written quotes.' },
    { q: 'Can I use this for a lottery annuity?', a: 'You can use payout mode to see the level payment a lump sum supports at a given rate. Real lottery annuities often increase each year and are taxed, so treat the result as a rough comparison only.' },
    { q: 'How do I find the present value of an annuity?', a: 'Choose Growth mode, enter 0 as the starting balance and your regular payment, and read the “present value of payments” line. It discounts every future payment back to today at your chosen rate.' },
  ],
  sources: [
    { name: 'U.S. SEC, Investor.gov: Annuities', url: 'https://www.investor.gov/introduction-investing/investing-basics/investment-products/annuities' },
    { name: 'U.S. SEC: Annuities (surrender charges and tax penalties)', url: 'https://www.sec.gov/answers/annuity.htm' },
  ],
};
