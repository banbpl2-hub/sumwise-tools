export default {
  slug: 'asphalt-calculator',
  name: 'Asphalt Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'asphalt calculator',
  secondaryKeywords: ['asphalt tonnage calculator', 'how many tons of asphalt do i need', 'hot mix asphalt calculator', 'asphalt driveway calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Tons of hot mix asphalt for a driveway, path or parking area from its size, thickness and mix density.',
  title: 'Asphalt Calculator: Tons of Hot Mix for a Driveway or Lot',
  description: 'Free asphalt calculator. Estimate tons of hot mix asphalt from length, width and compacted thickness, using 145 lb per cubic foot or your plant’s own density.',
  h1: 'Asphalt Calculator',
  lede: 'Estimate how many tons of hot mix asphalt you need for a driveway, path or parking area. Enter the area and compacted thickness; the calculator uses 145 lb per cubic foot, a common estimating density, which you can change to your supplier’s figure.',
  script: '/assets/js/ui/asphalt.js',
  related: ['bitumen-calculator', 'cubic-yard-calculator', 'dirt-calculator'],
  calculator: `
<form class="panel" id="as-form" novalidate aria-labelledby="as-in">
  <h2 id="as-in">Paving area</h2>
  <div class="row3">
    <div class="field"><label for="as-len">Length</label><div class="affix post"><input id="as-len" type="number" inputmode="decimal" min="0" step="0.5" value="40"><span class="suf">ft</span></div></div>
    <div class="field"><label for="as-wid">Width</label><div class="affix post"><input id="as-wid" type="number" inputmode="decimal" min="0" step="0.5" value="12"><span class="suf">ft</span></div></div>
    <div class="field"><label for="as-thick">Compacted thickness</label><div class="affix post"><input id="as-thick" type="number" inputmode="decimal" min="0" max="24" step="0.25" value="2"><span class="suf">in</span></div></div>
  </div>
  <div class="row3">
    <div class="field"><label for="as-dens">Mix density</label><div class="affix post"><input id="as-dens" type="number" inputmode="decimal" min="100" max="170" step="1" value="145"><span class="suf">lb/ft³</span></div><span class="hint">145 is a common estimating value</span></div>
    <div class="field"><label for="as-waste">Extra for waste</label><div class="affix post"><input id="as-waste" type="number" inputmode="decimal" min="0" max="50" step="1" value="0"><span class="suf">%</span></div></div>
    <div class="field"><label for="as-price">Price per ton <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="as-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 90"></div></div>
  </div>
  <p class="error" id="as-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="as-res">
  <h2 id="as-res">Result</h2>
  <p class="big-label">Hot mix asphalt</p>
  <p class="big" id="as-out">—</p>
  <dl class="kv" id="as-kv"></dl>
</section>`,
  content: `
<h2>How to calculate asphalt tonnage</h2>
<p>Hot mix asphalt (HMA) is ordered by weight, in tons, but a paving job is specified by area and thickness. To convert, find the compacted volume and multiply by the density of the mix.</p>
<div class="formula">Volume (ft³) = length (ft) × width (ft) × thickness (in) ÷ 12
Weight (lb)  = volume × density (lb/ft³)
Tons         = weight ÷ 2,000

Shortcut at 145 lb/ft³: about 110 lb per square yard per inch of thickness</div>
<p>The Federal Highway Administration's estimating table for federal lands projects lists hot asphalt mix at 2,325 kg/m³, which is 145.2 lb/ft³. That is why 145 is the default here. Actual mixes vary with aggregate and design, so if your plant gives you a density or a "spread rate" in pounds per square yard per inch, use it.</p>

<h2>Example: a two-car driveway</h2>
<p>A driveway 40 ft long and 12 ft wide, paved 2 inches thick after compaction, is 40 × 12 × 2 ÷ 12 = 80 cubic feet. At 145 lb per cubic foot that is 11,600 lb, or <strong>5.8 tons</strong>. The same driveway at 3 inches thick needs 8.7 tons. Small changes in thickness make a big difference on large areas, so measure carefully and agree on the compacted thickness with your contractor.</p>

<h2>Typical thicknesses</h2>
<p>Thickness depends on traffic, soil, climate and the base underneath, and should come from your contractor or engineer. As a rough guide, residential driveways are often paved with 2 to 3 inches of compacted asphalt over a well-compacted aggregate base, while parking lots and roads that carry trucks need thicker, multi-layer designs. A weak base cannot be fixed by adding asphalt on top: most early pavement failures start below the surface.</p>

<h2>Compacted vs loose thickness</h2>
<p>Asphalt is laid loose and then rolled. Rolling reduces its thickness, so crews spread more than the finished depth. Always calculate with the <strong>compacted</strong> thickness, because the density figure refers to compacted material. Using the loose thickness would overestimate tonnage.</p>

<h2>Ordering tips</h2>
<ul>
<li>Plants usually sell by the ton and deliver in truckloads. Ask about minimum loads and short-load charges for small jobs.</li>
<li>Add a small allowance for edges, uneven base and waste. Five percent is a common starting point. The waste field lets you include it.</li>
<li>Hot mix has to be placed and compacted while it is hot, so delivery timing matters as much as quantity.</li>
<li>For the bitumen binder within the mix, or for tack and prime coats, see our <a href="/bitumen-calculator">bitumen calculator</a>.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>This is a quantity estimate, not a pavement design. Thickness and mix type should come from a qualified contractor or engineer.</li>
<li>Density varies by mix. The default is an estimating figure, not a guarantee of what your plant supplies.</li>
</ul>`,
  faqs: [
    { q: 'How many tons of asphalt do I need?', a: 'Multiply length by width (feet) by compacted thickness (inches), divide by 12 for cubic feet, multiply by the mix density (about 145 lb/ft³), then divide by 2,000.' },
    { q: 'How much does a cubic yard of asphalt weigh?', a: 'At 145 lb per cubic foot, a cubic yard of compacted hot mix weighs about 3,915 lb, or roughly 1.96 tons.' },
    { q: 'How much asphalt per square yard per inch?', a: 'About 110 lb per square yard per inch of compacted thickness at 145 lb/ft³ (the calculator shows 108.75 lb at exactly 145).' },
    { q: 'How many square feet does a ton of asphalt cover?', a: 'At 145 lb/ft³, one ton covers about 166 square feet at 1 inch thick, 83 square feet at 2 inches and 55 square feet at 3 inches.' },
  ],
  sources: [
    { name: 'FHWA Central Federal Lands: Application Rates and Weights for Estimating Purposes', url: 'https://highways.dot.gov/sites/fhwa.dot.gov/files/docs/federal-lands/design/tools-cfl/27706/estimatingtable.pdf' },
    { name: 'Asphalt Institute', url: 'https://www.asphaltinstitute.org/' },
  ],
};
