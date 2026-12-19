export default {
  slug: 'gravel-calculator',
  name: 'Gravel Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'gravel calculator',
  secondaryKeywords: ['stone calculator', 'rock calculator', 'crushed stone calculator', 'landscape rock calculator', 'how many tons of gravel do i need',
    'gravel driveway calculator', 'gravel calculator yards', 'cubic yard calculator gravel', 'yardage calculator gravel', 'gravel square footage calculator', 'gravel calculator square feet',
    'gravel square foot calculator', 'cubic yards to tons gravel calculator', 'gravel needed calculator', 'paver gravel calculator', 'gravel calculator for pavers', 'patio gravel calculator',
    'gravel landscape calculator', 'cubic feet calculator for gravel', 'volume of gravel calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Tons and cubic yards of crushed stone, gravel or landscape rock for a driveway, path, patio base or garden bed.',
  title: 'Gravel Calculator: Tons and Yards of Gravel, Rock or Stone',
  description: 'Free gravel calculator. Estimate tons and cubic yards of gravel, crushed stone or landscape rock for a driveway, patio or path, with cost per ton.',
  h1: 'Gravel Calculator',
  lede: 'Estimate how much gravel, crushed stone or landscape rock to order. Enter the area and depth; the calculator gives tons and cubic yards, using a weight per cubic foot you can match to your supplier’s product.',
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
  <p class="big-label">Gravel needed</p>
  <p class="big" id="st-out">—</p>
  <dl class="kv" id="st-kv"></dl>
</section>`,
  content: `
<h2>How to calculate tons of gravel</h2>
<p>Quarries and landscape yards usually sell crushed stone, gravel and rock by the ton, but you measure a project by area and depth. To convert, work out the volume, then multiply by the weight of the material per cubic foot.</p>
<div class="formula">Cubic feet = length (ft) × width (ft) × depth (in) ÷ 12 × (1 + extra %)
Tons       = cubic feet × weight (lb/ft³) ÷ 2,000
Cubic yards = cubic feet ÷ 27</div>
<p>The default weight is 139 lb per cubic foot, the value for compacted aggregate base in the Federal Highway Administration's estimating table. It is a good starting point for a driveway or patio base that will be compacted. Loose decorative rock, pea gravel and river rock weigh different amounts, and wet stone weighs more than dry. Ask your supplier for the weight of their product and enter it.</p>

<h2>Gravel driveway calculator example</h2>
<p>An area 20 ft × 10 ft, 4 inches deep, is 66.7 cubic feet, or 73.3 cubic feet with 10% extra. At 139 lb per cubic foot that is about 10,190 lb, or <strong>5.1 tons</strong> (2.7 cubic yards). Without the extra it would be 4.6 tons. If your supplier quotes a lighter material, the tonnage falls in proportion.</p>

<h2>Gravel calculator by square footage</h2>
<p>If you know the area in square feet rather than the length and width, multiply it by the depth in inches and divide by 12 to get cubic feet. The table gives quick figures per 100 square feet at the default 139 lb per cubic foot, before any extra for waste.</p>
<div class="table-scroll"><table><thead><tr><th>Depth</th><th class="num">Cubic yards per 100 sq ft</th><th class="num">Tons per 100 sq ft</th><th class="num">Square feet per ton</th></tr></thead><tbody>
<tr><td>2 in</td><td class="num">0.62</td><td class="num">1.16</td><td class="num">86</td></tr>
<tr><td>3 in</td><td class="num">0.93</td><td class="num">1.74</td><td class="num">58</td></tr>
<tr><td>4 in</td><td class="num">1.23</td><td class="num">2.32</td><td class="num">43</td></tr>
<tr><td>6 in</td><td class="num">1.85</td><td class="num">3.48</td><td class="num">29</td></tr>
</tbody></table></div>
<p>For a 600 square foot area at 3 inches, that is 6 × 1.74 = about 10.4 tons, or 5.6 cubic yards.</p>

<h2>Cubic yards to tons of gravel</h2>
<p>One cubic yard is 27 cubic feet, so its weight is 27 × the weight per cubic foot. Tons per yard therefore depend entirely on the product. Use the row closest to your supplier's figure:</p>
<div class="table-scroll"><table><thead><tr><th>Weight per cubic foot</th><th class="num">Tons per cubic yard</th></tr></thead><tbody>
<tr><td>100 lb</td><td class="num">1.35</td></tr>
<tr><td>110 lb</td><td class="num">1.49</td></tr>
<tr><td>120 lb</td><td class="num">1.62</td></tr>
<tr><td>130 lb</td><td class="num">1.76</td></tr>
<tr><td>139 lb (FHWA compacted aggregate base)</td><td class="num">1.88</td></tr>
</tbody></table></div>
<p>Going the other way, divide tons by the tons per yard. For volume only, the <a href="/cubic-yard-calculator">cubic yard calculator</a> works for any material.</p>

<h2>Gravel for pavers and patios</h2>
<p>Pavers sit on a layer of compacted crushed-stone base topped with a thin bedding layer. The Concrete Masonry and Hardscapes Association recommends a minimum compacted base of <strong>4 inches for walkways and patios</strong> and <strong>6 inches for residential driveways</strong>, in ideal conditions. Weak or wet soils and cold climates call for more. The bedding layer on top is about 1 inch thick in industry tolerance guides.</p>
<p>Example: a 12 × 12 ft paver patio with a 4 inch base is 48 cubic feet, or 52.8 with 10% extra. At 139 lb per cubic foot that is about <strong>3.7 tons</strong> (2 cubic yards) of base gravel. Many installers also run the base past the edge of the pavers, which adds to the total, so measure the base area, not just the paver area.</p>

<p>Thinking of a poured patio instead of pavers? The <a href="/concrete-slab-cost-calculator">concrete slab cost calculator</a> works out the cubic yards and bags of concrete and compares ready-mix with bagged prices.</p>

<h2>Typical depths</h2>
<ul>
<li><strong>Decorative rock in beds:</strong> often 2 to 3 inches, over landscape fabric.</li>
<li><strong>Walkways and paths:</strong> often 3 to 4 inches of compacted gravel.</li>
<li><strong>Driveways:</strong> usually built in layers, with a thicker base of larger crushed stone and a top layer of smaller stone. Total depths of several inches or more are common, depending on soil and traffic.</li>
<li><strong>Patio or paver base:</strong> at least 4 inches of compacted base for patios and 6 inches for residential driveways, per the Concrete Masonry and Hardscapes Association; more on weak soil.</li>
</ul>
<p>These are general ranges, not specifications. For driveways and anything that carries vehicles, follow a contractor's or engineer's design for your soil.</p>

<h2>Stone, rock and gravel: what is the difference?</h2>
<p>Suppliers use the words loosely. <strong>Crushed stone</strong> is quarried rock broken into angular pieces, which lock together when compacted, so it is used for bases and driveways. <strong>Gravel</strong> often means naturally rounded stone, such as pea gravel or river rock, which looks good but shifts underfoot. <strong>Landscape rock</strong> is a general term for decorative stone. The calculation is the same for all of them; only the weight per cubic foot changes.</p>

<h2>Ordering tips</h2>
<ul>
<li>Ask whether the price is per ton or per cubic yard, and whether delivery is extra.</li>
<li>Check the weight against your vehicle's payload before collecting it yourself. A single cubic yard of stone can weigh well over a ton.</li>
<li>For mulch, use the <a href="/mulch-calculator">mulch calculator</a>; for soil, the <a href="/dirt-calculator">dirt calculator</a>.</li>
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
    { q: 'How much gravel do I need for a paver patio?', a: 'For a patio, at least 4 inches of compacted base under the pavers (6 inches for a residential driveway), per the Concrete Masonry and Hardscapes Association. A 12 × 12 ft patio at 4 inches needs about 3.7 tons with 10% extra.' },
    { q: 'Is stone sold by the ton or the yard?', a: 'Both are common. Quarries usually sell by the ton; some landscape yards sell by the cubic yard. Ask which before comparing prices.' },
  ],
  sources: [
    { name: 'FHWA Central Federal Lands: Application Rates and Weights for Estimating Purposes', url: 'https://highways.dot.gov/sites/fhwa.dot.gov/files/docs/federal-lands/design/tools-cfl/27706/estimatingtable.pdf' },
    { name: 'Concrete Masonry and Hardscapes Association: Proper concrete paver base and depth', url: 'https://www.cmha.org/news-and-insights/proper-concrete-paver-base-and-depth-what-to-know-and-why-it-matters/' },
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
  ],
};
