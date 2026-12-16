export default {
  slug: 'silver-calculator',
  name: 'Silver Calculator',
  category: 'investing-calculators',
  primaryKeyword: 'silver calculator',
  secondaryKeywords: ['silver melt value calculator', 'silver value calculator', 'junk silver calculator', 'sterling silver calculator', 'scrap silver calculator'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Melt value of silver jewelry, sterling, bars or pre-1965 US coins at today’s spot price.',
  title: 'Silver Calculator: Melt Value of Sterling, Bars and Coins',
  description: 'Free silver calculator. Find the melt value of sterling, bars or pre-1965 US coins from weight and purity, or pick a coin, at today’s spot price.',
  h1: 'Silver Calculator',
  lede: 'Work out how much pure silver is in jewelry, flatware, bars or pre-1965 US coins, and what it is worth at the current spot price. Enter the price yourself from a live quote, so the result is never based on a stale number.',
  script: '/assets/js/ui/silver.js',
  related: ['tax-equivalent-yield-calculator', 'annuity-calculator', 'coast-fire-calculator'],
  calculator: `
<form class="panel" id="ag-form" novalidate aria-labelledby="ag-in">
  <h2 id="ag-in">What do you have?</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="sr">Item type</legend>
    <div class="seg"><label><input type="radio" name="ag-mode" value="item" checked><span>By weight and purity</span></label><label><input type="radio" name="ag-mode" value="coins"><span>US silver coins</span></label></div></fieldset>
  <div data-mode="item">
    <div class="row3">
      <div class="field"><label for="ag-w">Weight</label><input id="ag-w" type="number" inputmode="decimal" min="0" step="0.01" value="50"></div>
      <div class="field"><label for="ag-unit">Unit</label><select id="ag-unit"><option value="g">grams</option><option value="ozt">troy ounces</option><option value="oz">ounces (avoirdupois)</option><option value="dwt">pennyweight (dwt)</option><option value="kg">kilograms</option></select></div>
      <div class="field"><label for="ag-pur">Purity</label><select id="ag-pur"><option value="0.999">Fine silver (.999)</option><option value="0.958">Britannia (.958)</option><option value="0.925" selected>Sterling (.925)</option><option value="0.900">Coin silver (.900)</option><option value="0.800">800 silver (.800)</option></select></div>
    </div>
  </div>
  <div class="row2" data-mode="coins" hidden>
    <div class="field"><label for="ag-coin">Coin</label><select id="ag-coin"></select></div>
    <div class="field"><label for="ag-n">Number of coins</label><input id="ag-n" type="number" inputmode="numeric" min="1" step="1" value="40"></div>
  </div>
  <div class="field" style="max-width:320px"><label for="ag-spot">Silver spot price, per troy ounce</label><div class="affix"><span class="pre">$</span><input id="ag-spot" type="number" inputmode="decimal" min="0" step="0.01" placeholder="Enter today’s price"></div>
    <span class="hint">Copy it from a live quote; prices change all day</span></div>
  <p class="error" id="ag-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ag-res">
  <h2 id="ag-res">Result</h2>
  <p class="big-label">Melt value</p>
  <p class="big" id="ag-out">—</p>
  <p class="muted small" id="ag-hint">Enter the spot price to see a dollar value. The silver content is shown below.</p>
  <dl class="kv" id="ag-kv"></dl>
</section>`,
  content: `
<h2>How to calculate the value of silver</h2>
<p>Silver is priced per <strong>troy ounce</strong> of pure silver, which is 31.1035 grams, about 10% heavier than an ordinary (avoirdupois) ounce of 28.35 grams. To value an item, find how much pure silver it contains, convert to troy ounces and multiply by the spot price.</p>
<div class="formula">Pure silver (g) = weight (g) × purity
Troy ounces     = pure silver (g) ÷ 31.1035
Melt value      = troy ounces × spot price per troy ounce</div>
<p>This gives the <strong>melt value</strong>: what the silver itself is worth. It is not what a dealer or refiner will pay. Buyers pay less than melt to cover refining, testing and profit, while collectible coins can sell for well above melt.</p>

<h2>Worked examples</h2>
<p>These examples use a <em>hypothetical</em> price of $30 per troy ounce to show the arithmetic. Enter the current price for a real valuation.</p>
<ul>
<li><strong>Sterling bracelet, 50 g:</strong> 50 × 0.925 = 46.25 g of pure silver, or 1.487 troy oz. At $30 that is <strong>$44.61</strong>.</li>
<li><strong>Forty pre-1965 quarters ($10 face):</strong> 40 × 0.1808 = 7.232 troy oz. At $30 that is <strong>$216.96</strong>, about 21.7 times face value.</li>
</ul>

<h2>Common silver purities</h2>
<ul>
<li><strong>.999 fine silver:</strong> most bullion bars and rounds, and coins such as the American Silver Eagle.</li>
<li><strong>.958 Britannia silver:</strong> a higher British standard than sterling, also used for UK Britannia bullion coins until 2013.</li>
<li><strong>.925 sterling:</strong> most silver jewelry and flatware. Look for a "925" or "sterling" stamp.</li>
<li><strong>.900 coin silver:</strong> US dimes, quarters, half dollars and dollars minted in 1964 and earlier.</li>
<li><strong>.800 silver:</strong> common in older European silverware.</li>
</ul>
<p>Silver-plated items have only a microscopically thin layer of silver over a base metal and have essentially no melt value. Stamps such as "EP", "EPNS" or "silverplate" indicate plating.</p>

<h2>Silver content of US coins</h2>
<p>US dimes, quarters and half dollars dated 1964 and earlier are 90% silver, as are Morgan and Peace dollars. Kennedy half dollars from 1965 to 1970 are 40% silver. Because the 90% coins were struck to fixed specifications, each $1 of face value in dimes, quarters or halves contains about 0.7234 troy ounces of silver.</p>
<div class="table-scroll"><table><thead><tr><th>Coin</th><th class="num">Silver (troy oz)</th></tr></thead><tbody>
<tr><td>Dime, 1964 and earlier</td><td class="num">0.0723</td></tr>
<tr><td>Quarter, 1964 and earlier</td><td class="num">0.1808</td></tr>
<tr><td>Half dollar, 1964 and earlier</td><td class="num">0.3617</td></tr>
<tr><td>Kennedy half, 1965–1970 (40%)</td><td class="num">0.1479</td></tr>
<tr><td>Morgan or Peace dollar</td><td class="num">0.7734</td></tr>
</tbody></table></div>

<h2>Before you sell</h2>
<ul>
<li>Weigh items on an accurate scale, and remove stones, handles or other non-silver parts if you can.</li>
<li>Get quotes from more than one buyer and ask what percentage of melt value they pay.</li>
<li>Check coins for collector value before selling them for their silver: some dates and conditions are worth far more than melt.</li>
<li>Sales of precious metals can have tax consequences. In the US, the IRS treats bullion and coins as collectibles for capital gains purposes.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>Melt value is not a sale price. Dealer bids are lower, and collectible coins can be worth more.</li>
<li>Purity marks can be wrong or faked. For valuable items, ask a reputable dealer or assayer to test them.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate the value of silver?', a: 'Multiply the weight in grams by the purity (0.925 for sterling), divide by 31.1035 to get troy ounces, then multiply by the spot price per troy ounce.' },
    { q: 'How much silver is in a pre-1965 quarter?', a: 'About 0.1808 troy ounces. US dimes, quarters and half dollars dated 1964 and earlier are 90% silver.' },
    { q: 'What is the difference between a troy ounce and an ounce?', a: 'A troy ounce is 31.1035 grams, used for precious metals. An ordinary (avoirdupois) ounce is 28.3495 grams.' },
    { q: 'Is sterling silver worth anything?', a: 'Yes. Sterling is 92.5% silver, so its melt value is 92.5% of the value of the same weight of pure silver. Silver-plated items have almost no melt value.' },
  ],
  sources: [
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement (troy and avoirdupois units)', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
    { name: 'IRS Topic No. 409, Capital Gains and Losses (collectibles)', url: 'https://www.irs.gov/taxtopics/tc409' },
    { name: 'Money Metals: Silver Content of US Coins', url: 'https://www.moneymetals.com/measurement/silver-content-of-us-coins' },
  ],
};
