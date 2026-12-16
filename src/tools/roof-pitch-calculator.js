export default {
  slug: 'roof-pitch-calculator',
  name: 'Roof Pitch Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'roof pitch calculator',
  secondaryKeywords: ['roof pitch to degrees', 'roof slope calculator', 'roof angle calculator', 'roofing squares calculator', 'roof pitch multiplier'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Roof pitch as x/12, degrees and percent, the pitch multiplier, and roof area in squares from the house footprint.',
  title: 'Roof Pitch Calculator: Pitch, Angle and Roofing Squares',
  description: 'Free roof pitch calculator. Convert rise and run to pitch, degrees and percent slope, and estimate roof area and roofing squares from the footprint.',
  h1: 'Roof Pitch Calculator',
  lede: 'Enter the rise and run of your roof, or its angle in degrees, to get the pitch, slope and pitch multiplier. Add the footprint area to estimate the actual roof surface and how many roofing squares to order.',
  script: '/assets/js/ui/roof-pitch.js',
  related: ['board-feet-calculator', 'concrete-slab-cost-calculator', 'cubic-yard-calculator'],
  calculator: `
<form class="panel" id="rp-form" novalidate aria-labelledby="rp-h">
  <h2 id="rp-h">Your roof</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">I know the</legend>
    <div class="seg"><label><input type="radio" name="rp-mode" value="rise" checked><span>Rise and run</span></label><label><input type="radio" name="rp-mode" value="angle"><span>Angle in degrees</span></label></div></fieldset>
  <div class="row2" data-mode="rise">
    <div class="field"><label for="rp-rise">Rise</label><div class="affix post"><input id="rp-rise" type="number" inputmode="decimal" min="0" max="48" step="0.25" value="6"><span class="suf">in</span></div></div>
    <div class="field"><label for="rp-run">Run</label><div class="affix post"><input id="rp-run" type="number" inputmode="decimal" min="0.01" step="0.25" value="12"><span class="suf">in</span></div><span class="hint">Usually 12 inches</span></div>
  </div>
  <div class="field" data-mode="angle" hidden style="max-width:260px"><label for="rp-angle">Roof angle</label><div class="affix post"><input id="rp-angle" type="number" inputmode="decimal" min="0" max="80" step="0.5" value="30"><span class="suf">°</span></div></div>
  <div class="row2">
    <div class="field"><label for="rp-fp">Footprint area <span class="muted">(optional)</span></label><div class="affix post"><input id="rp-fp" type="number" inputmode="decimal" min="0" step="10" value="2000"><span class="suf">sq ft</span></div><span class="hint">House plus overhangs, measured flat</span></div>
    <div class="field"><label for="rp-waste">Extra for waste</label><div class="affix post"><input id="rp-waste" type="number" inputmode="decimal" min="0" max="50" step="1" value="10"><span class="suf">%</span></div></div>
  </div>
  <p class="error" id="rp-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="rp-res">
  <h2 id="rp-res">Result</h2>
  <p class="big-label">Roof pitch</p>
  <p class="big" id="rp-out">—</p>
  <dl class="kv" id="rp-kv"></dl>
</section>`,
  content: `
<h2>What roof pitch means</h2>
<p>Roof pitch describes how steep a roof is. In the United States it is written as the <strong>rise</strong> in inches for every 12 inches of horizontal <strong>run</strong>: a 6/12 roof rises 6 inches for every foot across. The same slope can be described as an angle in degrees or as a percentage.</p>
<div class="formula">Pitch (x/12)   = rise ÷ run × 12
Angle          = arctan(rise ÷ run)
Slope %        = rise ÷ run × 100
Pitch multiplier = √(1 + (rise ÷ run)²)
Roof area      = footprint area × pitch multiplier
Roofing squares = roof area ÷ 100</div>

<h2>Common roof pitches</h2>
<div class="table-scroll"><table><thead><tr><th>Pitch</th><th class="num">Angle</th><th class="num">Multiplier</th></tr></thead><tbody>
<tr><td>3/12</td><td class="num">14.0°</td><td class="num">1.031</td></tr>
<tr><td>4/12</td><td class="num">18.4°</td><td class="num">1.054</td></tr>
<tr><td>6/12</td><td class="num">26.6°</td><td class="num">1.118</td></tr>
<tr><td>8/12</td><td class="num">33.7°</td><td class="num">1.202</td></tr>
<tr><td>10/12</td><td class="num">39.8°</td><td class="num">1.302</td></tr>
<tr><td>12/12</td><td class="num">45.0°</td><td class="num">1.414</td></tr>
</tbody></table></div>

<h2>Example: shingles for a 6/12 roof</h2>
<p>A house with a 2,000 sq ft footprint, including overhangs, has a 6/12 roof. The pitch multiplier is √(1 + 0.5²) = 1.118, so the roof surface is about <strong>2,236 sq ft</strong>, or 22.4 roofing squares (a square is 100 sq ft). With 10% extra for cutting and waste, order about <strong>24.6 squares</strong>. Complex roofs with many valleys, hips and dormers need more waste allowance than a simple gable.</p>

<h2>How to measure pitch</h2>
<ul>
<li><strong>From the attic:</strong> hold a level horizontally against a rafter, mark 12 inches along it, and measure straight up from that mark to the underside of the rafter. That measurement is the rise.</li>
<li><strong>From the roof:</strong> place a level on the roof surface, lift one end until it is level, and measure the gap 12 inches from the end. Only do this if you can work safely at height.</li>
<li><strong>From the ground:</strong> phone apps and angle finders can measure the roof angle from a gable end. Enter the angle in degrees mode.</li>
</ul>

<h2>Why pitch matters</h2>
<p>Pitch decides which roofing materials you can use and how they must be installed. Asphalt shingle manufacturers and building codes set minimum slopes and require extra underlayment on low slopes; very low-slope roofs typically need membrane roofing instead. Steep roofs need extra safety equipment and usually cost more to install. Always follow the manufacturer's instructions and your local building code.</p>

<h2>Low-slope and flat roofs</h2>
<p>Roofs below about 2/12 or 3/12 are usually treated as low-slope. Water drains slowly, so shingles are often not allowed or need special underlayment, and membrane systems are used instead. Even a "flat" roof should have a slight slope toward drains or gutters so water does not pond.</p>

<h2>Limitations</h2>
<ul>
<li>The footprint method assumes every roof plane has the same pitch. For mixed pitches, calculate each section separately.</li>
<li>Working on a roof is dangerous. Use fall protection or hire a professional.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate roof pitch?', a: 'Measure the rise over 12 inches of horizontal run. A roof that rises 6 inches over 12 inches is a 6/12 pitch. Divide rise by run and take the arctangent to get the angle.' },
    { q: 'What is a 6/12 pitch in degrees?', a: 'About 26.6 degrees, a 50% slope.' },
    { q: 'What is a roof pitch multiplier?', a: 'The factor that converts flat footprint area to sloped roof area: √(1 + (rise ÷ run)²). For a 6/12 roof it is 1.118.' },
    { q: 'How many squares is my roof?', a: 'Multiply the footprint (including overhangs) by the pitch multiplier and divide by 100. Add 10% or more for waste.' },
  ],
  sources: [
    { name: 'FEMA: Building Code Overview, International Residential Code (Chapter 9, Roof Assemblies)', url: 'https://www.fema.gov/sites/default/files/documents/fema_international-residential-building-code_10152021.pdf' },
    { name: 'OSHA: Fall Protection in Construction', url: 'https://www.osha.gov/fall-protection' },
  ],
};
