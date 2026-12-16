export default {
  slug: 'option-profit-calculator',
  name: 'Option Profit Calculator',
  category: 'investing-calculators',
  primaryKeyword: 'option profit calculator',
  secondaryKeywords: ['options profit calculator', 'call option calculator', 'put option calculator', 'options breakeven calculator', 'option payoff calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Profit or loss at expiration for buying or selling a call or put, with breakeven, maximum profit and loss, and a payoff table.',
  title: 'Option Profit Calculator: Calls and Puts at Expiration',
  description: 'Free option profit calculator. Profit or loss at expiration for long or short calls and puts, with breakeven, maximum profit and loss, and a payoff table.',
  h1: 'Option Profit Calculator',
  lede: 'Work out the profit or loss on a call or put option at expiration. Choose whether you bought or sold it, enter the strike, the premium and the number of contracts, then the stock price you expect at expiration.',
  script: '/assets/js/ui/option-profit.js',
  related: ['tax-equivalent-yield-calculator', 'silver-calculator', 'coast-fire-calculator'],
  calculator: `
<form class="panel" id="op-form" novalidate aria-labelledby="op-h">
  <h2 id="op-h">Your option</h2>
  <div class="row2">
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="legend">Type</legend>
      <div class="seg"><label><input type="radio" name="op-type" value="call" checked><span>Call</span></label><label><input type="radio" name="op-type" value="put"><span>Put</span></label></div></fieldset>
    <fieldset class="field" style="border:0;padding:0;margin:0"><legend class="legend">Position</legend>
      <div class="seg"><label><input type="radio" name="op-side" value="long" checked><span>Bought</span></label><label><input type="radio" name="op-side" value="short"><span>Sold</span></label></div></fieldset>
  </div>
  <div class="row3">
    <div class="field"><label for="op-strike">Strike price</label><div class="affix"><span class="pre">$</span><input id="op-strike" type="number" inputmode="decimal" min="0.01" step="0.5" value="100"></div></div>
    <div class="field"><label for="op-prem">Premium per share</label><div class="affix"><span class="pre">$</span><input id="op-prem" type="number" inputmode="decimal" min="0" step="0.05" value="3"></div></div>
    <div class="field"><label for="op-n">Contracts</label><input id="op-n" type="number" inputmode="numeric" min="1" step="1" value="1"><span class="hint">100 shares each</span></div>
  </div>
  <div class="field" style="max-width:280px"><label for="op-price">Stock price at expiration</label><div class="affix"><span class="pre">$</span><input id="op-price" type="number" inputmode="decimal" min="0" step="0.5" value="110"></div></div>
  <p class="error" id="op-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="op-res">
  <h2 id="op-res">Result at expiration</h2>
  <p class="big-label">Profit or loss</p>
  <p class="big" id="op-out">—</p>
  <dl class="kv" id="op-kv"></dl>
  <h3>Payoff across stock prices</h3>
  <div class="table-scroll" id="op-table"></div>
</section>`,
  content: `
<h2>How option profit is calculated</h2>
<p>At expiration an option is worth only its <strong>intrinsic value</strong>: how far it is in the money. A call is worth the stock price minus the strike, if that is positive; a put is worth the strike minus the stock price, if that is positive. Your profit is that value minus the premium you paid, times the number of shares. Standard US equity options cover 100 shares per contract.</p>
<div class="formula">Call value at expiration = max(0, stock price − strike)
Put value at expiration  = max(0, strike − stock price)
Long profit  = (value − premium) × 100 × contracts
Short profit = (premium − value) × 100 × contracts
Breakeven: call = strike + premium; put = strike − premium</div>

<h2>Worked examples</h2>
<ul>
<li><strong>Long call:</strong> you buy one $100 call for $3.00 ($300 total). At $110 at expiration the call is worth $10, so the profit is ($10 − $3) × 100 = <strong>$700</strong>. Breakeven is $103. Below $100 the call expires worthless and you lose the $300 premium.</li>
<li><strong>Long put:</strong> you buy one $100 put for $2.50. At $90 the put is worth $10, so the profit is ($10 − $2.50) × 100 = <strong>$750</strong>. Breakeven is $97.50.</li>
<li><strong>Short call:</strong> if you sell the $100 call for $3.00 instead, you keep the $300 if the stock ends at or below $100, but at $110 you lose $700, and the loss keeps growing as the stock rises.</li>
</ul>

<h2>Risk: buying vs selling options</h2>
<p>When you <strong>buy</strong> an option, the most you can lose is the premium. When you <strong>sell</strong> (write) an option, the most you can earn is the premium, and the potential loss can be large: unlimited for an uncovered short call, and up to the strike minus the premium for a short put. That is why brokers require approval and margin to sell options. The calculator shows maximum profit and maximum loss for the position you choose.</p>

<h2>What this calculator does not include</h2>
<p>This is a profit calculation <strong>at expiration</strong>. Before expiration an option also has time value, which depends on time remaining, volatility and interest rates, so its market price is usually higher than intrinsic value. Pricing an option before expiration needs a model such as Black-Scholes and an estimate of volatility. Commissions, contract fees, early assignment of American-style options, dividends and taxes are not included.</p>

<h2>Before you trade</h2>
<p>Options are complex and can lose money quickly. In the United States, brokers must give customers the Options Clearing Corporation's disclosure document, <em>Characteristics and Risks of Standardized Options</em>, before approving options trading. Read it, and consider paper trading before risking money. This calculator is educational and is not investment advice.</p>`,
  faqs: [
    { q: 'How do you calculate profit on a call option?', a: 'At expiration, subtract the strike from the stock price (or 0 if negative), subtract the premium, and multiply by 100 shares per contract. A $100 call bought for $3 is worth $700 profit with the stock at $110.' },
    { q: 'What is the breakeven on an option?', a: 'For a long call, strike plus premium. For a long put, strike minus premium.' },
    { q: 'How many shares are in an option contract?', a: 'Standard US equity options cover 100 shares per contract.' },
    { q: 'What is the maximum loss when buying an option?', a: 'The premium you paid. Selling options can lose much more: an uncovered short call has unlimited risk.' },
  ],
  sources: [
    { name: 'Options Clearing Corporation: Characteristics and Risks of Standardized Options', url: 'https://www.theocc.com/Company-Information/Documents-and-Archives/Options-Disclosure-Document' },
    { name: 'U.S. SEC Investor.gov: Investor Bulletin, An Introduction to Options', url: 'https://www.investor.gov/news-alerts/investor-bulletins/investor-bulletin-introduction-options' },
  ],
};
