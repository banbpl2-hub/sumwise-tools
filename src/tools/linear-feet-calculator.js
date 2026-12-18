export default {
  slug: 'linear-feet-calculator',
  name: 'Linear Feet Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'linear feet calculator',
  secondaryKeywords: ['linear foot calculator', 'how to calculate linear feet', 'linear feet to square feet', 'square feet to linear feet', 'lineal feet calculator'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-18',
  blurb: 'Add up lengths in any unit, or turn a deck or floor area into linear feet of boards, with cost.',
  title: 'Linear Feet Calculator: Total Lengths, Boards and Cost',
  description: 'Free linear feet calculator. Add up pieces in inches, feet, yards or meters, convert square feet to linear feet of boards, and price it per foot.',
  h1: 'Linear Feet Calculator',
  lede: 'Total the length of trim, fencing, pipe or lumber, or work out how many linear feet of boards cover a deck or floor. Lengths can be in inches, feet, yards, centimeters or meters; the answer is in linear feet with the cost at your price per foot.',
  script: '/assets/js/ui/linear-feet.js',
  related: ['board-feet-calculator', 'cubic-yard-calculator', 'roof-pitch-calculator'],
  calculator: `
<form class="panel" id="lf-form" novalidate aria-labelledby="lf-in">
  <h2 id="lf-in">What are you measuring?</h2>
  <fieldset class="field" style="border:0;padding:0;margin:0 0 14px"><legend class="legend">Mode</legend>
    <div class="seg"><label><input type="radio" name="lf-mode" value="pieces" checked><span>Add up pieces</span></label><label><input type="radio" name="lf-mode" value="area"><span>Boards to cover an area</span></label></div></fieldset>
  <div data-lf="pieces">
    <div class="table-scroll"><table class="tc-table bf-table">
      <thead><tr><th>Length</th><th>Unit</th><th>Quantity</th><th class="num">Linear feet</th><th><span class="sr">Remove</span></th></tr></thead>
      <tbody id="lf-rows"></tbody></table></div>
    <div class="btn-row"><button type="button" class="btn ghost small" id="lf-add">+ Add a length</button></div>
  </div>
  <div data-lf="area" hidden>
    <div class="row2">
      <div class="field"><label for="lf-area">Area to cover</label><div class="affix post"><input id="lf-area" type="number" inputmode="decimal" min="0" step="1" value="192"><span class="suf">sq ft</span></div><span class="hint">Length × width, e.g. a 12 × 16 ft deck</span></div>
      <div class="field"><label for="lf-cov">Width each board covers</label><div class="affix post"><input id="lf-cov" type="number" inputmode="decimal" min="0" step="0.125" value="5.625"><span class="suf">in</span></div><span class="hint">Actual board width plus any gap</span></div>
    </div>
    <div class="row2">
      <div class="field"><label for="lf-waste">Waste allowance</label><div class="affix post"><input id="lf-waste" type="number" inputmode="decimal" min="0" max="50" step="1" value="10"><span class="suf">%</span></div></div>
      <div class="field"><label for="lf-blen">Board length <span class="muted">(optional)</span></label><div class="affix post"><input id="lf-blen" type="number" inputmode="decimal" min="0" step="1" value="16"><span class="suf">ft</span></div></div>
    </div>
  </div>
  <div class="field" style="max-width:280px"><label for="lf-price">Price per linear foot <span class="muted">(optional)</span></label><div class="affix"><span class="pre">$</span><input id="lf-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 2.49"></div></div>
  <p class="error" id="lf-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="lf-res">
  <h2 id="lf-res">Total</h2>
  <p class="big-label" id="lf-big-l">Linear feet</p>
  <p class="big" id="lf-out">—</p>
  <dl class="kv" id="lf-kv"></dl>
</section>`,
  content: `
<h2>What is a linear foot?</h2>
<p>A linear foot is simply a foot of length, 12 inches, measured in a straight line. Width and thickness do not matter. Trim, baseboard, crown molding, fencing, gutters, pipe, countertop edges and many kinds of lumber are priced per linear foot (sometimes written "lineal foot" or "LF"). Ten linear feet of baseboard is 10 feet of it end to end, whatever its height.</p>
<p>That makes linear feet different from <strong>square feet</strong>, which measure area, and <strong>board feet</strong>, which measure lumber volume. A 1 × 6 board and a 2 × 12 board that are both 8 feet long are each 8 linear feet, but the 2 × 12 contains four times as many board feet. For priced hardwood, use our <a href="/board-feet-calculator">board feet calculator</a>.</p>

<h2>How to calculate linear feet</h2>
<div class="formula">Linear feet = length of each piece in feet × number of pieces, added up
Inches ÷ 12 = feet      Yards × 3 = feet      Meters × 3.2808 = feet</div>
<p>To measure a room for baseboard, measure each wall along the floor and add the lengths, then subtract door openings. For fencing, measure the full run of each side. The calculator converts every row to feet, so you can mix units, for example offcuts measured in inches and long runs in feet.</p>

<h2>Square feet to linear feet</h2>
<p>When boards cover an area, as with decking, flooring, paneling or siding, convert the area to linear feet by dividing by the width each board covers, in feet:</p>
<div class="formula">Linear feet = area (sq ft) ÷ (coverage width in inches ÷ 12)</div>
<p>Use the board's <strong>actual</strong> width, not its nominal name, plus any gap you leave between boards. A "5/4 × 6" deck board is usually about 5½ inches wide, and with a ⅛-inch gap each board covers 5⅝ inches.</p>

<h2>Worked examples</h2>
<ul>
<li><strong>Adding pieces:</strong> 12 boards at 8 ft and 6 boards at 10 ft give 96 + 60 = <strong>156 linear feet</strong>.</li>
<li><strong>Deck boards:</strong> a 12 × 16 ft deck is 192 square feet. Divided by 5.625 ÷ 12 = 0.46875 ft, that is <strong>409.6 linear feet</strong> of decking. With 10% waste, about 450.6 linear feet, or 29 boards 16 feet long.</li>
<li><strong>Baseboard:</strong> a 12 × 14 ft room has a perimeter of 52 feet. Subtract a 3 ft doorway to get <strong>49 linear feet</strong>.</li>
</ul>

<h2>Buying by the linear foot</h2>
<ul>
<li><strong>Order whole pieces.</strong> Material comes in set lengths, so plan your cuts. The total linear feet tells you the minimum; offcuts add to it.</li>
<li><strong>Add waste.</strong> 10% is a common allowance for decking and trim, more for diagonal patterns or rooms with many corners.</li>
<li><strong>Check the price unit.</strong> Some products quoted "per foot" are sold only in fixed lengths, and the per-foot price can change with the length you buy.</li>
<li><strong>Fasteners and supports.</strong> Joist spacing, rails and posts are separate items. A linear foot count covers the boards only.</li>
</ul>

<h2>Limitations</h2>
<ul>
<li>Coverage assumes boards run edge to edge across the whole area, with no borders, picture framing or inlays.</li>
<li>Results are geometric. Your cut list, board lengths and layout decide how much you actually buy.</li>
</ul>`,
  faqs: [
    { q: 'How do I calculate linear feet?', a: 'Measure each piece’s length in feet and add them up. Convert inches by dividing by 12, and meters by multiplying by 3.2808.' },
    { q: 'How many linear feet are in a square foot?', a: 'It depends on the width of the material. Divide the area by the board’s coverage width in feet. For boards covering 6 inches, each square foot needs 2 linear feet.' },
    { q: 'Is a linear foot the same as a foot?', a: 'Yes. A linear foot is 12 inches of length, measured in a straight line, regardless of width or thickness.' },
    { q: 'What is the difference between linear feet and board feet?', a: 'Linear feet measure length only. Board feet measure volume: one board foot is 144 cubic inches, such as a 1 in × 12 in × 12 in board.' },
    { q: 'How many linear feet of decking do I need for a 12 × 16 deck?', a: 'About 410 linear feet of boards covering 5⅝ inches each, or about 451 with 10% waste.' },
  ],
  sources: [
    { name: 'NIST Handbook 44, Appendix C: General Tables of Units of Measurement', url: 'https://www.nist.gov/pml/owm/nist-handbook-44-current-edition' },
  ],
};
