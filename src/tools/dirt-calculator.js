export default {
  slug: 'dirt-calculator',
  name: 'Dirt Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'dirt calculator',
  secondaryKeywords: ['topsoil calculator', 'soil calculator', 'fill dirt calculator', 'how much dirt do i need', 'yards of dirt calculator', 'calculate topsoil needed', 'top dressing lawn calculator', 'soil yard calculator', 'soil yardage calculator', 'topsoil cubic yard calculator', 'cubic yard calculator for soil', 'cubic yard dirt calculator', 'cu yard dirt calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Yards, tons and bags of topsoil or fill dirt for a bed, lawn or low spot, with an allowance for settling.',
  title: 'Dirt Calculator: Yards, Tons and Bags of Topsoil or Fill',
  description: 'Free dirt calculator. Estimate how many cubic yards, tons and bags of topsoil or fill dirt you need, with an allowance for settling and an editable weight per yard.',
  h1: 'Dirt Calculator',
  lede: 'Estimate how much topsoil or fill dirt to order for a garden bed, new lawn, raised bed or low spot. You get cubic yards, an estimated weight in tons and the number of bags, with an allowance for settling and compaction.',
  script: '/assets/js/ui/dirt.js',
  related: ['cubic-yard-calculator', 'asphalt-calculator', 'property-tax-calculator'],
  calculator: `
<form class="panel" id="dt-form" novalidate aria-labelledby="dt-in">
  <h2 id="dt-in">Area to fill</h2>
  <div class="row3">
    <div class="field"><label for="dt-len">Length</label><div class="affix post"><input id="dt-len" type="number" inputmode="decimal" min="0" step="0.1" value="20"><span class="suf">ft</span></div></div>
    <div class="field"><label for="dt-wid">Width</label><div class="affix post"><input id="dt-wid" type="number" inputmode="decimal" min="0" step="0.1" value="10"><span class="suf">ft</span></div></div>
    <div class="field"><label for="dt-depth">Depth</label><div class="affix post"><input id="dt-depth" type="number" inputmode="decimal" min="0" step="0.25" value="6"><span class="suf">in</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="dt-extra">Extra for settling and compaction</label><div class="affix post"><input id="dt-extra" type="number" inputmode="decimal" min="0" max="100" step="1" value="10"><span class="suf">%</span></div><span class="hint">10–20% for loose soil you will firm down</span></div>
    <div class="field"><label for="dt-dens">Weight per cubic yard</label><div class="affix post"><input id="dt-dens" type="number" inputmode="decimal" min="0.3" max="2" step="0.05" value="1.1"><span class="suf">tons</span></div><span class="hint">Ask your supplier; dry topsoil is often about 1 to 1.3 tons</span></div>
  </div>
  <div class="row2">
    <div class="field"><label for="dt-bag">Bag size</label><select id="dt-bag"><option value="0.75">0.75 cu ft</option><option value="1">1 cu ft</option><option value="1.5">1.5 cu ft</option><option value="2">2 cu ft</option></select></div>
    <div class="field"><label for="dt-price">Price per cubic yard <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="dt-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 30"></div></div>
  </div>
  <p class="error" id="dt-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="dt-res">
  <h2 id="dt-res">Result</h2>
  <p class="big-label">Dirt to order</p>
  <p class="big" id="dt-out">—</p>
  <dl class="kv" id="dt-kv"></dl>
</section>`,
  content: `
<h2>How the dirt calculator works</h2>
<p>Dirt is sold by volume, usually by the cubic yard, but it is hauled and priced by weight once it is on a truck. So the calculator gives both. It finds the volume of the space, adds a settling allowance, then multiplies by a weight per cubic yard that you can change to match your supplier's figure.</p>
<div class="formula">Cubic feet      = length (ft) × width (ft) × depth (in) ÷ 12
Cubic yards     = cubic feet ÷ 27
Yards to order  = cubic yards × (1 + extra %)
Weight (tons)   = yards to order × tons per cubic yard
Bags            = yards to order × 27 ÷ bag size (cu ft), rounded up</div>

<h2>Example: topsoil for a new lawn</h2>
<p>A 20 ft × 10 ft area needs 6 inches of topsoil. That is 20 × 10 × 6 ÷ 12 = 100 cubic feet, or 3.70 cubic yards. With 10% extra for settling, order about <strong>4.07 cubic yards</strong>. At 1.1 tons per yard the load weighs roughly 4.5 tons. In 0.75 cubic foot bags you would need 147 bags, which shows why bulk delivery is usually cheaper and easier for anything over a cubic yard or two.</p>

<h2>Why the weight is only an estimate</h2>
<p>There is no single weight for a cubic yard of dirt. Published estimates for dry, loose soil run from well under a ton to around 1.3 tons per yard, and wet or compacted soil weighs considerably more. The main reasons:</p>
<ul>
<li><strong>Moisture.</strong> Water is heavy. Soil delivered after rain can weigh far more than the same soil in dry weather.</li>
<li><strong>Composition.</strong> Sandy soil, clay, loam and compost-rich blends all have different densities. Garden mixes with compost are lighter than plain topsoil.</li>
<li><strong>Compaction.</strong> Loose soil in a truck weighs less per yard than the same soil after it has been rolled or tamped.</li>
</ul>
<p>That is why the weight field is editable. Before you collect soil in a pickup or trailer, ask the supplier for the weight per yard of the exact product, and compare it with your vehicle's payload. Overloading is a common and dangerous mistake.</p>

<h2>Topsoil, fill dirt and garden soil</h2>
<ul>
<li><strong>Fill dirt</strong> is subsoil with little organic matter. It is used to raise grade, fill holes and build up areas under patios or foundations, where it can be compacted and will not decompose and sink.</li>
<li><strong>Topsoil</strong> is the upper, darker layer with organic matter. It is used for lawns and beds. Screened topsoil has stones and clods removed.</li>
<li><strong>Garden soil or raised-bed mix</strong> is topsoil blended with compost or other amendments for planting.</li>
</ul>
<p>A common approach for low spots is fill dirt for the bulk of the depth and a few inches of topsoil on top for planting.</p>

<h2>Topdressing a lawn</h2>
<p>Topdressing spreads a thin layer of compost, topsoil or sand over an existing lawn, so depths are a fraction of an inch rather than several inches. The Minnesota Pollution Control Agency recommends 1/8 to 1/4 inch of compost on established lawns, and Oregon State University Extension suggests 1/4 to 1/2 inch when overseeding an existing lawn. A thicker layer can smother the grass.</p>
<div class="table-scroll"><table><thead><tr><th>Depth</th><th class="num">Square feet one yard covers</th><th class="num">Yards per 1,000 sq ft</th></tr></thead><tbody>
<tr><td>1/8 in</td><td class="num">2,592</td><td class="num">0.39</td></tr>
<tr><td>1/4 in</td><td class="num">1,296</td><td class="num">0.77</td></tr>
<tr><td>1/2 in</td><td class="num">648</td><td class="num">1.54</td></tr>
</tbody></table></div>
<p>To calculate topsoil needed for topdressing in the calculator, enter the depth as a decimal: 0.25 for 1/4 inch.</p>

<h2>How much extra to allow</h2>
<p>Loose soil settles as it is walked on, watered and rained on. If you will firm it down or want a finished level, allow 10% to 20% extra. For raised beds, many gardeners top up again after the first season as the soil settles and organic matter breaks down. If you are filling a deep hole, compact in layers of a few inches at a time rather than all at once.</p>

<h2>Limitations</h2>
<ul>
<li>Weight figures vary widely by soil type and moisture. Use your supplier's number when it matters.</li>
<li>For a slab or path made of other materials, use the general <a href="/cubic-yard-calculator">cubic yard calculator</a>.</li>
</ul>`,
  faqs: [
    { q: 'How much does a cubic yard of dirt weigh?', a: 'It varies with soil type and moisture. Dry, loose topsoil is often estimated at around 1 to 1.3 tons per cubic yard, and wet or compacted soil weighs more. Ask your supplier for the figure for their product.' },
    { q: 'How many bags of soil make a cubic yard?', a: 'A cubic yard is 27 cubic feet, so it takes 36 bags of 0.75 cubic feet, 27 bags of 1 cubic foot, or 18 bags of 1.5 cubic feet.' },
    { q: 'How much topsoil do I need for a new lawn?', a: 'Many lawn projects use 4 to 6 inches of topsoil. At 6 inches, one cubic yard covers 54 square feet.' },
    { q: 'What is the difference between fill dirt and topsoil?', a: 'Fill dirt is subsoil with little organic matter, used to raise grade or fill holes. Topsoil contains organic matter and is used for growing grass and plants.' },
  ],
  sources: [
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
    { name: 'Minnesota Pollution Control Agency: Using compost (fact sheet)', url: 'https://www.pca.state.mn.us/sites/default/files/h-hhw1-36.pdf' },
    { name: 'Oregon State University Extension: How to use compost in gardens and landscapes (EM 9308)', url: 'https://extension.oregonstate.edu/catalog/pub/em9308' },
    { name: 'USDA Natural Resources Conservation Service: Soil Health', url: 'https://www.nrcs.usda.gov/conservation-basics/natural-resource-concerns/soil/soil-health' },
  ],
};
