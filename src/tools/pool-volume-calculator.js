export default {
  slug: 'pool-volume-calculator',
  name: 'Pool Volume Calculator',
  category: 'home-calculators',
  primaryKeyword: 'pool volume calculator',
  secondaryKeywords: ['pool gallons calculator', 'how many gallons in my pool', 'pool water volume calculator', 'swimming pool volume calculator', 'pool calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-20',
  blurb: 'Gallons and liters in a rectangular, round, oval or kidney pool, with sloped bottoms handled by average depth.',
  title: 'Pool Volume Calculator: How Many Gallons in My Pool?',
  description: 'Free pool volume calculator. Find how many gallons or liters are in a rectangular, round, oval or kidney-shaped pool, including pools with a shallow and deep end.',
  h1: 'Pool Volume Calculator',
  lede: 'Find out how many gallons your pool holds. Choose the shape, enter its size in feet and the water depth, and add the deep-end depth if the bottom slopes. You need the volume to dose chemicals and salt correctly.',
  script: '/assets/js/ui/pool-volume.js',
  related: ['pool-salt-calculator', 'cubic-yard-calculator', 'prorated-rent-calculator'],
  calculator: `
<form class="panel" id="pv-form" novalidate aria-labelledby="pv-h">
  <h2 id="pv-h">Pool shape and size</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">Shape</legend>
    <div class="seg"><label><input type="radio" name="pv-shape" value="rect" checked><span>Rectangle</span></label><label><input type="radio" name="pv-shape" value="round"><span>Round</span></label><label><input type="radio" name="pv-shape" value="oval"><span>Oval</span></label><label><input type="radio" name="pv-shape" value="kidney"><span>Kidney</span></label></div></fieldset>
  <div class="row2">
    <div class="field" data-shape="rect oval kidney"><label for="pv-len">Length</label><div class="affix post"><input id="pv-len" type="number" inputmode="decimal" min="0" step="0.5" value="32"><span class="suf">ft</span></div></div>
    <div class="field" data-shape="rect oval"><label for="pv-wid">Width</label><div class="affix post"><input id="pv-wid" type="number" inputmode="decimal" min="0" step="0.5" value="16"><span class="suf">ft</span></div></div>
    <div class="field" data-shape="round" hidden><label for="pv-dia">Diameter</label><div class="affix post"><input id="pv-dia" type="number" inputmode="decimal" min="0" step="0.5" value="24"><span class="suf">ft</span></div></div>
    <div class="field" data-shape="kidney" hidden><label for="pv-wa">Width at widest end (A)</label><div class="affix post"><input id="pv-wa" type="number" inputmode="decimal" min="0" step="0.5" value="16"><span class="suf">ft</span></div></div>
    <div class="field" data-shape="kidney" hidden><label for="pv-wb">Width at narrow end (B)</label><div class="affix post"><input id="pv-wb" type="number" inputmode="decimal" min="0" step="0.5" value="12"><span class="suf">ft</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="pv-sh">Water depth <span data-shape="rect oval kidney">(shallow end)</span></label><div class="affix post"><input id="pv-sh" type="number" inputmode="decimal" min="0" step="0.25" value="3.5"><span class="suf">ft</span></div></div>
    <div class="field" data-shape="rect oval kidney"><label for="pv-dp">Deep end <span class="muted">(if it slopes)</span></label><div class="affix post"><input id="pv-dp" type="number" inputmode="decimal" min="0" step="0.25" value="8"><span class="suf">ft</span></div></div>
  </div>
  <p class="error" id="pv-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="pv-res">
  <h2 id="pv-res">Result</h2>
  <p class="big-label">Pool volume</p>
  <p class="big" id="pv-out">—</p>
  <dl class="kv" id="pv-kv"></dl>
  <p><a id="pv-salt" href="/pool-salt-calculator">Use this volume in the pool salt calculator →</a></p>
</section>`,
  content: `
<h2>How to calculate pool volume</h2>
<p>Pool volume is the surface area of the water multiplied by its average depth. That gives cubic feet, and one cubic foot holds about 7.48 US gallons. Pool industry guides usually round that to 7.5, which is close enough for chemical dosing. This calculator uses the exact 7.48.</p>
<div class="formula">Average depth = (shallow end + deep end) ÷ 2
Rectangle: gallons = length × width × average depth × 7.48
Round:     gallons = 3.1416 × (diameter ÷ 2)² × depth × 7.48   (≈ diameter² × depth × 5.9)
Oval:      gallons = 3.1416 × length × width ÷ 4 × depth × 7.48
Kidney:    gallons = 0.45 × (A + B) × length × depth × 7.48</div>
<p>All measurements are in feet and use the <strong>water</strong> depth, not the wall height. An above-ground pool with 52-inch walls is usually filled to a few inches below the top.</p>

<h2>Worked examples</h2>
<ul>
<li><strong>Inground rectangle:</strong> 32 ft × 16 ft with a 3.5 ft shallow end and an 8 ft deep end has an average depth of 5.75 ft. Volume is 32 × 16 × 5.75 × 7.48 = about <strong>22,023 gallons</strong>.</li>
<li><strong>Round above-ground:</strong> a 24 ft pool filled 4 ft deep holds 3.1416 × 12² × 4 × 7.48 = about <strong>13,536 gallons</strong>.</li>
<li><strong>Oval:</strong> 30 ft × 15 ft at 4 ft deep holds about <strong>10,575 gallons</strong>.</li>
</ul>

<h2>Oval pools: which formula?</h2>
<p>You may see two different multipliers for oval pools. A true ellipse uses π ÷ 4 × length × width, the same as this calculator, which is equivalent to a factor of about 5.9 on length × width × depth. Many above-ground "oval" pools are actually racetrack-shaped, with straight sides and round ends, and hold more water, which is why some guides use 6.7. If your oval pool has long straight sides, measure it as a rectangle plus two half-circles, or use the larger figure from the manufacturer.</p>

<h2>Irregular and freeform pools</h2>
<p>For a freeform pool, divide it into simple shapes such as rectangles and circles, calculate each, and add them together. For a pool with several depths, find the average by measuring the depth at regular points along the length and averaging them. The most accurate method is to note your water meter reading before and after filling, or check the volume on the original plans.</p>

<h2>Why the volume matters</h2>
<p>Every chemical dose is based on gallons: chlorine, pH adjusters, alkalinity increaser, stabilizer and salt. Overestimating volume leads to overdosing, which wastes money and can irritate skin and eyes; underestimating leads to cloudy water and algae. Pumps and filters are also sized by volume, usually to turn the water over in about eight hours. Once you know your gallons, the <a href="/pool-salt-calculator">pool salt calculator</a> shows how much salt a saltwater system needs.</p>

<h2>Limitations</h2>
<ul>
<li>Steps, benches and sloped walls change volume slightly. The result is an estimate good enough for dosing.</li>
<li>For an exact figure, use the water meter method or the builder's specification.</li>
</ul>`,
  faqs: [
    { q: 'How do I calculate how many gallons are in my pool?', a: 'Multiply length × width × average depth (all in feet) to get cubic feet, then multiply by 7.48. For a round pool, use 3.1416 × radius² × depth × 7.48.' },
    { q: 'How many gallons are in a cubic foot?', a: 'About 7.48 US gallons. Pool guides often round to 7.5.' },
    { q: 'How do I find the average depth of my pool?', a: 'Add the shallow-end and deep-end depths and divide by 2. For more complex shapes, average several measurements along the pool.' },
    { q: 'How many gallons is a 24-foot round pool?', a: 'At 4 feet of water, about 13,500 gallons. At 52-inch walls filled to about 4.3 feet, roughly 14,600 gallons.' },
  ],
  sources: [
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
    { name: 'Leslie’s: Calculating Pool Volume', url: 'https://lesliespool.com/blog/calculating-pool-volume.html' },
  ],
};
