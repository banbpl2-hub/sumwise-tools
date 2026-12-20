export default {
  slug: 'schd-dividend-calculator',
  name: 'SCHD Dividend Calculator',
  category: 'investing-calculators',
  primaryKeyword: 'schd dividend calculator',
  secondaryKeywords: ['schd calculator', 'schd drip calculator', 'schd dividend reinvestment calculator', 'schd income calculator', 'schd monthly dividend calculator'],
  country: 'United States',
  reviewCycle: 'stable',
  published: '2026-12-20',
  updated: '2026-12-20',
  blurb: 'Project SCHD dividend income and portfolio value with dividend reinvestment, monthly contributions and your own yield and growth assumptions.',
  title: 'SCHD Dividend Calculator: DRIP, Income and Growth',
  description: 'Free SCHD dividend calculator. Project income and value from the Schwab U.S. Dividend Equity ETF with DRIP, monthly contributions and your own assumptions.',
  h1: 'SCHD Dividend Calculator',
  lede: 'See how an investment in the Schwab U.S. Dividend Equity ETF (SCHD) could grow when dividends are reinvested. Every number here is an assumption you control: enter today’s share price and yield from Schwab’s fund page, then choose how fast you expect dividends and the price to grow. The calculator pays dividends quarterly, as SCHD does, and shows your income and value year by year.',
  script: '/assets/js/ui/schd.js',
  related: ['coast-fire-calculator', 'tax-equivalent-yield-calculator', 'annuity-calculator'],
  calculator: `
<form class="panel" id="sd-form" novalidate aria-labelledby="sd-h">
  <h2 id="sd-h">Your investment</h2>
  <div class="row2">
    <div class="field"><label for="sd-init">Starting investment</label><div class="affix"><span class="pre">$</span><input id="sd-init" type="number" inputmode="decimal" min="0" step="100" value="10000"></div></div>
    <div class="field"><label for="sd-mon">Monthly contribution</label><div class="affix"><span class="pre">$</span><input id="sd-mon" type="number" inputmode="decimal" min="0" step="10" value="200"></div></div>
  </div>
  <p class="small muted" style="margin:0 0 10px">Assumptions: example values only, not current market data. Replace them with today’s figures.</p>
  <div class="row3">
    <div class="field"><label for="sd-price">Share price today</label><div class="affix"><span class="pre">$</span><input id="sd-price" type="number" inputmode="decimal" min="0.01" step="0.01" value="35"></div></div>
    <div class="field"><label for="sd-yield">Dividend yield</label><div class="affix post"><input id="sd-yield" type="number" inputmode="decimal" min="0" max="49" step="0.01" value="3.5"><span class="suf">%</span></div></div>
    <div class="field"><label for="sd-years">Years</label><input id="sd-years" type="number" inputmode="numeric" min="1" max="60" step="1" value="20"></div>
  </div>
  <div class="row2">
    <div class="field"><label for="sd-dg">Dividend growth per year</label><div class="affix post"><input id="sd-dg" type="number" inputmode="decimal" min="-20" max="30" step="0.1" value="6"><span class="suf">%</span></div></div>
    <div class="field"><label for="sd-pg">Share price growth per year</label><div class="affix post"><input id="sd-pg" type="number" inputmode="decimal" min="-20" max="30" step="0.1" value="4"><span class="suf">%</span></div></div>
  </div>
  <div class="field"><label><input type="checkbox" id="sd-drip" checked> Reinvest dividends (DRIP)</label></div>
  <p class="error" id="sd-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="sd-res">
  <h2 id="sd-res">Projection</h2>
  <p class="big-label" id="sd-big-l">Yearly dividend income at the end</p>
  <p class="big" id="sd-out">—</p>
  <p class="muted small" id="sd-sub"></p>
  <dl class="kv" id="sd-kv"></dl>
  <details class="data-table" style="margin-top:12px"><summary>Year-by-year table</summary><div class="table-scroll"><table><thead><tr><th>Year</th><th class="num">Invested</th><th class="num">Dividends that year</th><th class="num">Value</th></tr></thead><tbody id="sd-tbody"></tbody></table></div></details>
</section>`,
  content: `
<h2>What SCHD is</h2>
<p>The Schwab U.S. Dividend Equity ETF (ticker SCHD) is an index fund that aims to track, before fees and expenses, the total return of the Dow Jones U.S. Dividend 100 Index, a group of U.S. companies selected for consistent dividends and financial strength. Schwab lists a total expense ratio of 0.06% and distributes the fund’s income <strong>quarterly</strong>. Its yield and price change every day, which is why this calculator asks you for them instead of showing a fixed figure.</p>

<h2>How the projection works</h2>
<p>The calculator moves forward one quarter at a time:</p>
<ol>
<li>Three months of contributions buy shares at the current price.</li>
<li>A quarterly dividend is paid: shares × annual dividend per share ÷ 4.</li>
<li>With DRIP on, the dividend buys more shares at the same price. With DRIP off, it is kept as cash.</li>
<li>The share price and the dividend per share then grow by a quarter of a year’s worth of your growth assumptions.</li>
</ol>
<div class="formula">Starting dividend per share = price × yield
Quarterly dividend          = shares × dividend per share ÷ 4
Yield on cost               = final yearly income ÷ total amount invested</div>

<h2>Example: $10,000 plus $200 a month for 20 years</h2>
<p>Using example assumptions of a $35 share price, a 3.5% starting yield, 6% yearly dividend growth and 4% yearly price growth, with dividends reinvested:</p>
<ul>
<li>You invest $58,000 in total ($10,000 up front and $48,000 in monthly contributions).</li>
<li>After 20 years the position would be worth about <strong>$176,208</strong>, holding roughly 2,298 shares.</li>
<li>It would then pay about <strong>$9,027 a year</strong> in dividends, about $752 a month on average, a 15.6% yield on the money you put in.</li>
<li>Dividends received over the 20 years add up to about $63,040, all of which bought more shares.</li>
</ul>
<p>Turning DRIP off with the same assumptions leaves about $42,334 in collected cash and a portfolio worth about $137,491 including that cash, with yearly income of about $4,875 at the end, because the dividends no longer buy shares that pay their own dividends.</p>

<h2>Choosing sensible assumptions</h2>
<ul>
<li><strong>Price and yield:</strong> take them from Schwab’s SCHD page or your broker on the day you run the numbers. The page shows both a 30-day SEC yield and a trailing twelve-month distribution yield; either is a reasonable starting point.</li>
<li><strong>Dividend growth:</strong> past growth is no promise of future growth. Try a lower figure as well as a higher one to see the range.</li>
<li><strong>Price growth:</strong> setting it to 0% isolates the effect of dividends alone.</li>
<li><strong>Taxes:</strong> in a taxable account, dividends are taxed each year even when reinvested, which reduces what is reinvested. In an IRA or 401(k) they are not taxed as they are paid.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>This is a projection from steady assumptions. Real dividends, prices and the fund’s holdings change, and quarterly payments vary.</li>
<li>Taxes, trading costs and fractional-share rules are not modeled. The fund’s expense ratio is already reflected in its price and distributions.</li>
<li>Nothing here is a recommendation to buy or sell SCHD or any other investment.</li>
</ul>`,
  faqs: [
    { q: 'How often does SCHD pay dividends?', a: 'Quarterly. Schwab lists SCHD among its ETFs with quarterly distributions.' },
    { q: 'How much do I need in SCHD to make $1,000 a month?', a: 'That is $12,000 a year. At a 3.5% yield you would need about $342,857 invested; at 3% about $400,000. Use today’s yield from Schwab’s fund page for your own estimate.' },
    { q: 'What is SCHD’s expense ratio?', a: 'Schwab lists a total expense ratio of 0.06%.' },
    { q: 'Should I turn on DRIP?', a: 'Reinvesting dividends buys more shares, which raise future dividends, so income grows faster. If you need the income to spend, leave DRIP off.' },
  ],
  sources: [
    { name: 'Schwab Asset Management: Schwab U.S. Dividend Equity ETF (SCHD)', url: 'https://www.schwabassetmanagement.com/products/schd' },
    { name: 'Schwab Asset Management: SCHD documents (distribution schedule, prospectus)', url: 'https://www.schwabassetmanagement.com/products/schd/documents' },
  ],
};
