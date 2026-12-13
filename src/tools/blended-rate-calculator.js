export default {
  slug: 'blended-rate-calculator',
  name: 'Blended Rate Calculator',
  category: 'mortgage-calculators',
  primaryKeyword: 'blended rate calculator',
  secondaryKeywords: ['blended interest rate calculator', 'blended mortgage rate calculator', 'blended rate mortgage calculator', 'weighted average interest rate calculator'],
  country: 'US, UK, CA, AU',
  reviewCycle: 'stable',
  published: '2026-12-12',
  updated: '2026-12-12',
  blurb: 'Combine several loans into one weighted interest rate, and test whether a single refinance would cost less.',
  title: 'Blended Rate Calculator: Weighted Average Interest Rate',
  description: 'Free blended rate calculator. Combine a mortgage, HELOC or other loans into one weighted average interest rate and see if a cash-out refinance would really cost less.',
  h1: 'Blended Rate Calculator',
  lede: 'Combine up to eight loans into one blended interest rate. It is the quickest way to see whether keeping a low-rate first mortgage plus a second loan beats a single cash-out refinance.',
  script: '/assets/js/ui/blended-rate.js',
  related: ['tax-equivalent-yield-calculator', 'annuity-calculator', 'property-tax-calculator'],
  layout: 'wide',
  calculator: `
<form class="panel" id="br-form" novalidate aria-labelledby="br-in">
  <h2 id="br-in">Your loans</h2>
  <div class="table-scroll"><table class="tc-table br-table">
    <thead><tr><th>Loan</th><th>Balance</th><th>Interest rate</th><th><span class="sr">Remove</span></th></tr></thead>
    <tbody id="br-rows"></tbody></table></div>
  <div class="btn-row"><button type="button" class="btn ghost small" id="br-add">+ Add a loan</button></div>
  <div class="field" style="max-width:320px;margin-top:14px"><label for="br-new">Compare with one new loan at <span class="muted">(optional)</span></label>
    <div class="affix post"><input id="br-new" type="number" inputmode="decimal" min="0" max="40" step="0.01" placeholder="e.g. 6.5"><span class="suf">%</span></div>
    <span class="hint">e.g. a cash-out refinance rate</span></div>
  <p class="error" id="br-err" role="alert"></p>
</form>
<section class="panel" aria-live="polite" aria-labelledby="br-res" style="margin-top:18px">
  <h2 id="br-res">Your blended rate</h2>
  <p class="big" id="br-out">—</p>
  <div class="status" id="br-verdict" hidden></div>
  <dl class="kv" id="br-kv"></dl>
</section>`,
  content: `
<h2>What is a blended interest rate?</h2>
<p>A blended rate is the <strong>weighted average interest rate</strong> across several debts, with each loan's rate weighted by its balance. A big loan at a low rate pulls the average down much more than a small loan at a high rate pushes it up. Borrowers and lenders use it to compare a <em>combination</em> of loans with a single loan, most often a low-rate first mortgage plus a home equity loan or HELOC, versus a cash-out refinance at today's rate.</p>

<h2>How to use the calculator</h2>
<ol>
<li>Enter each loan's current balance and interest rate. Start with your first mortgage, then add any second mortgage, HELOC, car loan or student loan you want to include.</li>
<li>Use <strong>+ Add a loan</strong> for more rows, up to eight.</li>
<li>Optionally enter the rate of a single new loan you are considering, such as a cash-out refinance. The calculator shows how much more or less interest you would pay in the first year.</li>
</ol>

<h2>The formula</h2>
<div class="formula">Blended rate = (balance₁ × rate₁ + balance₂ × rate₂ + … ) ÷ (balance₁ + balance₂ + … )</div>
<p>The top of the fraction is the interest your loans would charge over the next year at their current balances. The bottom is the total you owe. Dividing one by the other gives the single rate that would charge the same amount of interest on the whole balance.</p>

<h2>Example: keep the mortgage, or refinance?</h2>
<p>You owe $300,000 on a mortgage at 3% and need $50,000 for a renovation. A HELOC offers 8.5%. A cash-out refinance of the whole $350,000 is offered at 6.5%.</p>
<div class="table-scroll"><table><thead><tr><th>Option</th><th class="num">Rate</th><th class="num">First-year interest</th></tr></thead><tbody>
<tr><td>Keep the 3% mortgage + 8.5% HELOC</td><td class="num">3.786% blended</td><td class="num">$13,250</td></tr>
<tr><td>Cash-out refinance at 6.5%</td><td class="num">6.500%</td><td class="num">$22,750</td></tr></tbody></table></div>
<p>The HELOC route costs about $9,500 less interest in the first year, even though its own rate is higher, because it keeps $300,000 at 3%. A cash-out refinance only wins if its rate is below the blended rate of 3.786%.</p>
<p>A second example: a $280,000 mortgage at 3.25%, a $60,000 HELOC at 8.99% and a $15,000 car loan at 7.2% blend to <strong>4.387%</strong> on $355,000, about $15,574 of interest in the first year.</p>

<h2>What the blended rate doesn't tell you</h2>
<ul>
<li><strong>Different terms.</strong> Loans paid off over different periods amortise differently. A 30-year refinance can have a lower monthly payment and still cost far more interest overall. In the example, keeping a 25-year mortgage and a 20-year HELOC costs about $1,857 a month, against $2,212 for a 30-year refinance at 6.5%.</li>
<li><strong>Variable rates.</strong> HELOCs usually have variable rates, so the blend changes when rates move.</li>
<li><strong>Fees.</strong> Closing costs on a refinance or a home equity loan are not included. Add them to your comparison.</li>
<li><strong>Tax effects.</strong> Mortgage interest may be deductible in some cases, but this calculator compares interest costs before tax.</li>
</ul>
<p>Use the blended rate as a quick first test, then compare full amortisation schedules and closing costs before you decide.</p>`,
  faqs: [
    { q: 'How do you calculate a blended interest rate?', a: 'Multiply each loan’s balance by its rate, add the results, and divide by the total balance. For $300,000 at 3% and $50,000 at 8.5%: (9,000 + 4,250) ÷ 350,000 = 3.786%.' },
    { q: 'Is a HELOC better than a cash-out refinance?', a: 'If your existing mortgage rate is low, often yes: a cash-out refinance re-prices the whole balance at today’s rate. Compare the refinance rate with your blended rate, then account for fees and loan terms.' },
    { q: 'What is the difference between a blended rate and an average rate?', a: 'A simple average treats every loan equally. A blended rate weights each loan by its balance, which reflects the interest you actually pay.' },
    { q: 'Can I use this for student loans or debt consolidation?', a: 'Yes. Enter each balance and rate to find your weighted average, then compare it with a consolidation loan’s rate.' },
  ],
  sources: [
    { name: 'Consumer Financial Protection Bureau: Home Equity Lines of Credit (booklet)', url: 'https://files.consumerfinance.gov/f/documents/cfpb_heloc-booklet-web.pdf_202610.pdf' },
    { name: 'Consumer Financial Protection Bureau: Home equity loan vs. HELOC', url: 'https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-en-247/' },
  ],
};
