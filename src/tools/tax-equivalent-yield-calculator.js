export default {
  slug: 'tax-equivalent-yield-calculator',
  name: 'Tax-Equivalent Yield Calculator',
  category: 'tax-calculators',
  primaryKeyword: 'tax equivalent yield calculator',
  secondaryKeywords: ['taxable equivalent yield calculator', 'tax equivalent yield formula', 'tax equivalent yield', 'municipal bond tax equivalent yield calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-12',
  updated: '2026-12-19',
  blurb: 'Compare municipal bonds and Treasuries with taxable bonds, CDs and savings on an after-tax basis.',
  title: 'Tax-Equivalent Yield Calculator: Munis and Treasuries',
  description: 'Free tax-equivalent yield calculator. See what a taxable bond, CD or savings account must pay to match a municipal bond or Treasury after federal, state and NIIT taxes.',
  h1: 'Tax-Equivalent Yield Calculator',
  lede: 'Find out what a fully taxable investment would have to pay to match a municipal bond or a Treasury after tax. Covers in-state and out-of-state munis, Treasuries’ state-tax exemption and the 3.8% net investment income tax.',
  script: '/assets/js/ui/tey.js',
  related: ['blended-rate-calculator', 'property-tax-calculator', 'annuity-calculator'],
  calculator: `
<form class="panel" id="ty-form" novalidate aria-labelledby="ty-in">
  <h2 id="ty-in">Your bond and tax rates</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">Type of bond</legend>
    <div class="seg"><label><input type="radio" name="ty-type" value="muni-in" checked><span>Muni, my state</span></label><label><input type="radio" name="ty-type" value="muni-out"><span>Muni, other state</span></label><label><input type="radio" name="ty-type" value="treasury"><span>Treasury</span></label></div>
    <span class="hint">In-state munis are usually exempt from federal and state tax; out-of-state munis from federal only; Treasuries from state tax only.</span></fieldset>
  <div class="row2">
    <div class="field"><label for="ty-yield">Bond yield</label><div class="affix post"><input id="ty-yield" type="number" inputmode="decimal" min="0" max="30" step="0.01" value="3"><span class="suf">%</span></div></div>
    <div class="field"><label for="ty-fed">Federal tax bracket</label><select id="ty-fed">
      <option value="10">10%</option><option value="12">12%</option><option value="22">22%</option><option value="24" selected>24%</option><option value="32">32%</option><option value="35">35%</option><option value="37">37%</option></select></div>
  </div>
  <div class="row2">
    <div class="field"><label for="ty-state">State income tax rate</label><div class="affix post"><input id="ty-state" type="number" inputmode="decimal" min="0" max="20" step="0.01" value="5"><span class="suf">%</span></div><span class="hint">Your marginal state rate. 0 if your state has no income tax.</span></div>
    <div class="field"><label for="ty-compare">Compare with a taxable yield <span class="muted">(optional)</span></label><div class="affix post"><input id="ty-compare" type="number" inputmode="decimal" min="0" max="30" step="0.01" placeholder="e.g. 4.25"><span class="suf">%</span></div><span class="hint">A CD, corporate bond or savings rate</span></div>
  </div>
  <div class="field"><label><input type="checkbox" id="ty-niit"> I pay the 3.8% net investment income tax</label><span class="hint">Applies above $200,000 of modified AGI (single) or $250,000 (married filing jointly)</span></div>
  <p class="error" id="ty-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ty-res">
  <h2 id="ty-res">Result</h2>
  <p class="big-label">Tax-equivalent yield</p>
  <p class="big" id="ty-out">—</p>
  <p class="muted small">A fully taxable investment must pay this much to match your bond after tax.</p>
  <div class="status" id="ty-verdict" hidden></div>
  <dl class="kv" id="ty-kv"></dl>
  <h3>At each federal bracket</h3>
  <div class="table-scroll" id="ty-table"></div>
</section>`,
  content: `
<h2>What tax-equivalent yield means</h2>
<p>Municipal bonds and Treasuries often pay lower headline yields than CDs, corporate bonds or high-yield savings accounts. That is because part or all of their interest escapes tax. The <strong>tax-equivalent yield (TEY)</strong> puts them on equal footing. It is the yield a fully taxable investment would need to leave you with the same income after tax. If a taxable investment pays more than the TEY, it wins after tax. If it pays less, the tax-advantaged bond wins.</p>

<h2>The formula</h2>
<p>The calculator compares <em>after-tax</em> yields. A fully taxable investment, such as a CD or corporate bond, loses your federal rate, your state rate and the 3.8% net investment income tax if it applies. The tax-advantaged bond loses only the taxes it isn't exempt from.</p>
<div class="formula">Tax-equivalent yield = after-tax yield of your bond ÷ (1 − tax rate on fully taxable interest)

In-state municipal bond:      after-tax yield = yield
Out-of-state municipal bond:  after-tax yield = yield × (1 − state rate)
Treasury bond, note or bill:  after-tax yield = yield × (1 − federal rate − NIIT)
Fully taxable interest rate   = federal rate + state rate + NIIT (3.8% if it applies)</div>
<p>The familiar textbook version, <code>TEY = muni yield ÷ (1 − federal rate)</code>, is the special case of a federal-only exemption when you pay no state tax. The full version above also handles state tax, which changes the answer for anyone in a state with an income tax.</p>

<h2>Worked examples</h2>
<ul>
<li><strong>In-state muni:</strong> a 3% bond for someone in the 24% bracket with a 5% state rate has a TEY of 3% ÷ (1 − 0.29) = <strong>4.225%</strong>. A CD would need to pay more than 4.225% to beat it.</li>
<li><strong>Out-of-state muni:</strong> the same 3% bond issued by another state is taxed by your state, so its TEY falls to 3% × 0.95 ÷ 0.71 = <strong>4.014%</strong>.</li>
<li><strong>Treasury:</strong> a 4.2% Treasury for the same investor in a 6% state is worth a fully taxable 4.2% × 0.76 ÷ 0.70 = <strong>4.560%</strong>, because Treasury interest skips state tax.</li>
<li><strong>High earner:</strong> a 3.5% muni in the 35% bracket, paying the 3.8% NIIT and living in a state with no income tax, has a TEY of <strong>5.719%</strong>.</li>
<li><strong>Lower bracket:</strong> the 3% in-state muni is worth only <strong>3.614%</strong> to someone in the 12% bracket with a 5% state rate. Tax-free income matters less when your tax rate is low.</li>
</ul>

<h2>The tax rules behind the calculator</h2>
<ul>
<li><strong>Municipal bonds:</strong> interest is generally exempt from federal income tax, and usually from state tax in the state that issued the bond. Some states tax their own bonds, some tax none, and some munis, such as certain private activity bonds, are subject to the federal alternative minimum tax.</li>
<li><strong>Treasury securities:</strong> interest on Treasury bills, notes and bonds is taxed federally but exempt from state and local income tax.</li>
<li><strong>Net investment income tax:</strong> the IRS charges 3.8% on investment income for individuals with modified AGI above $200,000 (single or head of household) or $250,000 (married filing jointly). Tax-exempt municipal bond interest is excluded from it, which makes munis more valuable to high earners.</li>
</ul>

<h2>How to use the result</h2>
<p>Use your <strong>marginal</strong> tax rates, the rates on your next dollar of income, not your average rate. Then compare the TEY with the yields on investments of similar risk and maturity. A 10-year AA muni should be compared with a 10-year high-grade corporate bond, not with a savings account. Credit quality, call features and liquidity all matter alongside tax.</p>

<p>Tax-equivalent yield compares income investments. If you trade options instead, the <a href="/option-profit-calculator">option profit calculator</a> shows profit or loss at expiration, breakeven and maximum loss for calls and puts.</p>

<h2>Limitations</h2>
<ul>
<li>State tax deductibility, local income taxes and the alternative minimum tax are not modelled.</li>
<li>Bonds bought at a discount or premium have extra tax effects. Use yield to maturity and check the tax treatment with your broker.</li>
<li>This is an educational comparison, not investment advice.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate tax-equivalent yield?', a: 'Divide the bond’s after-tax yield by one minus the tax rate on fully taxable interest. For an in-state muni paying 3% with a 24% federal and 5% state rate: 3% ÷ (1 − 0.29) = 4.225%.' },
    { q: 'Is municipal bond interest taxed?', a: 'It is generally exempt from federal income tax and usually from state tax in the issuing state. Out-of-state munis are often taxed by your state, and some munis are subject to the federal AMT.' },
    { q: 'Are Treasury bonds taxed by states?', a: 'No. Interest on Treasury bills, notes and bonds is subject to federal income tax but exempt from state and local income taxes.' },
    { q: 'Does the 3.8% net investment income tax apply to muni interest?', a: 'No. The IRS excludes tax-exempt state and municipal bond interest from the NIIT, so high earners gain an extra 3.8 points of advantage from munis.' },
    { q: 'Which tax rate should I use?', a: 'Your marginal federal bracket and your top state rate: the rates that apply to an extra dollar of interest.' },
  ],
  sources: [
    { name: 'IRS Topic No. 559, Net Investment Income Tax', url: 'https://www.irs.gov/taxtopics/tc559' },
    { name: 'U.S. SEC: Treasury Securities', url: 'https://www.sec.gov/answers/treasuries.htm' },
    { name: 'MSRB: Tax Treatment of Municipal Securities', url: 'https://msrb.org/node/13541' },
  ],
};
