export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'wheel-offset-calculator',
  name: 'Wheel Offset Calculator',
  category: 'home-calculators',
  primaryKeyword: 'wheel offset calculator',
  secondaryKeywords: ['backspacing calculator', 'wheel backspacing calculator', 'offset to backspacing', 'wheel fitment calculator'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-18',
  blurb: 'Compare your current and new wheels: backspacing, and how far the inner and outer edges move.',
  title: 'Wheel Offset Calculator: Backspacing and Fitment Change',
  description: 'Free wheel offset calculator. Convert offset to backspacing and see how far a new wheel moves in toward the suspension or out toward the fender.',
  h1: 'Wheel Offset Calculator',
  lede: 'Thinking about wider wheels or a different offset? Enter your current wheel and the one you are considering. The calculator converts offset to backspacing and shows how far the inside edge moves toward the suspension and the outside edge moves toward the fender.',
  script: '/assets/js/ui/wheel-offset.js',
  related: ['tank-volume-calculator', 'linear-feet-calculator', 'pool-volume-calculator'],
  calculator: `
<form class="panel" id="wo-form" novalidate aria-labelledby="wo-in">
  <h2 id="wo-in">Your wheels</h2>
  <p class="small muted" style="margin-top:0">Rim width is the bead-seat width in inches, as in "18 × 8". Offset is in millimeters, often stamped as ET45 (+45 mm).</p>
  <div class="row2">
    <div class="field"><label for="wo-w1">Current rim width</label><div class="affix post"><input id="wo-w1" type="number" inputmode="decimal" min="3" max="20" step="0.5" value="8"><span class="suf">in</span></div></div>
    <div class="field"><label for="wo-o1">Current offset</label><div class="affix post"><input id="wo-o1" type="number" inputmode="decimal" min="-100" max="100" step="1" value="45"><span class="suf">mm</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="wo-w2">New rim width</label><div class="affix post"><input id="wo-w2" type="number" inputmode="decimal" min="3" max="20" step="0.5" value="9"><span class="suf">in</span></div></div>
    <div class="field"><label for="wo-o2">New offset</label><div class="affix post"><input id="wo-o2" type="number" inputmode="decimal" min="-100" max="100" step="1" value="35"><span class="suf">mm</span></div></div>
  </div>
  <p class="error" id="wo-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="wo-res">
  <h2 id="wo-res">Fitment change</h2>
  <p class="big-label">Outer edge moves</p>
  <p class="big" id="wo-out">—</p>
  <p class="muted small" id="wo-sub"></p>
  <dl class="kv" id="wo-kv"></dl>
</section>`,
  content: `
<h2>What wheel offset means</h2>
<p>Wheel offset is the distance, in millimeters, from the wheel's hub mounting surface (the flat face that bolts to the hub) to the centerline of the wheel. With <strong>zero offset</strong>, the mounting surface sits exactly in the middle. With <strong>positive offset</strong>, it sits toward the outer face, which tucks the wheel in toward the brakes and suspension; most modern cars use positive offset. With <strong>negative offset</strong>, it sits toward the back of the wheel, which pushes the wheel out toward the fender, a look common on lifted trucks.</p>
<p><strong>Backspacing</strong> describes the same thing from the other side: the distance in inches from the mounting surface to the inner lip of the wheel. More backspacing means the wheel reaches further inward.</p>

<h2>How the calculator works</h2>
<div class="formula">Overall width (in)   = rim width + 1        (about ½ in for each flange)
Backspacing (in)     = overall width ÷ 2 + offset (mm) ÷ 25.4
Frontspacing (in)    = overall width − backspacing
Inner edge change    = new backspacing − current backspacing
Outer edge change    = new frontspacing − current frontspacing</div>
<p>Rim width is measured between the bead seats, where the tire sits, so the wheel's real outside width is roughly one inch more. That is why the formula adds 1 inch. A positive inner-edge change means the inside of the wheel moves closer to the strut, spring or brake caliper. A positive outer-edge change means the wheel pokes further out toward the fender lip.</p>

<h2>Worked example: 8 in +45 to 9 in +35</h2>
<ul>
<li><strong>Current wheel:</strong> 8 + 1 = 9 in overall. Backspacing = 4.5 + 45 ÷ 25.4 = <strong>6.27 in</strong>.</li>
<li><strong>New wheel:</strong> 9 + 1 = 10 in overall. Backspacing = 5 + 35 ÷ 25.4 = <strong>6.38 in</strong>.</li>
<li><strong>Inner edge:</strong> moves 0.11 in (<strong>2.7 mm</strong>) closer to the suspension.</li>
<li><strong>Outer edge:</strong> moves 0.89 in (<strong>22.7 mm</strong>) out toward the fender.</li>
</ul>
<p>A quick way to check: the extra inch of width is split evenly, about 12.7 mm on each side, and the 10 mm lower offset moves the whole wheel 10 mm outward. Inside: 12.7 − 10 = 2.7 mm in. Outside: 12.7 + 10 = 22.7 mm out.</p>

<h2>Converting backspacing to offset</h2>
<p>Truck and off-road wheels are often sold by backspacing instead of offset. To convert, rearrange the formula: offset (mm) = (backspacing − overall width ÷ 2) × 25.4. A 9 in wide wheel with 5 in of backspacing has 10 in of overall width, so the offset is (5 − 5) × 25.4 = 0 mm. The same wheel with 4.5 in of backspacing has −12.7 mm of offset.</p>

<h2>Why a few millimeters matter</h2>
<ul>
<li><strong>Inner clearance:</strong> a wheel that moves inward can rub on the strut, spring perch, sway bar or brake caliper, especially at full steering lock.</li>
<li><strong>Outer clearance:</strong> a wheel that moves outward can rub the fender lip when the suspension compresses over bumps or with passengers aboard.</li>
<li><strong>Tire width matters too:</strong> a wider tire adds width on both sides, so check the tire's section width, not only the wheel.</li>
<li><strong>Scrub radius and handling:</strong> large offset changes alter steering feel and can add load to wheel bearings. Staying close to the original offset is the safest choice.</li>
<li><strong>Brake clearance is separate:</strong> offset does not tell you whether a wheel's spokes clear a large brake caliper. Wheel makers publish fitment templates for that.</li>
</ul>

<h2>Before you buy</h2>
<p>Use this calculator to compare options, then confirm fitment with the wheel or tire retailer for your exact vehicle, trim and suspension. Check the bolt pattern, center bore and load rating as well as the offset. Hub-centric rings may be needed when the center bore is larger than the hub. Spacers change the effective offset: a 10 mm spacer reduces the offset by 10 mm, but should only be used where the stud length and spacer design allow it.</p>

<h2>Limitations</h2>
<ul>
<li>The one-inch flange allowance is a standard approximation; actual flange thickness varies slightly by wheel design.</li>
<li>Clearance depends on your suspension, tire size, alignment and any modifications. Always test-fit before driving.</li>
</ul>`,
  faqs: [
    { q: 'What is wheel offset?', a: 'The distance in millimeters from the wheel’s hub mounting surface to its centerline. Positive offset tucks the wheel in; negative offset pushes it out.' },
    { q: 'How do I convert offset to backspacing?', a: 'Add 1 inch to the rim width, halve it, then add the offset divided by 25.4. An 8 in wheel with +45 mm offset has about 6.27 in of backspacing.' },
    { q: 'Does a lower offset push the wheel out?', a: 'Yes. Lowering the offset by 10 mm moves the whole wheel 10 mm outward, if the width stays the same.' },
    { q: 'What happens if I go one inch wider with the same offset?', a: 'The extra inch is split evenly: the wheel gains about 12.7 mm on the inside and 12.7 mm on the outside.' },
    { q: 'Is ET the same as offset?', a: 'Yes. ET (from the German Einpresstiefe) is the offset in millimeters, so ET45 means +45 mm.' },
  ],
  sources: [
    { name: 'Tire Rack: Wheel offset and backspacing', url: 'https://www.tirerack.com/wheels/tech/techpage.jsp?techid=101' },
    { name: 'Wheel-Size.com: Wheel offset and backspacing explained', url: 'https://www.wheel-size.com/articles/wheel-offset-and-backspacing/' },
  ],
};
