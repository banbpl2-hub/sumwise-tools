export default {
  slug: 'stone-calculator',
  name: 'Stone Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'stone calculator',
  secondaryKeywords: ['rock calculator', 'gravel calculator', 'crushed stone calculator', 'landscape rock calculator', 'how many tons of gravel do i need'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Tons and cubic yards of crushed stone, gravel or landscape rock for a driveway, path, patio base or garden bed.',
  title: 'Stone Calculator: Tons of Gravel, Rock or Crushed Stone',
  description: 'Free stone calculator. Estimate tons and cubic yards of crushed stone, gravel or landscape rock from area and depth, with cost per ton.',
  h1: 'Stone Calculator',
  lede: 'Estimate how much crushed stone, gravel or landscape rock to order. Enter the area and depth; the calculator gives tons and cubic yards, using a weight per cubic foot you can match to your supplier’s product.',
  script: '/assets/js/ui/stone.js',
  related: ['cubic-yard-calculator', 'concrete-slab-cost-calculator', 'asphalt-calculator'],
  calculator: `
<form class="panel" id="st-form" novalidate aria-labelledby="st-h">
  <h2 id="st-h">Area and depth</h2>
  <div class="row3">
    <div class="field"><label for="st-len">Length</label><div class="affix post"><input id="st-len" type="number" inputmode="decimal" min="0" step="0.5" value="20"><span class="suf">ft</span></div></div>
    <div class="field"><label for="st-wid">Width</label><div class="affix post"><input id="st-wid" type="number" inputmode="decimal" min="0" step="0.5" value="10"><span class="suf">ft</span></div></div>
    <div class="field"><label for="st-depth">Depth</label><div class="affix post"><input id="st-depth" type="number" inputmode="decimal" min="0" step="0.5" value="4"><span class="suf">in</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="st-mat">Material</label><select id="st-mat"><option value="139">Compacted aggregate base (139 lb/ft³, FHWA)</option><option value="">Custom (enter weight)</option></select></div>
    <div class="field"><label for="st-dens">Weight per cubic foot</label><div class="affix post"><input id="st-dens" type="number" inputmode="decimal" min="40" max="200" step="1" value="139"><span class="suf">lb/ft³</span></div><span class="hint">Use your supplier’s figure for their product</span></div>
  </div>
  <div class="row2">
    <div class="field"><label for="st-extra">Extra for waste and settling</label><div class="affix post"><input id="st-extra" type="number" inputmode="decimal" min="0" max="50" step="1" value="10"><span class="suf">%</span></div></div>
    <div class="field"><label for="st-price">Price per ton <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="st-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 45"></div></div>
  </div>
  <p class="error" id="st-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="st-res">
  <h2 id="st-res">Result</h2>
  <p class="big-label">Stone needed</p>
  <p class="big" id="st-out">—</p>
  <dl class="kv" id="st-kv"></dl>
</section>`,
  content: `
<h2>How to calculate tons of stone</h2>
<p>Quarries and landscape yards usually sell crushed stone, gravel and rock by the ton, but you measure a project by area and depth. To convert, work out the volume, then multiply by the weight of the material per cubic foot.</p>
<div class="formula">Cubic feet = length (ft) × width (ft) × depth (in) ÷ 12 × (1 + extra %)
Tons       = cubic feet × weight (lb/ft³) ÷ 2,000
Cubic yards = cubic feet ÷ 27</div>
<p>The default weight is 139 lb per cubic foot, the value for compacted aggregate base in the Federal Highway Administration's estimating table. It is a good starting point for a driveway or patio base that will be compacted. Loose decorative rock, pea gravel and river rock weigh different amounts, and wet stone weighs more than dry. Ask your supplier for the weight of their product and enter it.</p>

<h2>Example: a gravel driveway extension</h2>
<p>An area 20 ft × 10 ft, 4 inches deep, is 66.7 cubic feet, or 73.3 cubic feet with 10% extra. At 139 lb per cubic foot that is about 10,190 lb, or <strong>5.1 tons</strong> (2.7 cubic yards). Without the extra it would be 4.6 tons. If your supplier quotes a lighter material, the tonnage falls in proportion.</p>

<h2>Typical depths</h2>
<ul>
<li><strong>Decorative rock in beds:</strong> often 2 to 3 inches, over landscape fabric.</li>
<li><strong>Walkways and paths:</strong> often 3 to 4 inches of compacted gravel.</li>
<li><strong>Driveways:</strong> usually built in layers, with a thicker base of larger crushed stone and a top layer of smaller stone. Total depths of several inches or more are common, depending on soil and traffic.</li>
<li><strong>Patio or paver base:</strong> follow the paver manufacturer's guide; base depth depends on use and soil.</li>
</ul>
<p>These are general ranges, not specifications. For driveways and anything that carries vehicles, follow a contractor's or engineer's design for your soil.</p>

<h2>Stone, rock and gravel: what is the difference?</h2>
<p>Suppliers use the words loosely. <strong>Crushed stone</strong> is quarried rock broken into angular pieces, which lock together when compacted, so it is used for bases and driveways. <strong>Gravel</strong> often means naturally rounded stone, such as pea gravel or river rock, which looks good but shifts underfoot. <strong>Landscape rock</strong> is a general term for decorative stone. The calculation is the same for all of them; only the weight per cubic foot changes.</p>

<h2>Ordering tips</h2>
<ul>
<li>Ask whether the price is per ton or per cubic yard, and whether delivery is extra.</li>
<li>Check the weight against your vehicle's payload before collecting it yourself. A single cubic yard of stone can weigh well over a ton.</li>
<li>For volume-only materials such as mulch, use the <a href="/cubic-yard-calculator">cubic yard calculator</a>.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>Stone weight varies by rock type, size, moisture and compaction. Use your supplier's figure when it matters.</li>
<li>This estimates quantity only. It is not a pavement or drainage design.</li>
</ul>`,
  faqs: [
    { q: 'How many tons of gravel do I need?', a: 'Multiply length by width (feet) by depth (inches), divide by 12 for cubic feet, multiply by the stone’s weight per cubic foot, and divide by 2,000.' },
    { q: 'How much does a cubic yard of crushed stone weigh?', a: 'It depends on the stone and how compacted it is. At the FHWA estimating value of 139 lb per cubic foot for compacted aggregate base, a cubic yard weighs about 3,750 lb, or 1.9 tons.' },
    { q: 'How many square feet does a ton of stone cover?', a: 'At 139 lb per cubic foot and 4 inches deep, one ton covers about 43 square feet. Lighter or loose materials cover more.' },
    { q: 'Is stone sold by the ton or the yard?', a: 'Both are common. Quarries usually sell by the ton; some landscape yards sell by the cubic yard. Ask which before comparing prices.' },
  ],
  sources: [
    { name: 'FHWA Central Federal Lands: Application Rates and Weights for Estimating Purposes', url: 'https://highways.dot.gov/sites/fhwa.dot.gov/files/docs/federal-lands/design/tools-cfl/27706/estimatingtable.pdf' },
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
  ],
};
