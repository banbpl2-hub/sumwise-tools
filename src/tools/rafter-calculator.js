export default {
  slug: 'rafter-calculator',
  name: 'Rafter Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'rafter calculator',
  secondaryKeywords: ['rafter length calculator', 'common rafter calculator', 'roof rafter calculator', 'how long should rafters be', 'rafter length formula'],
  country: 'United States',
  reviewCycle: 'stable',
  published: '2026-12-20',
  updated: '2026-12-20',
  blurb: 'Common rafter length for a gable roof from span and pitch, with the ridge board deduction and the extra length for an overhang.',
  title: 'Rafter Calculator: Common Rafter Length From Pitch',
  description: 'Free rafter calculator. Find common rafter length for a gable roof from building span and pitch, with the ridge board deduction, overhang tail and roof angle.',
  h1: 'Rafter Calculator',
  lede: 'Work out how long the common rafters for a gable roof need to be. Enter the building span, the roof pitch and the overhang, and the calculator gives the rafter length from the ridge to the wall, the tail for the overhang, the total length to buy and the roof angle. It also deducts half the ridge board’s thickness, the step many first-time framers forget.',
  script: '/assets/js/ui/rafter.js',
  related: ['roof-pitch-calculator', 'board-feet-calculator', 'linear-feet-calculator'],
  calculator: `
<form class="panel" id="rf-form" novalidate aria-labelledby="rf-h">
  <h2 id="rf-h">Roof measurements</h2>
  <div class="row2">
    <div class="field"><label for="rf-span-ft">Building span (outside of wall to outside of wall)</label><div class="row2" style="gap:8px">
      <div class="affix post"><input id="rf-span-ft" type="number" inputmode="decimal" min="0" step="1" value="24" aria-label="Span, feet"><span class="suf">ft</span></div>
      <div class="affix post"><input id="rf-span-in" type="number" inputmode="decimal" min="0" max="11.99" step="0.25" value="0" aria-label="Span, inches"><span class="suf">in</span></div></div></div>
    <div class="field"><label for="rf-pitch">Roof pitch (rise per 12 in of run)</label><div class="affix post"><input id="rf-pitch" type="number" inputmode="decimal" min="0.5" max="24" step="0.5" value="6"><span class="suf">/12</span></div></div>
  </div>
  <div class="row2">
    <div class="field"><label for="rf-oh">Overhang (level distance past the wall)</label><div class="affix post"><input id="rf-oh" type="number" inputmode="decimal" min="0" step="1" value="12"><span class="suf">in</span></div></div>
    <div class="field"><label for="rf-ridge">Ridge board thickness</label><div class="affix post"><input id="rf-ridge" type="number" inputmode="decimal" min="0" step="0.25" value="1.5"><span class="suf">in</span></div><span class="hint">1½ in for a 2× ridge board; 0 for no ridge</span></div>
  </div>
  <p class="error" id="rf-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="rf-res">
  <h2 id="rf-res">Rafter length</h2>
  <p class="big-label">Total length per rafter, including tail</p>
  <p class="big" id="rf-out">—</p>
  <p class="muted small" id="rf-sub"></p>
  <dl class="kv" id="rf-kv"></dl>
</section>`,
  content: `
<h2>The rafter length formula</h2>
<p>A common rafter is the sloping side of a right triangle. Its level side is the <strong>run</strong>, from the outside of the wall to the centre of the ridge, which on a gable roof is half the building span. Its upright side is the <strong>rise</strong>, set by the pitch: a 6/12 roof rises 6 inches for every 12 inches of run. The rafter length follows from Pythagoras, or more simply from the pitch’s length factor:</p>
<div class="formula">Run             = span ÷ 2 − ridge thickness ÷ 2
Length factor   = √(1 + (pitch ÷ 12)²)
Rafter length   = run × length factor          (wall to ridge)
Tail length     = overhang × length factor      (past the wall)
Total length    = rafter length + tail length
Roof angle      = arctan(pitch ÷ 12)</div>
<p>Framing guides such as Fine Homebuilding’s layout article and the instructions printed with rafter squares describe the same rule for the ridge: because the rafter stops at the face of the ridge board rather than its centre, half the ridge board’s thickness comes off the top. With a 1½-inch board that is ¾ inch, measured level.</p>

<h2>Example: 24-foot span, 6/12 pitch</h2>
<p>A building 24 feet wide with a 6/12 roof, a 2× ridge board and a 12-inch overhang:</p>
<ul>
<li>Run = 144 in − ¾ in = 143¼ in. Length factor for 6/12 = 1.118.</li>
<li>Rafter length from wall to ridge = 143.25 × 1.118 = <strong>160.16 in (13′ 4⅛″)</strong>.</li>
<li>Tail for the overhang = 12 × 1.118 = 13.42 in.</li>
<li>Total = <strong>173.57 in (14′ 5⅝″)</strong>, so a 16-foot board leaves room for the plumb and tail cuts.</li>
<li>Rise to the ridge is about 71⅝ in, and the roof angle is 26.57°.</li>
</ul>
<p>An 8/12 roof on a 30-foot building with an 18-inch overhang needs rafters about 237 in (19′ 9⅛″) long overall, so 20-foot stock.</p>

<h2>Length factors for common pitches</h2>
<div class="table-scroll"><table><thead><tr><th>Pitch</th><th class="num">Angle</th><th class="num">Length per foot of run</th></tr></thead><tbody>
<tr><td>3/12</td><td class="num">14.04°</td><td class="num">12.37 in</td></tr>
<tr><td>4/12</td><td class="num">18.43°</td><td class="num">12.65 in</td></tr>
<tr><td>5/12</td><td class="num">22.62°</td><td class="num">13.00 in</td></tr>
<tr><td>6/12</td><td class="num">26.57°</td><td class="num">13.42 in</td></tr>
<tr><td>8/12</td><td class="num">33.69°</td><td class="num">14.42 in</td></tr>
<tr><td>10/12</td><td class="num">39.81°</td><td class="num">15.62 in</td></tr>
<tr><td>12/12</td><td class="num">45.00°</td><td class="num">16.97 in</td></tr>
</tbody></table></div>
<p>The “length per foot of run” column is the figure printed on the rafter table of a framing square. Don’t know your pitch? Measure rise and run and use the <a href="/roof-pitch-calculator">roof pitch calculator</a>.</p>

<h2>From length to lumber</h2>
<ul>
<li>Buy the next standard length up from the total and allow for the plumb cut at the ridge and the tail cut.</li>
<li>Rafters are usually spaced 16 or 24 inches on centre. Count the rafters for one side and double it for a gable roof.</li>
<li>The size of lumber a rafter needs (2×6, 2×8 and so on) depends on span, spacing, species and grade, snow load and dead load. Use the span tables in your local building code or ask your building department; this calculator does not size rafters.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>The result is the line length along the rafter’s measuring line. Seat (birdsmouth) cut depth, fascia and sheathing thickness are not included.</li>
<li>Hip, valley and jack rafters use different factors and are not covered.</li>
<li>For a structural ridge beam that sits under the rafters rather than between them, set the ridge thickness to 0.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate rafter length?', a: 'Take half the building span, subtract half the ridge board thickness, and multiply by √(1 + (pitch ÷ 12)²). Add the overhang times the same factor for the tail.' },
    { q: 'How long is a rafter for a 24-foot span with a 6/12 pitch?', a: 'About 13′ 4⅛″ from wall to ridge with a 1½-inch ridge board, or 14′ 5⅝″ with a 12-inch overhang.' },
    { q: 'Why subtract half the ridge board?', a: 'Rafters meet the faces of the ridge board, not its centre line, so each one is shorter by half the board’s thickness, measured level.' },
    { q: 'Does the calculator tell me what size rafters to use?', a: 'No. Rafter size depends on span, spacing, wood species and grade, and loads; check your local building code’s span tables.' },
  ],
  sources: [
    { name: 'Fine Homebuilding: Laying out a common rafter', url: 'https://www.finehomebuilding.com/project-guides/framing/laying-out-a-common-rafter-2' },
    { name: 'DEWALT: Rafter square instructions (ridge deduction and rafter tables)', url: 'https://www.dewalt.com/GLOBALBOM/QU/DWHT46031/all/Instruction_Manual/EN/DWHT46031_RafterSquare.pdf' },
  ],
};
