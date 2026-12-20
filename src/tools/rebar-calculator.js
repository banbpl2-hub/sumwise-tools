export default {
  slug: 'rebar-calculator',
  name: 'Rebar Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'reinforcement steel calculator',
  secondaryKeywords: ['rebar calculator', 'rebar weight calculator', 'how much rebar do i need', 'rebar spacing calculator', 'rebar for concrete slab calculator', 'rebar grid calculator'],
  country: 'United States',
  reviewCycle: 'stable',
  published: '2026-12-20',
  updated: '2026-12-20',
  blurb: 'Rebar for a slab grid: bars each way, total linear feet with lap and waste, 20-foot sticks to buy and weight for #3 to #8 bars.',
  title: 'Rebar Calculator: Reinforcement Steel for a Slab',
  description: 'Free rebar calculator. Count reinforcement steel for a concrete slab grid: bars each way, linear feet, sticks to buy and weight for #3 to #8 rebar.',
  h1: 'Rebar Calculator',
  lede: 'Estimate the reinforcing steel for a rectangular concrete slab laid out as a grid. Enter the slab size, the bar spacing and the edge cover, pick a bar size, and the calculator counts the bars in each direction, adds an allowance for laps and waste, and converts the total to 20-foot sticks and pounds using the standard ASTM A615 bar weights.',
  script: '/assets/js/ui/rebar.js',
  related: ['concrete-slab-cost-calculator', 'cubic-yard-calculator', 'gravel-calculator'],
  calculator: `
<form class="panel" id="rb-form" novalidate aria-labelledby="rb-h">
  <h2 id="rb-h">Slab and grid</h2>
  <div class="row2">
    <div class="field"><label for="rb-len">Slab length</label><div class="affix post"><input id="rb-len" type="number" inputmode="decimal" min="0" step="0.5" value="20"><span class="suf">ft</span></div></div>
    <div class="field"><label for="rb-wid">Slab width</label><div class="affix post"><input id="rb-wid" type="number" inputmode="decimal" min="0" step="0.5" value="20"><span class="suf">ft</span></div></div>
  </div>
  <div class="row3">
    <div class="field"><label for="rb-sp">Bar spacing (on centre)</label><div class="affix post"><input id="rb-sp" type="number" inputmode="decimal" min="4" step="1" value="18"><span class="suf">in</span></div></div>
    <div class="field"><label for="rb-cov">Edge cover</label><div class="affix post"><input id="rb-cov" type="number" inputmode="decimal" min="0" step="0.5" value="3"><span class="suf">in</span></div><span class="hint">Gap between bar ends and slab edge</span></div>
    <div class="field"><label for="rb-size">Bar size</label><select id="rb-size">
      <option value="3">#3 (⅜ in)</option><option value="4" selected>#4 (½ in)</option><option value="5">#5 (⅝ in)</option><option value="6">#6 (¾ in)</option><option value="7">#7 (⅞ in)</option><option value="8">#8 (1 in)</option></select></div>
  </div>
  <div class="row2">
    <div class="field"><label for="rb-stock">Stock bar length</label><div class="affix post"><input id="rb-stock" type="number" inputmode="decimal" min="1" step="1" value="20"><span class="suf">ft</span></div></div>
    <div class="field"><label for="rb-waste">Laps and waste</label><div class="affix post"><input id="rb-waste" type="number" inputmode="decimal" min="0" max="100" step="1" value="10"><span class="suf">%</span></div></div>
  </div>
  <p class="error" id="rb-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="rb-res">
  <h2 id="rb-res">Rebar needed</h2>
  <p class="big-label">Total length including laps and waste</p>
  <p class="big" id="rb-out">—</p>
  <p class="muted small" id="rb-sub"></p>
  <dl class="kv" id="rb-kv"></dl>
</section>`,
  content: `
<h2>How a rebar grid is counted</h2>
<p>Slab reinforcement is usually laid as a grid of bars running both ways at the same spacing. Bars stop short of the slab edges by the edge cover so that concrete protects the steel. The count in each direction is the width the bars cross, divided by the spacing, plus one for the starting bar:</p>
<div class="formula">Bars running lengthwise = ⌊(slab width − 2 × cover) ÷ spacing⌋ + 1
Bars running widthwise  = ⌊(slab length − 2 × cover) ÷ spacing⌋ + 1
Each bar’s length       = slab dimension − 2 × cover
Total length            = (bars × lengths, both directions) × (1 + laps and waste %)
Weight                  = total length × weight per foot for the bar size</div>

<h2>Example: 20 × 20 ft slab, #4 bars at 18 inches</h2>
<p>With 3 inches of edge cover, each bar is 19.5 ft long. The bars cross 234 inches, so each direction needs ⌊234 ÷ 18⌋ + 1 = <strong>14 bars</strong>, 28 in all. That is 546 ft of bar; adding 10% for laps and waste gives <strong>about 601 ft</strong>, or <strong>31 twenty-foot sticks</strong>. At 0.668 lb per foot, #4 rebar for this slab weighs about <strong>401 lb</strong>.</p>
<p>A 24 × 12 ft slab with #3 bars at 12 inches needs 12 bars of 23.5 ft and 24 bars of 11.5 ft: 558 ft, about 614 ft with 10% added, 31 sticks and about 231 lb.</p>

<h2>Rebar sizes and weights</h2>
<p>US bar numbers count the diameter in eighths of an inch, so #4 is ½ inch. Weights per foot are the nominal values in ASTM A615 Table 1, the specification for deformed carbon-steel reinforcing bars, also published in state DOT design manuals:</p>
<div class="table-scroll"><table><thead><tr><th>Bar</th><th class="num">Diameter</th><th class="num">Area</th><th class="num">Weight per foot</th><th class="num">Weight of a 20-ft bar</th></tr></thead><tbody>
<tr><td>#3</td><td class="num">0.375 in</td><td class="num">0.11 in²</td><td class="num">0.376 lb</td><td class="num">7.52 lb</td></tr>
<tr><td>#4</td><td class="num">0.500 in</td><td class="num">0.20 in²</td><td class="num">0.668 lb</td><td class="num">13.36 lb</td></tr>
<tr><td>#5</td><td class="num">0.625 in</td><td class="num">0.31 in²</td><td class="num">1.043 lb</td><td class="num">20.86 lb</td></tr>
<tr><td>#6</td><td class="num">0.750 in</td><td class="num">0.44 in²</td><td class="num">1.502 lb</td><td class="num">30.04 lb</td></tr>
<tr><td>#7</td><td class="num">0.875 in</td><td class="num">0.60 in²</td><td class="num">2.044 lb</td><td class="num">40.88 lb</td></tr>
<tr><td>#8</td><td class="num">1.000 in</td><td class="num">0.79 in²</td><td class="num">2.670 lb</td><td class="num">53.40 lb</td></tr>
</tbody></table></div>

<h2>Laps, chairs and waste</h2>
<ul>
<li><strong>Laps:</strong> when a run is longer than one stock bar, two bars overlap and are tied. The required lap length depends on the bar size, concrete strength and the design code, so it is shown on the drawings. The percentage allowance here is a simple way to cover it in an estimate.</li>
<li><strong>Chairs:</strong> bars must sit at the right height in the slab, not on the ground. Plastic or wire chairs hold the grid up so the concrete can surround it.</li>
<li><strong>Cuts:</strong> bars cut to length leave off-cuts. Plan the cuts so short pieces can be used as laps or in narrow areas.</li>
</ul>
<p>Need the concrete too? The <a href="/concrete-slab-cost-calculator">concrete slab calculator</a> works out cubic yards, bags and cost for the same slab.</p>

<h2>Limitations</h2>
<ul>
<li>This is a material estimate for a simple rectangular grid. Bar size, spacing, cover and laps for a structural slab, footing or wall come from the engineer’s drawings or your local building code.</li>
<li>Thickened edges, footings, dowels into existing concrete and corner bars are not counted.</li>
<li>Weights are nominal; actual bars vary slightly within the tolerances of the standard.</li>
</ul>`,
  faqs: [
    { q: 'How much rebar do I need for a 20 × 20 slab?', a: 'With #4 bars at 18 inches each way and 3 inches of edge cover: 14 bars each way, about 601 ft including 10% for laps and waste, or 31 twenty-foot bars weighing about 401 lb.' },
    { q: 'How much does #4 rebar weigh per foot?', a: '0.668 lb per foot under ASTM A615, so a 20-foot #4 bar weighs about 13.36 lb.' },
    { q: 'How do I calculate rebar spacing for a slab?', a: 'Divide the distance the bars cross (slab dimension minus twice the edge cover) by the spacing, round down and add one.' },
    { q: 'What rebar size is used for a driveway or patio?', a: 'It depends on the slab thickness, loads and local code; the drawings or your building department set the size and spacing. This calculator estimates material for the size and spacing you enter.' },
  ],
  sources: [
    { name: 'ASTM A615/A615M: Standard Specification for Deformed and Plain Carbon-Steel Bars for Concrete Reinforcement', url: 'https://webstore.ansi.org/standards/astm/astma615a615m09a' },
    { name: 'Caltrans Bridge Design Details 13-1: Reinforcement (bar sizes, areas and weights)', url: 'https://dot.ca.gov/-/media/dot-media/programs/engineering/documents/bridgedesigndetails/chapter-12/202509bdd131reinforcement-a11y.pdf' },
    { name: 'NCDOT Structure Design Manual, Figure 10-1: Bar sizes and weights', url: 'https://connect.ncdot.gov/resources/Structures/Structure%20Design%20Manual/FIG10-01.pdf' },
  ],
};
