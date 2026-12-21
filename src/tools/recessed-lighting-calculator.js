export default {
  slug: 'recessed-lighting-calculator',
  name: 'Recessed Lighting Calculator',
  category: 'home-calculators',
  primaryKeyword: 'recessed lighting calculator',
  secondaryKeywords: ['how many recessed lights do i need', 'recessed lighting spacing calculator', 'recessed lighting layout calculator', 'can light spacing', 'how far apart should recessed lights be'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-21',
  updated: '2026-12-21',
  blurb: 'How many recessed lights a room needs, how far apart to space them and how bright each one should be, from room size and ceiling height.',
  title: 'Recessed Lighting Calculator: How Many Lights and Spacing',
  description: 'Free recessed lighting calculator. Find how many can lights a room needs, the spacing between them and from the walls, and the lumens to aim for by room type.',
  h1: 'Recessed Lighting Calculator',
  lede: 'Plan a recessed lighting layout before you cut any holes. Enter the room size and ceiling height, choose the type of room, and the calculator lays out a grid of lights using the ceiling-height rule, shows how far each light sits from the walls, and checks the total brightness against the light level recommended for that room.',
  script: '/assets/js/ui/recessed-lighting.js',
  related: ['prorated-rent-calculator', 'wire-gauge-calculator', 'linear-feet-calculator'],
  calculator: `
<form class="panel" id="rl-form" novalidate aria-labelledby="rl-h">
  <h2 id="rl-h">Room and lights</h2>
  <div class="row3">
    <div class="field"><label for="rl-len">Room length</label><div class="affix post"><input id="rl-len" type="number" inputmode="decimal" min="1" step="0.5" value="15"><span class="suf">ft</span></div></div>
    <div class="field"><label for="rl-wid">Room width</label><div class="affix post"><input id="rl-wid" type="number" inputmode="decimal" min="1" step="0.5" value="12"><span class="suf">ft</span></div></div>
    <div class="field"><label for="rl-ceil">Ceiling height</label><div class="affix post"><input id="rl-ceil" type="number" inputmode="decimal" min="6" max="30" step="0.5" value="8"><span class="suf">ft</span></div></div>
  </div>
  <div class="field"><label for="rl-room">Type of room</label><select id="rl-room">
      <option value="living" selected>Living room or bedroom (10–20 fc)</option>
      <option value="kitchen">Kitchen, general (30–40 fc)</option>
      <option value="kitchenTask">Kitchen task area (50–100 fc)</option>
      <option value="bathroom">Bathroom (20–50 fc)</option>
      <option value="office">Home office or reading (20–50 fc)</option>
      <option value="dining">Dining room (30–40 fc)</option>
      <option value="hallway">Hallway or entryway (5–20 fc)</option>
      <option value="garage">Garage, general (30 fc)</option></select></div>
  <div class="row2">
    <div class="field"><label for="rl-fc">Target light level</label><div class="affix post"><input id="rl-fc" type="number" inputmode="decimal" min="1" max="200" step="1" value="15"><span class="suf">fc</span></div><span class="hint">Footcandles = lumens per sq ft. Set to the middle of the range when you pick a room.</span></div>
    <div class="field"><label for="rl-lm">Lumens per light</label><div class="affix post"><input id="rl-lm" type="number" inputmode="decimal" min="50" step="10" value="650"><span class="suf">lm</span></div><span class="hint">Printed on the box or spec sheet</span></div>
  </div>
  <details class="more"><summary>Custom spacing</summary>
    <div class="row2" style="margin-top:10px"><div class="field"><label for="rl-sp">Spacing between lights <span class="muted">(optional)</span></label><div class="affix post"><input id="rl-sp" type="number" inputmode="decimal" min="1" max="15" step="0.5" placeholder="ceiling ÷ 2"><span class="suf">ft</span></div><span class="hint">Leave blank to use ceiling height ÷ 2, or enter the spacing from the fixture’s spec sheet</span></div></div>
  </details>
  <p class="error" id="rl-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="rl-res">
  <h2 id="rl-res">Your layout</h2>
  <p class="big-label">Lights for an even layout</p>
  <p class="big" id="rl-out">—</p>
  <p class="muted small" id="rl-sub"></p>
  <dl class="kv" id="rl-kv"></dl>
  <p class="small" id="rl-note"></p>
</section>`,
  content: `
<h2>How the calculator works</h2>
<p>A recessed lighting plan has to answer two separate questions: <strong>where</strong> the lights go, so the ceiling is lit evenly without dark corners or a “Swiss cheese” look, and <strong>how bright</strong> the room will be. The calculator handles them in turn.</p>
<div class="formula">Spacing target     = ceiling height ÷ 2       (or your fixture’s spacing)
Lights along a wall = room length ÷ spacing, rounded to a whole number
Layout count        = lights along the length × lights along the width
Distance to walls   = half the actual spacing
Lumens needed       = room area (sq ft) × target footcandles
Lumens per light    = lumens needed ÷ layout count</div>
<p>The spacing rule of thumb, ceiling height divided by two, is the one given in Home Depot’s recessed lighting layout guide and many manufacturer guides: an 8-foot ceiling gives lights about 4 feet apart. Kichler’s placement guide adds that spacing beyond about 6 feet loses the effect. Placing the outer row half a space from the walls keeps the pattern even all the way to the edges.</p>
<p>For brightness, one footcandle is one lumen spread over one square foot, so a room’s lumen target is simply its area times the recommended footcandles.</p>

<h2>Recommended light levels by room</h2>
<div class="table-scroll"><table><thead><tr><th>Room</th><th class="num">Footcandles</th><th class="num">Lumens for 150 sq ft</th></tr></thead><tbody>
<tr><td>Living room, bedroom (ambient)</td><td class="num">10–20</td><td class="num">1,500–3,000</td></tr>
<tr><td>Kitchen, general</td><td class="num">30–40</td><td class="num">4,500–6,000</td></tr>
<tr><td>Kitchen task areas (stove, sink)</td><td class="num">50–100</td><td class="num">applies to the task area only</td></tr>
<tr><td>Bathroom</td><td class="num">20–50</td><td class="num">3,000–7,500</td></tr>
<tr><td>Home office, reading area</td><td class="num">20–50</td><td class="num">3,000–7,500</td></tr>
<tr><td>Dining room</td><td class="num">30–40</td><td class="num">4,500–6,000</td></tr>
<tr><td>Hallway, entryway</td><td class="num">5–20</td><td class="num">750–3,000</td></tr>
<tr><td>Garage, general</td><td class="num">30</td><td class="num">4,500</td></tr>
</tbody></table></div>
<p>These ranges come from Penn State’s energy course (EGEE 102), which bases them on Illuminating Engineering Society guidance. Use the low end for a relaxed room with light-coloured walls and the high end for dark finishes, older eyes or detailed work.</p>

<h2>Example: a 12 × 15 ft living room with an 8 ft ceiling</h2>
<ul>
<li>Spacing target = 8 ÷ 2 = 4 ft. Along the 15 ft wall, 15 ÷ 4 = 3.75, which rounds to 4 lights; along the 12 ft wall, 3 lights.</li>
<li>The layout is a <strong>4 × 3 grid of 12 lights</strong>, 3¾ ft apart one way and 4 ft apart the other, with the outer lights about 1⅞ ft and 2 ft from the walls.</li>
<li>Brightness: 180 sq ft × 15 footcandles = <strong>2,700 lumens</strong>, or about 225 lumens per light across 12 lights.</li>
<li>With typical 650-lumen fixtures the same target needs only 5 lights. Twelve of them would give roughly 7,800 lumens, about 43 footcandles: bright enough for a kitchen.</li>
</ul>
<p>That gap is normal, and it is the main decision in any layout. You can keep the even 12-light grid and use lower-output fixtures or dimmers, or space fewer, brighter lights further apart and accept a less uniform ceiling. The calculator shows both numbers so you can choose.</p>

<h2>Layout tips</h2>
<ul>
<li><strong>Read the spec sheet.</strong> Many fixtures list a spacing criterion or beam angle. A wide beam can be spaced further apart than a narrow one, so a manufacturer’s figure beats the rule of thumb. Enter it under Custom spacing.</li>
<li><strong>Light the task, not just the room.</strong> Over a kitchen counter, place lights over the front edge of the counter so you are not working in your own shadow. Over a sink or stove, add a light directly above.</li>
<li><strong>Mind the joists.</strong> Joists are usually 16 or 24 inches on centre, so you may need to shift a row a few inches. Keep the pattern symmetrical with the room rather than exactly on the calculated spot.</li>
<li><strong>Use dimmers.</strong> A dimmer lets one layout work for both bright cleaning light and a softer evening level.</li>
<li><strong>Check fixture ratings.</strong> Use IC-rated housings where insulation will touch the fixture, and follow the installation instructions and local electrical code. Hire a licensed electrician if you are not qualified to do the wiring.</li>
</ul>

<h2>Limitations</h2>
<p>The lumen check treats every lumen as landing on the floor. In practice some light is absorbed by the trim, walls and ceiling, more so with dark finishes or high ceilings, so aim for the upper part of the range in those rooms. The calculator plans general (ambient) lighting for a rectangular room; L-shaped rooms are easiest to plan as two rectangles.</p>`,
  faqs: [
    { q: 'How far apart should recessed lights be?', a: 'A common rule of thumb is half the ceiling height: about 4 feet apart on an 8-foot ceiling and 5 feet on a 10-foot ceiling. Lights near the walls usually sit about half that distance from the wall. A fixture’s own spacing guidance takes priority.' },
    { q: 'How many recessed lights do I need for a 12 × 12 room?', a: 'With an 8-foot ceiling and 4-foot spacing, a 3 × 3 grid of 9 lights. For a bedroom at 10–20 footcandles that room needs about 1,440–2,880 lumens in total, so 160–320 lumens per light.' },
    { q: 'How many lumens does a room need?', a: 'Multiply the floor area in square feet by the recommended footcandles: for example 10–20 for living rooms and bedrooms and 30–40 for a kitchen or dining room.' },
    { q: 'What is a footcandle?', a: 'A unit of light falling on a surface: one footcandle is one lumen per square foot.' },
  ],
  sources: [
    { name: 'Penn State EGEE 102: How much lighting is needed (recommended residential lighting levels)', url: 'https://courses.ems.psu.edu/egee102/node/2363' },
    { name: 'Home Depot: Recessed lighting layout (ceiling height ÷ 2 spacing rule)', url: 'https://www.homedepot.com/c/ah/recessed-lighting-layout/9ba683603be9fa5395fab90c18f7401' },
    { name: 'Kichler: Downlight and recessed placement tips', url: 'https://www.kichler.com/tips-guides/indoor-lighting-guide/downlight-recessed-placement-tips' },
  ],
};
