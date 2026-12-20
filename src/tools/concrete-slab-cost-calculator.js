export default {
  slug: 'concrete-slab-cost-calculator',
  name: 'Concrete Slab Cost Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'concrete slab cost calculator',
  secondaryKeywords: ['concrete slab calculator', 'concrete cost calculator', 'how much concrete do i need for a slab', 'bags of concrete calculator', 'concrete patio cost calculator', 'estimate cost of concrete slab', 'quikrete concrete calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-20',
  blurb: 'Concrete volume, bag count and cost for a slab, comparing ready-mix by the yard with bagged mix.',
  title: 'Concrete Slab Cost Calculator: Yards, Bags and Price',
  description: 'Free concrete slab cost calculator. Work out cubic yards and bags of concrete for a slab, then compare ready-mix and bagged costs at your local prices.',
  h1: 'Concrete Slab Cost Calculator',
  lede: 'Estimate the concrete and cost for a patio, shed base, driveway or garage slab. Enter the size and thickness, then your local prices; the calculator compares ready-mix by the cubic yard with bagged concrete.',
  script: '/assets/js/ui/concrete-slab.js',
  related: ['cubic-yard-calculator', 'gravel-calculator', 'roof-pitch-calculator'],
  calculator: `
<form class="panel" id="cs-form" novalidate aria-labelledby="cs-h">
  <h2 id="cs-h">Slab size</h2>
  <div class="row3">
    <div class="field"><label for="cs-len">Length</label><div class="affix post"><input id="cs-len" type="number" inputmode="decimal" min="0" step="0.5" value="10"><span class="suf">ft</span></div></div>
    <div class="field"><label for="cs-wid">Width</label><div class="affix post"><input id="cs-wid" type="number" inputmode="decimal" min="0" step="0.5" value="10"><span class="suf">ft</span></div></div>
    <div class="field"><label for="cs-thick">Thickness</label><div class="affix post"><input id="cs-thick" type="number" inputmode="decimal" min="0" max="24" step="0.5" value="4"><span class="suf">in</span></div></div>
  </div>
  <div class="field" style="max-width:260px"><label for="cs-waste">Extra for waste</label><div class="affix post"><input id="cs-waste" type="number" inputmode="decimal" min="0" max="50" step="1" value="10"><span class="suf">%</span></div></div>
  <h3>Your local prices <span class="muted">(optional)</span></h3>
  <div class="row2">
    <div class="field"><label for="cs-py">Ready-mix price per cubic yard</label><div class="affix"><span class="pre">$</span><input id="cs-py" type="number" inputmode="decimal" min="0" step="1" placeholder="from your supplier"></div></div>
    <div class="field"><label for="cs-ex">Other costs per sq ft</label><div class="affix"><span class="pre">$</span><input id="cs-ex" type="number" inputmode="decimal" min="0" step="0.05" placeholder="e.g. labor, rebar, base"></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="cs-bag">Bag size</label><select id="cs-bag"><option value="80" selected>80 lb (0.60 ft³)</option><option value="60">60 lb (0.45 ft³)</option><option value="50">50 lb (0.375 ft³)</option><option value="40">40 lb (0.30 ft³)</option></select></div>
    <div class="field"><label for="cs-pb">Price per bag</label><div class="affix"><span class="pre">$</span><input id="cs-pb" type="number" inputmode="decimal" min="0" step="0.01" placeholder="from your store"></div></div>
  </div>
  <p class="error" id="cs-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="cs-res">
  <h2 id="cs-res">Result</h2>
  <p class="big-label" id="cs-lbl">Concrete needed</p>
  <p class="big" id="cs-out">—</p>
  <dl class="kv" id="cs-kv"></dl>
</section>`,
  content: `
<h2>How to estimate the cost of a concrete slab</h2>
<p>Every concrete estimate starts with volume. Multiply length by width by thickness, convert to cubic yards, and add a margin for waste, uneven ground and spillage. Then price it the way you will buy it: ready-mix concrete delivered by truck and priced per cubic yard, or bagged concrete mix that you mix yourself.</p>
<div class="formula">Cubic feet  = length (ft) × width (ft) × thickness (in) ÷ 12 × (1 + waste %)
Cubic yards = cubic feet ÷ 27
Bags        = cubic feet ÷ bag yield, rounded up
              (80 lb ≈ 0.60 ft³, 60 lb ≈ 0.45 ft³, 50 lb ≈ 0.375 ft³, 40 lb ≈ 0.30 ft³)
Cost        = cubic yards × ready-mix price  (or bags × bag price)
            + other costs per sq ft × area</div>
<p>The bag yields are the figures Quikrete publishes for its standard concrete mix, so the bag count works as a Quikrete concrete calculator too. Other brands are similar, but check the bag. An 80 lb bag yielding 0.60 cubic feet means 45 bags make one cubic yard.</p>

<h2>Example: a 10 × 10 patio</h2>
<p>A 10 ft × 10 ft slab, 4 inches thick, is 33.3 cubic feet. With 10% waste that is 36.7 cubic feet, or <strong>1.36 cubic yards</strong>, or 62 bags of 80 lb mix. That many bags weighs nearly 5,000 pounds and means a lot of mixing by hand, so for slabs this size many people compare a ready-mix delivery, including any short-load fee, against the bag price before deciding.</p>

<h2>What else goes into the cost</h2>
<p>Concrete is only part of a slab's cost. Use the "other costs per sq ft" field for everything else, from quotes or receipts:</p>
<ul>
<li><strong>Site preparation:</strong> excavation, grading and a compacted gravel base. See the <a href="/gravel-calculator">gravel calculator</a> for base material.</li>
<li><strong>Forms and reinforcement:</strong> lumber or metal forms, rebar or welded wire mesh, chairs and vapor barrier.</li>
<li><strong>Labor and equipment:</strong> finishing, a pump truck for hard-to-reach pours, and saw-cutting control joints.</li>
<li><strong>Permits and extras:</strong> some slabs need a permit or inspection; decorative finishes and sealers add cost.</li>
</ul>
<p>We do not publish national average prices for concrete or labor, because they vary widely by region, season and job size, and an out-of-date average can be badly wrong. Get two or three local quotes and enter them here to compare.</p>

<h2>Common slab thicknesses</h2>
<p>Patios and walkways are commonly 4 inches thick; driveways and garage floors that carry vehicles are often thicker, and heavy loads need more. Thickness, reinforcement and base should follow your local building code or a contractor's design, especially where vehicles or structures will sit on the slab.</p>

<h2>Limitations</h2>
<ul>
<li>This is a quantity and cost estimate, not a structural design.</li>
<li>Results depend on your prices. Defaults for prices are left blank on purpose.</li>
</ul>`,
  faqs: [
    { q: 'How much concrete do I need for a 10 × 10 slab?', a: 'At 4 inches thick, 33.3 cubic feet or 1.23 cubic yards. With 10% extra, about 1.36 cubic yards, or 62 bags of 80 lb mix.' },
    { q: 'How many bags of concrete make a yard?', a: 'About 45 bags of 80 lb mix (0.60 cubic feet each), or 60 bags of 60 lb mix (0.45 cubic feet each).' },
    { q: 'Is ready-mix or bagged concrete cheaper?', a: 'It depends on your local prices and the size of the job. Bags avoid delivery and short-load fees on small jobs; ready-mix saves heavy labor on larger slabs. Enter both prices to compare.' },
    { q: 'How thick should a concrete slab be?', a: 'Patios and walkways are commonly 4 inches. Slabs that carry vehicles or structures often need more, plus reinforcement. Follow local code or a contractor’s design.' },
  ],
  sources: [
    { name: 'QUIKRETE Concrete Mix (No. 1101) Data Sheet: bag yields', url: 'https://www.quikrete.com/PDFs/DATA_SHEET-Concrete%20Mix%201101.pdf' },
    { name: 'Portland Cement Association: Concrete Basics', url: 'https://www.cement.org/' },
  ],
};
