export default {
  slug: 'mortgage-recast-calculator',
  name: 'Mortgage Recast Calculator',
  category: 'mortgage-calculators',
  primaryKeyword: 'mortgage recast calculator',
  secondaryKeywords: ['recast mortgage calculator', 'loan recast calculator', 'mortgage recasting', 'recast vs refinance', 'what is a mortgage recast'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'New monthly payment after a lump-sum recast, the interest you save, and how it compares with prepaying without a recast.',
  title: 'Mortgage Recast Calculator: New Payment After a Lump Sum',
  description: 'Free mortgage recast calculator. See your new monthly payment after a lump-sum recast, the interest saved, and how it compares with prepaying.',
  h1: 'Mortgage Recast Calculator',
  lede: 'A recast lowers your monthly mortgage payment after you pay down a lump sum: your rate and payoff date stay the same, but the payment is recalculated on the smaller balance. See the new payment, the interest saved, and how it compares with prepaying the same amount without recasting.',
  script: '/assets/js/ui/recast.js',
  related: ['blended-rate-calculator', 'property-tax-calculator', 'annuity-calculator'],
  calculator: `
<form class="panel" id="rc-form" novalidate aria-labelledby="rc-h">
  <h2 id="rc-h">Your mortgage</h2>
  <div class="row2">
    <div class="field"><label for="rc-bal">Current balance</label><div class="affix"><span class="pre">$</span><input id="rc-bal" type="number" inputmode="decimal" min="1" step="1000" value="300000"></div></div>
    <div class="field"><label for="rc-rate">Interest rate</label><div class="affix post"><input id="rc-rate" type="number" inputmode="decimal" min="0" max="30" step="0.01" value="6.5"><span class="suf">%</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="rc-yrs">Time left on the loan</label><div class="affix post"><input id="rc-yrs" type="number" inputmode="numeric" min="0" max="40" step="1" value="25"><span class="suf">years</span></div></div>
    <div class="field"><label for="rc-mo"><span class="sr">Time left, </span>plus months</label><div class="affix post"><input id="rc-mo" type="number" inputmode="numeric" min="0" max="11" step="1" value="0"><span class="suf">months</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="rc-lump">Lump sum you will pay</label><div class="affix"><span class="pre">$</span><input id="rc-lump" type="number" inputmode="decimal" min="0" step="1000" value="50000"></div></div>
    <div class="field"><label for="rc-fee">Recast fee <span class="muted">(from your servicer)</span></label><div class="affix"><span class="pre">$</span><input id="rc-fee" type="number" inputmode="decimal" min="0" step="1" placeholder="e.g. 250"></div></div>
  </div>
  <p class="error" id="rc-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="rc-res">
  <h2 id="rc-res">Result</h2>
  <p class="big-label">New monthly payment (principal and interest)</p>
  <p class="big" id="rc-out">—</p>
  <p class="muted small" id="rc-sub"></p>
  <dl class="kv" id="rc-kv"></dl>
</section>`,
  content: `
<h2>What a mortgage recast is</h2>
<p>A mortgage recast, also called re-amortization, happens when you pay a large lump sum toward your principal and your lender recalculates the monthly payment so the smaller balance is paid off over the <strong>same remaining term at the same interest rate</strong>. Your payment goes down; your payoff date does not change. Unlike a refinance, there is no new loan, no credit check and no closing costs, usually just a modest servicing fee. Not all loans allow it, and many lenders set a minimum lump sum. FHA, VA and USDA loans generally cannot be recast.</p>

<h2>The recast formula</h2>
<div class="formula">Payment = B × r ÷ (1 − (1 + r)^−n)
B = balance after the lump sum, r = annual rate ÷ 12, n = months remaining</div>
<p>The calculator works out the payment before and after the lump sum with the same rate and months, and adds up the interest each way.</p>

<h2>Example</h2>
<p>A $300,000 balance at 6.5% with 25 years left has a principal and interest payment of $2,025.62. After a $50,000 lump sum and a recast, the payment on $250,000 over the same 25 years falls to <strong>$1,688.02</strong>, which is $337.60 a month less. Total interest over the rest of the loan drops by about $51,281.</p>

<h2>Recast or just prepay?</h2>
<p>You could pay the same $50,000 toward principal <em>without</em> recasting. Your payment would stay at $2,025.62, so the extra money goes to principal every month, and the loan would be paid off about <strong>95 months (nearly 8 years) sooner</strong>, saving roughly $143,646 in interest. That is far more interest saved than the recast, because you keep paying at the higher rate of principal reduction. The trade-off is cash flow: the recast frees up $337.60 a month that you can save, invest or use, while prepaying ties it up in the house until the loan is paid off.</p>
<p>A sensible way to choose: if lower monthly costs matter most, recast; if paying the house off sooner and minimizing interest matter most, prepay without recasting. Either way, your interest rate does not change. If rates have fallen well below your loan rate, compare with a refinance too, using your total closing costs.</p>

<h2>Checking the fee</h2>
<p>Enter your servicer's recast fee to see how many months of lower payments it takes to recover it. Recast fees are usually small next to refinance closing costs, but ask your servicer for the exact fee, the minimum lump sum, and how long processing takes.</p>

<h2>Limitations</h2>
<ul>
<li>Payments shown are principal and interest only. Taxes and insurance in an escrow account are not affected by a recast.</li>
<li>Your lender's figures may differ by a few cents because of rounding and payment dates.</li>
<li>This is an educational estimate, not financial advice.</li>
</ul>`,
  faqs: [
    { q: 'What is a mortgage recast?', a: 'After you pay a lump sum toward principal, the lender recalculates your monthly payment over the same remaining term and at the same rate, so the payment goes down. There is no new loan.' },
    { q: 'Is recasting better than refinancing?', a: 'A recast is cheaper and simpler but does not change your rate. A refinance can lower the rate but has closing costs. If market rates are well below yours, compare both.' },
    { q: 'Does a recast save interest?', a: 'Yes, because the balance is lower. But prepaying the same amount without recasting saves more interest, because your payment stays higher and the loan ends sooner.' },
    { q: 'Can FHA or VA loans be recast?', a: 'Generally no. Recasting is mainly available on conventional loans, and lenders set their own minimum lump sums and fees.' },
  ],
  sources: [
    { name: 'Consumer Financial Protection Bureau: Ask CFPB (mortgage questions)', url: 'https://www.consumerfinance.gov/ask-cfpb/' },
    { name: 'Consumer Financial Protection Bureau: Owning a home', url: 'https://www.consumerfinance.gov/owning-a-home/' },
  ],
};
