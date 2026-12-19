export default {
  slug: 'fba-calculator',
  name: 'Amazon FBA Calculator',
  category: 'marketing-calculators',
  primaryKeyword: 'fba calculator',
  secondaryKeywords: ['amazon fba calculator', 'fba profit calculator', 'amazon fba fee calculator', 'amazon profit calculator', 'fba margin calculator'],
  country: 'United States',
  reviewCycle: 'regulated',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Profit, margin, ROI and break-even price per unit for an Amazon FBA product, using the fees you enter from Seller Central.',
  title: 'FBA Calculator: Amazon FBA Profit, Margin and Fees',
  description: 'Free Amazon FBA calculator. Work out profit per unit, margin, ROI and break-even price from your selling price, product cost, referral fee and FBA fees.',
  h1: 'Amazon FBA Calculator',
  lede: 'See what an Amazon FBA product really earns per unit. Enter your price, product cost and the fees Amazon shows for your item, and the calculator gives profit, margin, return on product cost and the break-even price. Amazon changes its fees, so take current figures from Seller Central rather than relying on defaults.',
  script: '/assets/js/ui/fba.js',
  related: ['ctr-calculator', 'nps-calculator', 'lead-score-calculator'],
  calculator: `
<form class="panel" id="fb-form" novalidate aria-labelledby="fb-h">
  <h2 id="fb-h">Price and costs per unit</h2>
  <div class="row2">
    <div class="field"><label for="fb-price">Selling price</label><div class="affix"><span class="pre">$</span><input id="fb-price" type="number" inputmode="decimal" min="0" step="0.01" value="25"></div></div>
    <div class="field"><label for="fb-cost">Product cost (landed)</label><div class="affix"><span class="pre">$</span><input id="fb-cost" type="number" inputmode="decimal" min="0" step="0.01" value="6"></div><span class="hint">Manufacturing plus shipping to Amazon</span></div>
  </div>
  <div class="row2">
    <div class="field"><label for="fb-ref">Referral fee</label><div class="affix post"><input id="fb-ref" type="number" inputmode="decimal" min="0" max="100" step="0.1" value="15"><span class="suf">%</span></div><span class="hint">Your category’s rate on Amazon’s pricing page</span></div>
    <div class="field"><label for="fb-refmin">Minimum referral fee</label><div class="affix"><span class="pre">$</span><input id="fb-refmin" type="number" inputmode="decimal" min="0" step="0.01" value="0.30"></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="fb-ful">FBA fulfillment fee</label><div class="affix"><span class="pre">$</span><input id="fb-ful" type="number" inputmode="decimal" min="0" step="0.01" value="4.50"></div><span class="hint">Example only: use your item’s fee from the Revenue Calculator</span></div>
    <div class="field"><label for="fb-sto">Storage per unit sold</label><div class="affix"><span class="pre">$</span><input id="fb-sto" type="number" inputmode="decimal" min="0" step="0.01" value="0.25"></div></div>
  </div>
  <div class="row3">
    <div class="field"><label for="fb-inb">Inbound placement per unit</label><div class="affix"><span class="pre">$</span><input id="fb-inb" type="number" inputmode="decimal" min="0" step="0.01" value="0.30"></div></div>
    <div class="field"><label for="fb-ads">Advertising per unit</label><div class="affix"><span class="pre">$</span><input id="fb-ads" type="number" inputmode="decimal" min="0" step="0.01" value="2"></div></div>
    <div class="field"><label for="fb-oth">Other per unit</label><div class="affix"><span class="pre">$</span><input id="fb-oth" type="number" inputmode="decimal" min="0" step="0.01" value="0"></div><span class="hint">Returns, prep, plan fee share</span></div>
  </div>
  <p class="error" id="fb-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="fb-res">
  <h2 id="fb-res">Result</h2>
  <p class="big-label">Profit per unit</p>
  <p class="big" id="fb-out">—</p>
  <p class="muted small" id="fb-sub"></p>
  <dl class="kv" id="fb-kv"></dl>
</section>`,
  content: `
<h2>How Amazon FBA profit is calculated</h2>
<p>Every sale through Fulfillment by Amazon (FBA) carries two main Amazon charges. The <strong>referral fee</strong> is Amazon’s commission. Amazon’s pricing page says that for every item sold you pay a percentage of the total price or a minimum amount, whichever is greater; the percentage depends on the product category. The <strong>FBA fulfillment fee</strong> covers picking, packing and shipping, and depends on the item’s size and weight. Amazon also lists other FBA costs, including monthly storage, aged-inventory surcharges, returns processing, removal or disposal, and an inbound placement service fee.</p>
<div class="formula">Referral fee     = max(price × referral %, minimum referral fee)
Amazon fees      = referral + fulfillment + storage + inbound placement
Profit per unit  = price − product cost − Amazon fees − advertising − other
Margin           = profit ÷ price
Return on cost   = profit ÷ product cost
Break-even price = (all costs except referral) ÷ (1 − referral %)</div>

<h2>Example: a $25 product</h2>
<p>A product sells for $25 and costs $6 landed. At a 15% referral fee that is $3.75. Using an example fulfillment fee of $4.50, $0.25 of storage per unit sold and $0.30 of inbound placement, Amazon takes $8.80. Add $2.00 of advertising per unit and the total cost is $16.80, leaving <strong>$8.20 profit per unit</strong>: a 32.8% margin and a 137% return on the $6 product cost. The price would have to fall to about <strong>$15.35</strong> before the product stops making money.</p>
<p>These fee amounts are illustrations, not Amazon’s current rates. Fulfillment fees in particular change with size tier, weight, season and Amazon’s yearly fee updates.</p>

<h2>Where to find your real fees</h2>
<ul>
<li><strong>Referral fee:</strong> the category table on Amazon’s Selling on Amazon pricing page lists each category’s percentage and minimum (often $0.30, but not in every category).</li>
<li><strong>Fulfillment fee:</strong> Amazon’s Revenue Calculator, linked from the pricing pages, works it out from the item’s dimensions, weight, category and price. For products already in your catalog, Seller Central shows an estimated fee per unit on the Manage Inventory page.</li>
<li><strong>Storage:</strong> charged per cubic foot per month and higher in the October to December peak. Spread it over the units you expect to sell in the same period to get a per-unit figure.</li>
<li><strong>Selling plan:</strong> the Professional plan is $39.99 a month and the Individual plan $0.99 per item sold, according to Amazon’s pricing page. On the Professional plan, divide the monthly fee by your monthly units and add it to “Other”.</li>
</ul>

<h2>Reading the result</h2>
<p>Margin tells you how much of each sale you keep; return on product cost tells you how hard your inventory money is working, which matters when cash is tied up in stock. The break-even price shows how much room you have for coupons, deals or price competition before a sale loses money. Run the numbers with and without advertising: many products are profitable on organic sales but not when every sale needs a paid click.</p>

<h2>Limitations</h2>
<ul>
<li>The calculator uses the figures you enter. It does not look up Amazon’s current fees, which change, so check them in Seller Central before pricing.</li>
<li>Income tax, sales tax handling, currency conversion and refunds that are not resold are not included.</li>
<li>Amazon’s marketplaces outside the US use different fees and currencies.</li>
</ul>`,
  faqs: [
    { q: 'How do I calculate Amazon FBA profit?', a: 'Subtract the product cost, the referral fee, the FBA fulfillment fee, storage, inbound placement, advertising and any other per-unit costs from the selling price.' },
    { q: 'How is the Amazon referral fee calculated?', a: 'It is a percentage of the total sales price set by product category, or a minimum amount per item, whichever is greater. Amazon publishes the rates on its pricing page.' },
    { q: 'What is a good profit margin on Amazon FBA?', a: 'There is no official benchmark. What matters is that the margin covers advertising, returns and price changes with room to spare. Use the break-even price to see your buffer.' },
    { q: 'Why does the calculator not include Amazon’s current FBA fees?', a: 'Amazon updates its fees regularly and they depend on each item’s size, weight and category. Taking the figure from Amazon’s Revenue Calculator keeps your estimate accurate.' },
  ],
  sources: [
    { name: 'Amazon: Selling on Amazon pricing (selling plans and referral fees)', url: 'https://sell.amazon.com/pricing' },
    { name: 'Amazon: Estimate fees and costs (Revenue Calculator)', url: 'https://sell.amazon.com/pricing/estimate' },
    { name: 'Amazon: How Amazon FBA fees work', url: 'https://sell.amazon.com/blog/fba-fees-guide' },
  ],
};
