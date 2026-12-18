export default {
  slug: 'cubic-yard-calculator',
  name: 'Cubic Yard Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'cubic yard calculator',
  secondaryKeywords: ['cubic yards calculator', 'how many cubic yards do i need', 'cubic feet to cubic yards', 'yardage calculator', 'cubic yardage calculator', 'calculator for yards', 'online cubic yard calculator', 'volume calculator cubic yards', 'square yard to cubic yard calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Cubic yards for any rectangular or round area: mulch, gravel, soil, sand or concrete, with cubic feet and meters too.',
  title: 'Cubic Yard Calculator: Yards of Mulch, Gravel or Soil',
  description: 'Free cubic yard calculator. Enter length, width and depth to get cubic yards, cubic feet and cubic meters for mulch, gravel, soil, sand or concrete.',
  h1: 'Cubic Yard Calculator',
  lede: 'Work out how many cubic yards of material fill a bed, slab, path or round area. Enter the size in feet and the depth in inches; the calculator gives cubic yards, cubic feet and cubic meters, plus an order quantity with 10% extra.',
  script: '/assets/js/ui/cubic-yard.js',
  related: ['mulch-calculator', 'gravel-calculator', 'dirt-calculator'],
  calculator: `
<form class="panel" id="cy-form" novalidate aria-labelledby="cy-in">
  <h2 id="cy-in">Area and depth</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">Shape</legend>
    <div class="seg"><label><input type="radio" name="cy-shape" value="rect" checked><span>Rectangle or square</span></label><label><input type="radio" name="cy-shape" value="circle"><span>Circle</span></label></div></fieldset>
  <div class="row2" data-shape="rect">
    <div class="field"><label for="cy-len">Length</label><div class="affix post"><input id="cy-len" type="number" inputmode="decimal" min="0" step="0.1" value="12"><span class="suf">ft</span></div></div>
    <div class="field"><label for="cy-wid">Width</label><div class="affix post"><input id="cy-wid" type="number" inputmode="decimal" min="0" step="0.1" value="10"><span class="suf">ft</span></div></div>
  </div>
  <div class="field" data-shape="circle" hidden><label for="cy-dia">Diameter</label><div class="affix post"><input id="cy-dia" type="number" inputmode="decimal" min="0" step="0.1" value="8"><span class="suf">ft</span></div></div>
  <div class="row3">
    <div class="field"><label for="cy-depth">Depth</label><div class="affix post"><input id="cy-depth" type="number" inputmode="decimal" min="0" step="0.25" value="3"><span class="suf">in</span></div></div>
    <div class="field"><label for="cy-qty">How many areas</label><input id="cy-qty" type="number" inputmode="numeric" min="1" step="1" value="1"></div>
    <div class="field"><label for="cy-price">Price per yard <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="cy-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 45"></div></div>
  </div>
  <p class="error" id="cy-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="cy-res">
  <h2 id="cy-res">Result</h2>
  <p class="big-label">Volume</p>
  <p class="big" id="cy-out">—</p>
  <dl class="kv" id="cy-kv"></dl>
</section>`,
  content: `
<h2>How to calculate cubic yards</h2>
<p>A cubic yard is a cube 3 feet long, 3 feet wide and 3 feet high, so it holds <strong>27 cubic feet</strong>. Landscape and building suppliers sell bulk mulch, gravel, topsoil, sand and ready-mix concrete by the cubic yard, often just called a "yard". To find how many you need, work out the volume of the space in cubic feet and divide by 27.</p>
<div class="formula">Rectangle:  cubic feet = length (ft) × width (ft) × depth (in) ÷ 12
Circle:     cubic feet = 3.1416 × (diameter ÷ 2)² × depth (in) ÷ 12
Cubic yards = cubic feet ÷ 27
Cubic meters = cubic yards × 0.7646</div>
<p>Depth is entered in inches because that is how most projects are specified, for example "3 inches of mulch" or "4 inches of gravel". Dividing by 12 turns inches into feet before the volume is calculated.</p>

<h2>Worked examples</h2>
<ul>
<li><strong>Mulch bed:</strong> 12 ft × 10 ft at 3 inches deep is 12 × 10 × 3 ÷ 12 = 30 cubic feet, or 30 ÷ 27 = <strong>1.11 cubic yards</strong>.</li>
<li><strong>Round tree ring:</strong> an 8 ft circle at 4 inches deep is 3.1416 × 4² × 4 ÷ 12 = 16.76 cubic feet, or <strong>0.62 cubic yards</strong>.</li>
<li><strong>Gravel path:</strong> 40 ft × 3 ft at 4 inches deep is 40 cubic feet, or <strong>1.48 cubic yards</strong>.</li>
<li><strong>Concrete slab:</strong> 10 ft × 10 ft at 4 inches deep is 33.3 cubic feet, or <strong>1.23 cubic yards</strong>.</li>
</ul>

<h2>Cubic yardage for mulch, gravel and soil</h2>
<p>This online cubic yard calculator gives the volume for any bulk material. For mulch, the <a href="/mulch-calculator">mulch calculator</a> also counts bags and handles tree rings and top-ups. Gravel and stone are often sold by the ton, so the <a href="/gravel-calculator">gravel calculator</a> converts yards to tons, and the <a href="/dirt-calculator">dirt calculator</a> does the same for topsoil and fill.</p>

<h2>Square yards to cubic yards</h2>
<p>A square yard measures area (3 ft × 3 ft, or 9 square feet); a cubic yard measures volume. You can't convert one into the other without a depth. Multiply square yards by the depth in yards, or use: cubic yards = square yards × depth (in) ÷ 36. For example, 20 square yards at 4 inches deep is 20 × 4 ÷ 36 = 2.22 cubic yards. With the calculator, enter the area's length and width in feet instead.</p>

<h2>How much extra to order</h2>
<p>The calculator also shows the volume plus 10%. A margin like that covers uneven ground, material that settles or compacts, and spillage. Loose materials such as mulch and soil settle after they are spread and watered, and gravel compacts under traffic. For concrete, running short in the middle of a pour is costly, so contractors usually order extra. Ask your supplier how they round deliveries: many sell in half or quarter yards and charge a short-load fee on small orders.</p>

<h2>Common depths</h2>
<div class="table-scroll"><table><thead><tr><th>Project</th><th>Typical depth</th><th class="num">Square feet one yard covers</th></tr></thead><tbody>
<tr><td>Mulch top-up</td><td>2 in</td><td class="num">162</td></tr>
<tr><td>New mulch bed</td><td>3 in</td><td class="num">108</td></tr>
<tr><td>Gravel path or patio base</td><td>4 in</td><td class="num">81</td></tr>
<tr><td>Topsoil for a new lawn</td><td>6 in</td><td class="num">54</td></tr>
</tbody></table></div>
<p>The coverage column is simply 324 ÷ depth in inches, because one cubic yard spread 1 inch deep covers 324 square feet. Check the depth your product or plan calls for. Manufacturers and local codes sometimes recommend different figures.</p>

<h2>Measuring irregular areas</h2>
<p>Break an irregular area into rectangles and circles, calculate each one, then add them up. For a curved bed, measure the longest length and the average width. If depth varies, measure it in several places and use the average. A sketch on paper with each measurement written in saves mistakes when you are standing at the supplier's counter.</p>

<h2>From yards to weight</h2>
<p>A cubic yard measures volume, not weight. The same yard of material weighs very different amounts depending on what it is and how wet it is: mulch is light, while gravel and wet soil are heavy. If you are collecting material in a pickup or trailer, ask the supplier for the weight per yard of the exact product and check it against your vehicle's payload rating. For soil and fill, our <a href="/dirt-calculator">dirt calculator</a> adds an editable weight estimate, and for paving the <a href="/asphalt-calculator">asphalt calculator</a> works in tons.</p>

<h2>Limitations</h2>
<ul>
<li>This calculates geometric volume. Real needs depend on compaction, settling and the surface underneath.</li>
<li>Suppliers may measure loose material differently from compacted material. Confirm how your product is sold.</li>
</ul>`,
  faqs: [
    { q: 'How many cubic feet are in a cubic yard?', a: '27. A cubic yard is 3 ft × 3 ft × 3 ft.' },
    { q: 'How do I calculate cubic yards?', a: 'Multiply length (ft) by width (ft) by depth (in), divide by 12 to get cubic feet, then divide by 27 to get cubic yards.' },
    { q: 'How many square feet does a cubic yard cover?', a: 'Divide 324 by the depth in inches. At 3 inches deep, one cubic yard covers 108 square feet; at 4 inches, 81 square feet.' },
    { q: 'How many cubic yards do I need for a 10 × 10 slab, 4 inches thick?', a: 'About 1.23 cubic yards: 10 × 10 × 4 ÷ 12 = 33.3 cubic feet, and 33.3 ÷ 27 = 1.23.' },
    { q: 'How much extra should I order?', a: 'Around 5% to 10% is common, to cover uneven ground, settling and spillage. Ask your supplier how they round delivery amounts.' },
  ],
  sources: [
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
  ],
};
