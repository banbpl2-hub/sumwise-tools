export default {
  slug: 'tank-volume-calculator',
  name: 'Tank Volume Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'tank volume calculator',
  secondaryKeywords: ['tank capacity calculator', 'cylinder tank volume calculator', 'horizontal tank volume calculator', 'gallons in a tank calculator', 'oil tank gallons calculator'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-18',
  blurb: 'Gallons and liters in a vertical, horizontal, rectangular or capsule tank, full or filled to a measured depth.',
  title: 'Tank Volume Calculator: Gallons in Any Tank, Full or Partial',
  description: 'Free tank volume calculator. Find gallons, liters and cubic feet in vertical, horizontal, rectangular and capsule tanks, including partly filled tanks.',
  h1: 'Tank Volume Calculator',
  lede: 'Work out how much a tank holds, and how much is in it now. Choose the tank shape, enter its inside measurements and, if you like, the liquid depth from a dipstick reading. The calculator gives US gallons, liters and cubic feet.',
  script: '/assets/js/ui/tank-volume.js',
  related: ['pool-volume-calculator', 'cubic-yard-calculator', 'concrete-slab-cost-calculator'],
  calculator: `
<form class="panel" id="tv-form" novalidate aria-labelledby="tv-in">
  <h2 id="tv-in">Tank shape and size</h2>
  <div class="row2">
    <div class="field"><label for="tv-shape">Tank shape</label><select id="tv-shape">
      <option value="horizontal">Horizontal cylinder</option><option value="vertical">Vertical cylinder</option>
      <option value="rect">Rectangular</option><option value="capsule">Capsule (cylinder with rounded ends)</option></select></div>
    <div class="field"><label for="tv-unit">Measurements in</label><select id="tv-unit">
      <option value="in">Inches</option><option value="ft">Feet</option><option value="cm">Centimeters</option><option value="m">Meters</option></select></div>
  </div>
  <div class="row3">
    <div class="field" data-tv="horizontal vertical capsule"><label for="tv-d">Inside diameter</label><input id="tv-d" type="number" inputmode="decimal" min="0" step="0.1" value="48"></div>
    <div class="field" data-tv="horizontal rect capsule"><label for="tv-l" id="tv-l-label">Length</label><input id="tv-l" type="number" inputmode="decimal" min="0" step="0.1" value="72"></div>
    <div class="field" data-tv="rect"><label for="tv-w">Width</label><input id="tv-w" type="number" inputmode="decimal" min="0" step="0.1" value="24"></div>
    <div class="field" data-tv="vertical rect"><label for="tv-h">Height</label><input id="tv-h" type="number" inputmode="decimal" min="0" step="0.1" value="30"></div>
  </div>
  <div class="field" style="max-width:320px"><label for="tv-f">Liquid depth <span class="muted">(optional)</span></label><input id="tv-f" type="number" inputmode="decimal" min="0" step="0.1" placeholder="e.g. 12">
    <span class="hint">Measured straight down from the top of the liquid to the bottom of the tank, in the same unit.</span></div>
  <p class="error" id="tv-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="tv-res">
  <h2 id="tv-res">Tank volume</h2>
  <p class="big-label" id="tv-big-l">Total capacity</p>
  <p class="big" id="tv-out">—</p>
  <p class="muted small" id="tv-sub"></p>
  <dl class="kv" id="tv-kv"></dl>
</section>`,
  content: `
<h2>How to calculate tank volume</h2>
<p>Every tank volume calculation is the same idea: find the area of the tank's cross-section and multiply it by the length or height. The shape decides which area formula to use. The calculator works in cubic inches internally and then converts, using the legal definition of the US gallon: <strong>231 cubic inches</strong>. One liter is 61.024 cubic inches, and one cubic foot holds 7.48 US gallons.</p>
<div class="formula">Vertical cylinder:    V = π × r² × height
Horizontal cylinder:  V = π × r² × length
Rectangular tank:     V = length × width × height
Capsule:              V = π × r² × straight length + 4/3 × π × r³
Gallons = cubic inches ÷ 231          Liters = cubic inches × 0.016387</div>
<p>Use the <strong>inside</strong> dimensions. Steel tanks have thin walls, so outside measurements are usually close enough, but thick plastic or concrete tanks can hold noticeably less than their outside size suggests.</p>

<h2>Partly filled horizontal tanks</h2>
<p>For upright and rectangular tanks, the liquid volume is simply the full volume times the fraction of the height that is filled. A horizontal cylinder is different, because the tank is narrow at the bottom, widest at the middle and narrow again at the top. The first few inches hold very little, and the middle inches hold the most. The calculator uses the area of a circular segment:</p>
<div class="formula">Segment area = r² × arccos((r − h) ÷ r) − (r − h) × √(2rh − h²)
Liquid volume = segment area × length</div>
<p>Here <em>r</em> is the radius and <em>h</em> is the liquid depth. For capsule tanks, the rounded ends together form a sphere, and the liquid in them is a spherical cap: π × h² × (3r − h) ÷ 3.</p>

<h2>Worked examples</h2>
<ul>
<li><strong>Horizontal tank, 48 in diameter, 72 in long:</strong> π × 24² × 72 = 130,288 cubic inches, or <strong>564 gallons</strong> when full.</li>
<li><strong>The same tank with 12 inches of liquid:</strong> a quarter of the diameter, but only <strong>110 gallons</strong>, about 19.6% of capacity, because the bottom of a round tank is narrow.</li>
<li><strong>Half full by depth:</strong> 24 inches of liquid in the same tank is exactly half, 282 gallons, because the circle is symmetrical.</li>
<li><strong>Rectangular tank, 48 × 24 × 30 in:</strong> 34,560 cubic inches, or <strong>149.6 gallons</strong>.</li>
</ul>

<h2>Measuring a tank</h2>
<ul>
<li><strong>Diameter:</strong> measure across the widest point, or wrap a tape around the tank and divide the circumference by 3.1416.</li>
<li><strong>Length of a capsule tank:</strong> enter the straight, cylindrical section only. The calculator adds the rounded ends.</li>
<li><strong>Liquid depth:</strong> use a clean dipstick lowered straight down to the bottom at the center of the tank, and read the wet line. Keep the stick vertical: a tilted stick reads high.</li>
<li><strong>Heating oil tanks:</strong> many oil suppliers publish gauge charts for their standard tank sizes. If your tank's label gives a capacity, use the calculator to check a dipstick reading against it.</li>
</ul>

<h2>Nominal and usable capacity</h2>
<p>A tank's nominal size is often rounded, and the usable amount is less than the full geometric volume. Fuel and water tanks are not filled to the brim, to leave room for expansion, and the outlet usually sits above the very bottom, so a little liquid always remains. For fuel, follow the tank maker's and supplier's fill limits. For drinking water, rainwater or chemicals, follow the storage guidance that applies to the liquid.</p>

<h2>Limitations</h2>
<ul>
<li>Formulas assume a perfect geometric shape. Dished ends, sloped bottoms and internal fittings change the real volume.</li>
<li>Elliptical and oval tanks are not covered. Use the manufacturer's capacity chart for those.</li>
</ul>`,
  faqs: [
    { q: 'How many gallons are in a cubic foot?', a: 'About 7.48 US gallons. A US gallon is defined as 231 cubic inches, and a cubic foot is 1,728 cubic inches.' },
    { q: 'How do I find the volume of a cylinder tank?', a: 'Multiply π by the radius squared and by the length or height. Use inches and divide by 231 to get US gallons.' },
    { q: 'Why does my horizontal tank hold so little when the gauge reads a quarter?', a: 'In a round tank lying on its side, the bottom quarter of the depth holds only about 20% of the volume, because the tank is narrowest at the bottom.' },
    { q: 'How many gallons in a tank 48 inches in diameter and 72 inches long?', a: 'About 564 US gallons when completely full.' },
    { q: 'Should I measure inside or outside dimensions?', a: 'Inside. For thin steel tanks the difference is small, but for thick plastic or concrete tanks it can be significant.' },
  ],
  sources: [
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
  ],
};
