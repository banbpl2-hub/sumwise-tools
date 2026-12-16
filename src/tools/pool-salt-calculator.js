export default {
  slug: 'pool-salt-calculator',
  name: 'Pool Salt Calculator',
  category: 'home-calculators',
  primaryKeyword: 'pool salt calculator',
  secondaryKeywords: ['how much salt to add to pool', 'pool salt calculator ppm', 'salt water pool calculator', 'pool salinity calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  blurb: 'Pounds and bags of salt to raise a saltwater pool to its target ppm, or how much water to replace if it is too salty.',
  title: 'Pool Salt Calculator: How Much Salt to Add (ppm)',
  description: 'Free pool salt calculator. Enter pool gallons, current salt and target ppm to see how many pounds and bags of salt to add, or how much water to replace.',
  h1: 'Pool Salt Calculator',
  lede: 'Work out how much salt to add to a saltwater pool. Enter your pool volume, your current salt reading and the target from your chlorinator’s manual; the calculator gives pounds, kilograms and bags. If the salt is too high, it tells you how much water to replace.',
  script: '/assets/js/ui/pool-salt.js',
  related: ['pool-volume-calculator', 'water-intake-calculator', 'cubic-yard-calculator'],
  calculator: `
<form class="panel" id="ps-form" novalidate aria-labelledby="ps-h">
  <h2 id="ps-h">Your pool</h2>
  <div class="field"><label for="ps-gal">Pool volume</label><div class="affix post"><input id="ps-gal" type="number" inputmode="numeric" min="1" step="100" value="15000"><span class="suf">gallons</span></div><span class="hint">Not sure? Use the <a href="/pool-volume-calculator">pool volume calculator</a></span></div>
  <div class="row3">
    <div class="field"><label for="ps-cur">Current salt</label><div class="affix post"><input id="ps-cur" type="number" inputmode="numeric" min="0" step="50" value="2500"><span class="suf">ppm</span></div></div>
    <div class="field"><label for="ps-tgt">Target salt</label><div class="affix post"><input id="ps-tgt" type="number" inputmode="numeric" min="1" step="50" value="3200"><span class="suf">ppm</span></div><span class="hint">From your chlorinator manual</span></div>
    <div class="field"><label for="ps-bag">Bag size</label><select id="ps-bag"><option value="40" selected>40 lb</option><option value="50">50 lb</option><option value="25">25 lb</option></select></div>
  </div>
  <p class="error" id="ps-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="ps-res">
  <h2 id="ps-res">Result</h2>
  <p class="big-label">Salt to add</p>
  <p class="big" id="ps-out">—</p>
  <div class="status" id="ps-note" hidden></div>
  <dl class="kv" id="ps-kv"></dl>
</section>`,
  content: `
<h2>How much salt does a saltwater pool need?</h2>
<p>A saltwater pool is a chlorine pool. A salt chlorine generator (salt cell) passes the water over electrically charged plates and turns dissolved salt into chlorine. The cell only works within a set salinity range, measured in parts per million (ppm). Many cells aim for about 3,200 ppm and work in a range of roughly 2,700 to 3,400 ppm, but models differ, so use the target in your owner's manual.</p>

<h2>The pool salt formula</h2>
<p>One US gallon of water weighs about 8.34 pounds. One ppm is one pound of salt per million pounds of water. So the pounds of salt needed are:</p>
<div class="formula">Salt (lb) = gallons × 8.34 × (target ppm − current ppm) ÷ 1,000,000
Bags = salt (lb) ÷ bag size, rounded up</div>

<h2>Worked examples</h2>
<ul>
<li><strong>New saltwater pool:</strong> a 10,000-gallon pool starting from 0 ppm and aiming for 3,200 ppm needs 10,000 × 8.34 × 3,200 ÷ 1,000,000 = <strong>267 lb</strong> of salt, or seven 40 lb bags.</li>
<li><strong>Topping up:</strong> a 15,000-gallon pool at 2,500 ppm needs 15,000 × 8.34 × 700 ÷ 1,000,000 = <strong>88 lb</strong> to reach 3,200 ppm, or three 40 lb bags.</li>
<li><strong>Too salty:</strong> a 20,000-gallon pool reading 4,000 ppm with a 3,200 target is 25% above target. Salt does not evaporate, so the only way down is to replace water: draining and refilling about 20% of the water (4,000 gallons) with fresh water brings it to target.</li>
</ul>

<h2>How to add salt</h2>
<ol>
<li>Test the salt level with test strips, a digital meter or a pool store. The generator's own reading can drift, so confirm it if the numbers seem off.</li>
<li>Use pool salt: high-purity sodium chloride without anti-caking agents or iodine.</li>
<li>Turn off the salt cell, run the pump, and pour the salt around the shallow end or perimeter, not into the skimmer.</li>
<li>Brush undissolved salt toward the main drain and let the pump circulate for 24 hours before retesting and turning the cell back on.</li>
</ol>
<p>Add a little less than the calculation if you are unsure of your pool volume. It is easy to add more salt later and much harder to remove it.</p>

<h2>Why salt drops over time</h2>
<p>Salt is not used up by the chlorine generator: the chlorine reverts to salt after it sanitizes. Salt leaves the pool when water leaves: backwashing, splash-out, draining after heavy rain, and leaks. Evaporation removes water but not salt, which is why topping up with fresh water after evaporation does not lower salinity. Rain, however, adds fresh water and dilutes it.</p>

<h2>Limitations</h2>
<ul>
<li>The result is only as accurate as your pool volume and salt reading.</li>
<li>The drain-and-refill figure assumes your fill water has very little salt. Test your tap water if you are unsure.</li>
</ul>`,
  faqs: [
    { q: 'How much salt do I need for a 10,000 gallon pool?', a: 'About 267 pounds to go from 0 to 3,200 ppm, or seven 40 lb bags. If the pool already has some salt, enter your current reading to get a smaller amount.' },
    { q: 'What should the salt level be in a saltwater pool?', a: 'Check your chlorinator’s manual. Many generators target about 3,200 ppm and work in a range of roughly 2,700 to 3,400 ppm.' },
    { q: 'How do I lower the salt level in my pool?', a: 'Drain part of the water and refill with fresh water. To lower salinity by a quarter, you need to replace about a quarter of the water.' },
    { q: 'Does salt evaporate from a pool?', a: 'No. Only water evaporates. Salt is lost through splash-out, backwashing, draining and leaks.' },
  ],
  sources: [
    { name: 'Pentair: Salinity Calculator', url: 'https://www.pentair.com/en/knowledge-base/pool-spa-equipment/pentair-pool-calculators/salinity-calculator.html' },
    { name: 'Leslie’s: How to Balance Salt Levels in a Pool', url: 'https://lesliespool.com/blog/how-to-balance-salt-levels-in-a-pool.html' },
  ],
};
