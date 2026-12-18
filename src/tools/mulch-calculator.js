export default {
  slug: 'mulch-calculator',
  name: 'Mulch Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'mulch calculator',
  secondaryKeywords: ['calculate mulch needed', 'how many bags of mulch do i need calculator', 'how do i calculate yards of mulch', 'how to figure cubic feet for mulch',
    'how to figure mulch yardage', 'how to measure cubic yards for mulch', 'wood mulch coverage calculator', 'mulch coverage calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Cubic yards and bags of mulch for beds, tree rings and top-ups, with bag versus bulk cost.',
  title: 'Mulch Calculator: Yards and Bags of Mulch Needed',
  description: 'Free mulch calculator. Get cubic yards and bags of mulch for beds, round areas and tree rings, top up an old layer, and compare bag and bulk prices.',
  h1: 'Mulch Calculator',
  lede: 'Find how much mulch to buy for a bed, a round area or a ring around a tree. Enter the size and the depth you want; if old mulch is already there, enter its depth and the calculator only counts the top-up. You get cubic yards, cubic feet and the number of bags, and can compare bag and bulk prices.',
  script: '/assets/js/ui/mulch.js',
  related: ['cubic-yard-calculator', 'dirt-calculator', 'gravel-calculator'],
  calculator: `
<form class="panel" id="ml-form" novalidate aria-labelledby="ml-in">
  <h2 id="ml-in">Your beds</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">Shape</legend>
    <div class="seg"><label><input type="radio" name="ml-shape" value="rect" checked><span>Rectangle</span></label><label><input type="radio" name="ml-shape" value="circle"><span>Circle</span></label><label><input type="radio" name="ml-shape" value="ring"><span>Tree ring</span></label><label><input type="radio" name="ml-shape" value="area"><span>I know the area</span></label></div></fieldset>
  <div class="row2" data-shape="rect">
    <div class="field"><label for="ml-len">Length</label><div class="affix post"><input id="ml-len" type="number" inputmode="decimal" min="0" step="0.1" value="12"><span class="suf">ft</span></div></div>
    <div class="field"><label for="ml-wid">Width</label><div class="affix post"><input id="ml-wid" type="number" inputmode="decimal" min="0" step="0.1" value="10"><span class="suf">ft</span></div></div>
  </div>
  <div class="row2" data-shape="circle ring" hidden>
    <div class="field"><label for="ml-dia">Diameter (outer)</label><div class="affix post"><input id="ml-dia" type="number" inputmode="decimal" min="0" step="0.1" value="8"><span class="suf">ft</span></div></div>
    <div class="field" data-shape="ring" hidden><label for="ml-inner">Bare circle around the trunk</label><div class="affix post"><input id="ml-inner" type="number" inputmode="decimal" min="0" step="0.1" value="1"><span class="suf">ft</span></div><span class="hint">Diameter left free of mulch</span></div>
  </div>
  <div class="field" data-shape="area" hidden><label for="ml-area">Area</label><div class="affix post"><input id="ml-area" type="number" inputmode="decimal" min="0" step="1" value="400"><span class="suf">sq ft</span></div></div>
  <div class="row3">
    <div class="field"><label for="ml-depth">Depth you want</label><div class="affix post"><input id="ml-depth" type="number" inputmode="decimal" min="0" step="0.5" value="3"><span class="suf">in</span></div></div>
    <div class="field"><label for="ml-exist">Old mulch already there</label><div class="affix post"><input id="ml-exist" type="number" inputmode="decimal" min="0" step="0.5" placeholder="0"><span class="suf">in</span></div></div>
    <div class="field"><label for="ml-qty">Number of beds this size</label><input id="ml-qty" type="number" inputmode="numeric" min="1" step="1" value="1"></div>
  </div>
  <div class="row3">
    <div class="field"><label for="ml-bag">Bag size</label><select id="ml-bag"><option value="2" selected>2 cu ft</option><option value="3">3 cu ft</option><option value="1.5">1.5 cu ft</option><option value="custom">Other size</option></select></div>
    <div class="field" id="ml-bag-custom-f" hidden><label for="ml-bag-custom">Bag size</label><div class="affix post"><input id="ml-bag-custom" type="number" inputmode="decimal" min="0" step="0.1" value="1"><span class="suf">cu ft</span></div></div>
    <div class="field"><label for="ml-pbag">Price per bag <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="ml-pbag" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 4"></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="ml-pyd">Bulk price per yard <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="ml-pyd" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 40"></div></div>
    <div class="field"><label for="ml-fee">Delivery fee <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="ml-fee" type="number" inputmode="decimal" min="0" step="0.01" placeholder="0"></div></div>
  </div>
  <p class="error" id="ml-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ml-res">
  <h2 id="ml-res">Result</h2>
  <p class="big-label">Mulch needed</p>
  <p class="big" id="ml-out">—</p>
  <dl class="kv" id="ml-kv"></dl>
</section>`,
  content: `
<h2>How do I calculate yards of mulch?</h2>
<p>Mulch is sold by volume: by the cubic yard in bulk, or by the cubic foot in bags. To calculate mulch needed, find the area of the bed in square feet, multiply by the depth in inches, and divide by 12 to get cubic feet. Divide cubic feet by 27 to get cubic yards, or by the bag size to get the number of bags.</p>
<div class="formula">Area (sq ft)  rectangle = length × width
              circle    = 3.1416 × (diameter ÷ 2)²
              tree ring = 3.1416 × [(outer diameter ÷ 2)² − (bare circle ÷ 2)²]
Cubic feet    = area × depth to add (in) ÷ 12
Cubic yards   = cubic feet ÷ 27
Bags          = cubic feet ÷ bag size, rounded up</div>
<p>A shortcut: one cubic yard spread 1 inch deep covers 324 square feet, so a yard covers 324 ÷ depth. At 3 inches that is 108 square feet per yard; at 2 inches, 162.</p>

<h2>Example: how to figure mulch yardage for a bed</h2>
<p>A 12 × 10 ft bed is 120 square feet. At 3 inches deep it needs 120 × 3 ÷ 12 = 30 cubic feet, which is 30 ÷ 27 = <strong>1.11 cubic yards</strong>. In bags, that is 15 bags of 2 cubic feet or 10 bags of 3 cubic feet.</p>

<h2>How many bags of mulch do I need?</h2>
<p>Bagged mulch is labeled in cubic feet, most often 2 cubic feet, sometimes 1.5 or 3. One cubic yard equals 27 cubic feet, so it takes 13.5 two-cubic-foot bags or 9 three-cubic-foot bags to make a yard. The calculator rounds the bag count up, because you can't buy part of a bag. For anything over two or three yards, bulk delivery is usually cheaper and less work to haul, but compare: enter a price per bag, a price per yard and any delivery fee, and the calculator shows both totals.</p>

<h2>How deep should mulch be?</h2>
<p>University of Illinois Extension recommends a mulch layer of 2 to 4 inches, warning that thicker layers can mat down and keep water and oxygen from reaching the soil. Finer materials need less. Use the low end for fine, shredded mulch and the high end for coarse wood chips.</p>
<p>Wood mulch breaks down over time, so beds usually need a top-up rather than a full new layer. If you enter the depth of the old mulch, the calculator only counts what you need to bring the bed back to your target, and tells you when no new mulch is needed. Raking the old layer first breaks up matted mulch and shows how much is really left.</p>

<h2>Mulch rings around trees</h2>
<p>Choose <em>Tree ring</em> to work out a doughnut-shaped bed. Mulch should not touch the trunk: University of Maryland Extension advises keeping it about 3 inches away from the base so the bark doesn't stay wet. Piling mulch up against the trunk, sometimes called volcano mulching, invites rot and pests. An 8 ft ring with a 1 ft bare circle in the middle covers about 49.5 square feet. At 3 inches deep that is 12.4 cubic feet, or 7 bags of 2 cubic feet.</p>

<h2>Measuring beds that aren't square</h2>
<p>Break a curved or irregular bed into rectangles and circles, work out each one, and add the results, or measure the bed's area and use <em>I know the area</em>. For a long curving border, multiply its length along the middle by its average width. Measure depth in several spots if the old layer is uneven, and use the average.</p>
<p>For gravel or stone instead of mulch, which is usually sold by the ton, use the <a href="/gravel-calculator">gravel calculator</a>. For soil or compost, use the <a href="/dirt-calculator">dirt calculator</a>, and for any other bulk material the <a href="/cubic-yard-calculator">cubic yard calculator</a>.</p>

<h2>Limitations</h2>
<ul>
<li>The calculator works out geometric volume. Fresh mulch settles after it is spread and watered, so many people add about 10%. The result shows that figure too.</li>
<li>Bag labels give the loose volume when packed. Check the size printed on the bag you are buying.</li>
</ul>`,
  faqs: [
    { q: 'How much does a yard of mulch cover?', a: '324 square feet divided by the depth in inches. At 3 inches deep, one cubic yard covers 108 square feet; at 2 inches, 162 square feet.' },
    { q: 'How many bags of mulch are in a yard?', a: '13.5 bags of 2 cubic feet, or 9 bags of 3 cubic feet. A cubic yard is 27 cubic feet.' },
    { q: 'How many bags of mulch do I need for a 10 × 10 area?', a: 'At 3 inches deep, 100 square feet needs 25 cubic feet: 13 bags of 2 cubic feet (12.5 rounded up) or 9 bags of 3 cubic feet.' },
    { q: 'How deep should mulch be?', a: 'University of Illinois Extension recommends 2 to 4 inches. Keep mulch about 3 inches away from tree trunks, as University of Maryland Extension advises.' },
    { q: 'Should I put new mulch on top of old mulch?', a: 'Only enough to bring the layer back to your target depth. Rake the old mulch first to loosen it, measure what is left, and enter that depth in the calculator.' },
  ],
  sources: [
    { name: 'University of Illinois Extension: Proper Mulching Techniques (info sheet)', url: 'https://extension.illinois.edu/sites/default/files/proper_mulching_techniques_infosheet.pdf' },
    { name: 'University of Maryland Extension: Excess Mulch Problems', url: 'https://extension.umd.edu/resource/excess-mulch-problems' },
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
  ],
};
