export default {
  slug: 'brick-calculator',
  name: 'Brick Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'calculator bricks',
  secondaryKeywords: ['brick calculator', 'how many bricks do i need', 'bricks per square foot', 'brick and mortar calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-18',
  blurb: 'How many bricks and how much mortar a wall needs, by brick size, with openings and waste.',
  title: 'Brick Calculator: How Many Bricks and How Much Mortar',
  description: 'Free brick calculator. Work out how many bricks and how much mortar a wall needs, by brick size, after subtracting doors and windows, with waste added.',
  h1: 'Brick Calculator',
  lede: 'Estimate the bricks and mortar for a single-wythe wall, such as brick veneer or a garden wall. Enter the wall size, subtract doors and windows, and choose a brick size. Quantities use the Brick Industry Association’s estimating figures for 3/8-inch mortar joints.',
  script: '/assets/js/ui/brick.js',
  related: ['concrete-slab-cost-calculator', 'cubic-yard-calculator', 'gravel-calculator'],
  calculator: `
<form class="panel" id="br-form" novalidate aria-labelledby="br-in">
  <h2 id="br-in">Wall and brick</h2>
  <div class="row3">
    <div class="field"><label for="br-len">Wall length</label><div class="affix post"><input id="br-len" type="number" inputmode="decimal" min="0" step="0.5" value="20"><span class="suf">ft</span></div></div>
    <div class="field"><label for="br-ht">Wall height</label><div class="affix post"><input id="br-ht" type="number" inputmode="decimal" min="0" step="0.5" value="8"><span class="suf">ft</span></div></div>
    <div class="field"><label for="br-open">Doors and windows</label><div class="affix post"><input id="br-open" type="number" inputmode="decimal" min="0" step="1" value="21"><span class="suf">sq ft</span></div><span class="hint">Total area to subtract</span></div>
  </div>
  <div class="row2">
    <div class="field"><label for="br-type">Brick size</label><select id="br-type">
      <option value="modular">Modular (3⅝ × 2¼ × 7⅝ in): 6.75 per sq ft</option>
      <option value="standard">Standard (3⅝ × 2¼ × 8 in): 6.55 per sq ft</option>
      <option value="queen">Queen (3 × 2¾ × 7⅝ in): 5.5 per sq ft</option>
      <option value="king">King (3 × 2⅝ × 9⅝ in): 4.55 per sq ft</option>
      <option value="utility">Utility (3⅝ × 3⅝ × 11⅝ in): 3 per sq ft</option>
      <option value="custom">Custom size</option></select></div>
    <div class="field"><label for="br-waste">Brick waste allowance</label><div class="affix post"><input id="br-waste" type="number" inputmode="decimal" min="0" max="50" step="1" value="5"><span class="suf">%</span></div></div>
  </div>
  <div class="row3" data-br="custom" hidden>
    <div class="field"><label for="br-cl">Brick length</label><div class="affix post"><input id="br-cl" type="number" inputmode="decimal" min="0" step="0.125" value="7.625"><span class="suf">in</span></div></div>
    <div class="field"><label for="br-ch">Brick height</label><div class="affix post"><input id="br-ch" type="number" inputmode="decimal" min="0" step="0.125" value="2.25"><span class="suf">in</span></div></div>
    <div class="field"><label for="br-cj">Mortar joint</label><div class="affix post"><input id="br-cj" type="number" inputmode="decimal" min="0" step="0.0625" value="0.375"><span class="suf">in</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="br-bag">Mortar bag yield <span class="muted">(optional)</span></label><div class="affix post"><input id="br-bag" type="number" inputmode="decimal" min="0" step="0.01" placeholder="from the bag label"><span class="suf">ft³</span></div></div>
    <div class="field"><label for="br-price">Price per brick <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="br-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 0.65"></div></div>
  </div>
  <p class="error" id="br-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="br-res">
  <h2 id="br-res">Materials</h2>
  <p class="big-label">Bricks to order</p>
  <p class="big" id="br-out">—</p>
  <p class="muted small" id="br-sub"></p>
  <dl class="kv" id="br-kv"></dl>
</section>`,
  content: `
<h2>How many bricks per square foot?</h2>
<p>The Brick Industry Association (BIA) estimates brickwork with the <strong>wall area method</strong>: work out the net wall area, multiply by the number of bricks per square foot for the brick size, then add waste. For the most common US brick, the modular brick (3⅝ × 2¼ × 7⅝ inches) laid with 3/8-inch mortar joints, the figure is <strong>6.75 bricks per square foot</strong>, or 675 per 100 square feet.</p>
<div class="table-scroll"><table><thead><tr><th>Brick</th><th>Actual size (in)</th><th class="num">Bricks per sq ft</th><th class="num">Mortar per 1,000 bricks</th></tr></thead><tbody>
<tr><td>Modular</td><td>3⅝ × 2¼ × 7⅝</td><td class="num">6.75</td><td class="num">8.1 ft³</td></tr>
<tr><td>Standard</td><td>3⅝ × 2¼ × 8</td><td class="num">6.55</td><td class="num">14.5 ft³</td></tr>
<tr><td>Queen</td><td>3 × 2¾ × 7⅝</td><td class="num">5.5</td><td class="num">12.2 ft³</td></tr>
<tr><td>King</td><td>3 × 2⅝ × 9⅝</td><td class="num">4.55</td><td class="num">14.2 ft³</td></tr>
<tr><td>Utility</td><td>3⅝ × 3⅝ × 11⅝</td><td class="num">3.0</td><td class="num">12.3 ft³</td></tr>
</tbody></table></div>
<p class="small muted">Source: BIA Technical Note 10, single-wythe walls in running bond with 3/8-inch joints. Brick names and exact sizes vary by manufacturer, so check the size of the brick you are buying.</p>

<h2>The calculation</h2>
<div class="formula">Net wall area  = length × height − doors and windows
Bricks         = net area × bricks per sq ft
Order          = bricks × (1 + waste %), rounded up
Mortar (ft³)   = bricks ÷ 1,000 × mortar per 1,000 bricks, plus 15% or more</div>
<p>BIA recommends adding <strong>at least 5%</strong> to the net brick count for breakage and cutting, and <strong>15% to 25%</strong> to the net mortar quantity, because mortar is lost when it is mixed, spread and cleaned off. The calculator uses 5% and 15% as starting points. Walls with many corners, openings or cuts need more.</p>

<h2>Worked example</h2>
<p>A 20 ft × 8 ft wall has 160 square feet of area. Subtract a 3 × 7 ft door (21 square feet) to leave 139 square feet of brickwork.</p>
<ul>
<li><strong>Bricks:</strong> 139 × 6.75 = 938.25 modular bricks. With 5% waste, order <strong>986</strong>.</li>
<li><strong>Mortar:</strong> 938.25 ÷ 1,000 × 8.1 = 7.6 cubic feet. With 15% extra, about <strong>8.7 cubic feet</strong>.</li>
</ul>
<p>To turn mortar volume into bags, divide by the yield printed on the bag you plan to buy. Yields differ between products and bag sizes, so the calculator asks for it rather than guessing.</p>

<h2>Custom brick sizes</h2>
<p>For a brick not in the list, choose <em>Custom size</em> and enter its face length and height plus the joint thickness. The calculator divides 144 square inches by the face area of one brick plus its joint. This simple formula can differ slightly from BIA's tables, which are based on modular coursing, so treat custom results as close estimates. No mortar figure is shown for custom sizes, because mortar use depends on the bed depth as well as the face size.</p>

<h2>Things that change the count</h2>
<ul>
<li><strong>Bond pattern:</strong> the figures are for running bond, the usual pattern for veneer. Patterns with headers, such as Flemish or English bond, need more bricks; BIA publishes correction factors.</li>
<li><strong>Joint thickness:</strong> thicker joints mean fewer bricks per square foot and more mortar.</li>
<li><strong>Double walls:</strong> a two-wythe wall needs twice the bricks. Calculate each wythe separately.</li>
<li><strong>Brick packs:</strong> bricks are often sold by the pallet or cube. Round your order up to full packs and keep a few spare for future repairs from the same batch, because color can vary between production runs.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>This is a materials estimate, not a structural design. Load-bearing and tall freestanding walls need a design that meets local building codes.</li>
<li>Footings, wall ties, flashing, lintels and weep holes are not included.</li>
</ul>`,
  faqs: [
    { q: 'How many bricks are in a square foot?', a: 'About 6.75 modular bricks (3⅝ × 2¼ × 7⅝ in) per square foot of wall with 3/8-inch joints, according to the Brick Industry Association.' },
    { q: 'How many bricks do I need for a 10 × 8 wall?', a: 'An 80 square foot wall of modular brick needs 540 bricks before waste, or 567 with 5% added.' },
    { q: 'How much mortar do I need per 1,000 bricks?', a: 'About 8.1 cubic feet for modular brick with 3/8-inch joints, plus 15% to 25% for waste.' },
    { q: 'How much extra brick should I order?', a: 'At least 5% for breakage and cutting, more for walls with many corners and openings.' },
    { q: 'Do I subtract windows and doors?', a: 'Yes. Subtract the area of each opening from the wall area before calculating bricks.' },
  ],
  sources: [
    { name: 'Brick Industry Association, Technical Note 10: Dimensioning and Estimating Brick Masonry', url: 'https://gobrick.com/media/file/10-dimensioning-and-estimating-brick-masonry.pdf' },
  ],
};
