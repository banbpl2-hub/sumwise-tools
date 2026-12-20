export default {
  slug: 'texas-sales-tax-calculator',
  name: 'Texas Sales Tax Calculator',
  category: 'tax-calculators',
  primaryKeyword: 'texas sales tax calculator',
  secondaryKeywords: ['tx sales tax calculator', 'texas sales tax rate', 'sales tax calculator texas', 'texas sales tax 8.25 calculator', 'reverse sales tax calculator texas'],
  country: 'United States',
  reviewCycle: 'regulated',
  published: '2026-12-20',
  updated: '2026-12-20',
  blurb: 'Texas sales tax on any amount: the 6.25% state rate plus your local rate, capped at 8.25% in total, or the price before tax from a receipt total.',
  title: 'Texas Sales Tax Calculator: 6.25% State + Local Rate',
  description: 'Free Texas sales tax calculator. Add the 6.25% state rate and up to 2% local tax (8.25% maximum) to a price, or work back from a total to the pre-tax price.',
  h1: 'Texas Sales Tax Calculator',
  lede: 'Find the sales tax on a purchase in Texas, or work back from a receipt total to the price before tax. The state rate is 6.25 percent; cities, counties, transit authorities and special-purpose districts can add up to 2 percent more, for a combined maximum of 8.25 percent. Enter the local rate for the address where the sale takes place.',
  script: '/assets/js/ui/tx-sales-tax.js',
  related: ['paycheck-calculator/texas', 'property-tax-calculator', 'fba-calculator'],
  calculator: `
<form class="panel" id="tx-form" novalidate aria-labelledby="tx-h">
  <h2 id="tx-h">Amount and rate</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">I have</legend>
    <div class="seg"><label><input type="radio" name="tx-mode" value="add" checked><span>A price before tax</span></label><label><input type="radio" name="tx-mode" value="reverse"><span>A total including tax</span></label></div></fieldset>
  <div class="row2">
    <div class="field"><label for="tx-amt" id="tx-amt-l">Price before tax</label><div class="affix"><span class="pre">$</span><input id="tx-amt" type="number" inputmode="decimal" min="0" step="0.01" value="100"></div></div>
    <div class="field"><label for="tx-local">Local sales tax rate</label><div class="affix post"><input id="tx-local" type="number" inputmode="decimal" min="0" max="2" step="0.125" value="2"><span class="suf">%</span></div><span class="hint">0% to 2%: find yours with the Comptroller’s rate locator</span></div>
  </div>
  <p class="error" id="tx-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="tx-res">
  <h2 id="tx-res">Result</h2>
  <p class="big-label" id="tx-big-l">Sales tax</p>
  <p class="big" id="tx-out">—</p>
  <p class="muted small" id="tx-sub"></p>
  <dl class="kv" id="tx-kv"></dl>
</section>`,
  content: `
<h2>How Texas sales tax is calculated</h2>
<p>Texas charges a <strong>6.25% state sales and use tax</strong> on retail sales, leases and rentals of most goods and on taxable services. Local taxing jurisdictions, meaning cities, counties, special-purpose districts and transit authorities, can each add their own sales tax, but the Comptroller caps the local total at <strong>2%</strong>. That puts the highest possible combined rate anywhere in Texas at <strong>8.25%</strong>.</p>
<div class="formula">Combined rate = 6.25% + local rate (local rate no more than 2%)
Sales tax     = price × combined rate
Total         = price + sales tax
Price from a total = total ÷ (1 + combined rate)</div>

<h2>Examples</h2>
<ul>
<li><strong>$100 at 8.25%:</strong> $6.25 state tax plus $2.00 local tax is $8.25, for a total of <strong>$108.25</strong>.</li>
<li><strong>$250 at 7.75%</strong> (a 1.5% local rate): state tax $15.63, local tax $3.75, total tax $19.38, for <strong>$269.38</strong>.</li>
<li><strong>Working backwards:</strong> a receipt for $108.25 at 8.25% means a pre-tax price of $108.25 ÷ 1.0825 = <strong>$100.00</strong>.</li>
</ul>

<h2>Finding your local rate</h2>
<p>Because the local portion is made up of several overlapping jurisdictions, two addresses in the same city can have different combined rates. Many larger cities reach the 8.25% cap, but some areas, particularly outside city limits, charge less. Rather than rely on a city name, use the Comptroller’s Sales Tax Rate Locator, which looks up the rate for a street address, or its published rate tables. Enter only the local part (the combined rate minus 6.25%) in the calculator above.</p>
<p>For sellers, the rate depends on where the sale is sourced. Under the Comptroller’s guide for sellers, if you ship or deliver an item to a location with a higher local rate than the one where you are located, you may need to collect additional local use tax for the delivery location, up to the 2% local limit. Sellers file one Texas sales and use tax return that reports both the state and local amounts.</p>

<h2>What sellers should know</h2>
<ul>
<li>You must hold a Texas sales and use tax permit and collect both state and local tax on taxable sales.</li>
<li>Permitted sellers who report and pay on time can keep a <strong>0.5% timely filing discount</strong> on the tax reported, according to the Comptroller.</li>
<li>Late reports carry a $50 penalty, plus 5% of the tax if paid 1–30 days late or 10% if paid more than 30 days late.</li>
<li>Whether a specific item or service is taxable is a separate question; the Comptroller publishes guidance on exempt items such as most groceries and prescription medicine.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>The calculator assumes the whole amount is taxable at one combined rate. Mixed baskets with exempt items need the taxable part entered on its own.</li>
<li>It does not cover motor vehicle sales tax, hotel occupancy tax or mixed beverage taxes, which have their own rates.</li>
<li>Rates change when jurisdictions hold elections; check the Comptroller’s locator for the current rate.</li>
</ul>`,
  faqs: [
    { q: 'What is the sales tax rate in Texas?', a: 'The state rate is 6.25%. Local jurisdictions can add up to 2%, so the combined rate is between 6.25% and 8.25% depending on the address.' },
    { q: 'How do I calculate 8.25% sales tax?', a: 'Multiply the price by 0.0825. On $100 that is $8.25 of tax, for a total of $108.25.' },
    { q: 'How do I remove sales tax from a total in Texas?', a: 'Divide the total by 1 plus the combined rate. $108.25 ÷ 1.0825 = $100 before tax.' },
    { q: 'Can Texas sales tax be higher than 8.25%?', a: 'No. The Comptroller limits local sales and use tax to 2%, so 8.25% is the maximum combined rate.' },
  ],
  sources: [
    { name: 'Texas Comptroller: Sales and Use Tax', url: 'https://comptroller.texas.gov/taxes/sales/index.php' },
    { name: 'Texas Comptroller: Local Sales and Use Tax FAQs', url: 'https://comptroller.texas.gov/taxes/sales/faq/local.php' },
    { name: 'Texas Comptroller: Local Sales and Use Tax Collection – A Guide for Sellers (94-105)', url: 'https://comptroller.texas.gov/taxes/publications/94-105.php' },
  ],
};
