export default {
  slug: 'board-feet-calculator',
  name: 'Board Feet Calculator',
  category: 'construction-calculators',
  primaryKeyword: 'board feet calculator',
  secondaryKeywords: ['board foot calculator', 'how to calculate board feet', 'board foot formula', 'lumber calculator board feet'],
  country: 'US',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-19',
  blurb: 'Board feet and cost for a whole lumber list: add each size and quantity, get the total.',
  title: 'Board Feet Calculator: Lumber Volume and Cost',
  description: 'Free board feet calculator. Add each board’s thickness, width, length and quantity to total the board feet in your lumber list, with cost at your price per board foot.',
  h1: 'Board Feet Calculator',
  lede: 'Total the board feet in a lumber list. Add a row for each size of board, with thickness and width in inches and length in feet; enter your price per board foot to see the cost.',
  script: '/assets/js/ui/board-feet.js',
  related: ['cubic-yard-calculator', 'dirt-calculator', 'asphalt-calculator'],
  layout: 'wide',
  calculator: `
<form class="panel" id="bf-form" novalidate aria-labelledby="bf-in">
  <h2 id="bf-in">Your lumber</h2>
  <div class="table-scroll"><table class="tc-table bf-table">
    <thead><tr><th>Thickness (in)</th><th>Width (in)</th><th>Length (ft)</th><th>Pieces</th><th class="num">Board feet</th><th><span class="sr">Remove</span></th></tr></thead>
    <tbody id="bf-rows"></tbody></table></div>
  <div class="btn-row"><button type="button" class="btn ghost small" id="bf-add">+ Add a size</button></div>
  <div class="field" style="max-width:280px;margin-top:14px"><label for="bf-price">Price per board foot <span class="muted">(optional)</span></label>
    <div class="affix"><span class="pre">$</span><input id="bf-price" type="number" inputmode="decimal" min="0" step="0.01" placeholder="e.g. 5.35"></div></div>
  <p class="error" id="bf-err" role="alert"></p>
</form>
<section class="panel" aria-live="polite" aria-labelledby="bf-res" style="margin-top:18px">
  <h2 id="bf-res">Total</h2>
  <p class="big" id="bf-out">—</p>
  <dl class="kv" id="bf-kv"></dl>
</section>`,
  content: `
<h2>What is a board foot?</h2>
<p>A board foot is a unit of <strong>volume</strong> for lumber, used in the United States and Canada. One board foot is 144 cubic inches: a piece 1 inch thick, 12 inches wide and 12 inches long. Any piece with the same volume is also one board foot, for example 2 inches thick, 6 inches wide and 12 inches long. Hardwood lumber yards price rough lumber by the board foot, which lets them charge fairly for boards of every width and length.</p>

<h2>The board foot formula</h2>
<div class="formula">Board feet = thickness (in) × width (in) × length (ft) ÷ 12
           = thickness (in) × width (in) × length (in) ÷ 144
Total      = board feet per piece × number of pieces</div>

<h2>Worked examples</h2>
<ul>
<li><strong>A 10-foot 2×6:</strong> 2 × 6 × 10 ÷ 12 = <strong>10 board feet</strong>.</li>
<li><strong>An 8-foot 1×8:</strong> 1 × 8 × 8 ÷ 12 = <strong>5⅓ board feet</strong>. Six of them are 32 board feet; at $5.35 per board foot that is $171.20.</li>
<li><strong>The calculator's starting list:</strong> four 1×6 boards 8 ft long (16 BF) plus two 2×4 boards 10 ft long (13.3 BF) total <strong>29.33 board feet</strong>.</li>
</ul>

<h2>Nominal vs actual size</h2>
<p>Dimensional softwood lumber is named by its <strong>nominal</strong> size. A "2×6" is not really 2 inches by 6 inches once it has been dried and planed. Board-foot figures for this lumber are usually calculated with the nominal size, which is why a 10-foot 2×6 is called 10 board feet. Hardwood is different: it is usually sold rough or by its rough thickness in quarters of an inch, written 4/4 (1 inch), 5/4, 6/4 and 8/4 (2 inches). Use the thickness the yard uses for pricing. If in doubt, ask whether they measure before or after surfacing.</p>

<h2>Board feet vs linear feet</h2>
<p>Many home centers sell surfaced boards by the piece or by the <strong>linear foot</strong>, which measures length only. A linear foot of a 1×12 contains much more wood than a linear foot of a 1×4. To compare prices, convert to board feet: price per linear foot × 12 ÷ (thickness × width) gives the price per board foot.</p>

<h2>Plan for waste</h2>
<p>Few projects use every inch of every board. Knots, checks, crooked edges, cuts and planing all create waste. Woodworkers commonly buy 15% to 30% more than the finished volume, more for figured or rough lumber and less for clear, surfaced stock. Add extra rows or pieces in the calculator to see how a waste allowance changes the cost.</p>

<h2>Converting to metric</h2>
<p>One board foot is 1/12 of a cubic foot, about 2.36 liters or 0.00236 cubic meters. The calculator shows the total in cubic feet and cubic meters as well, which helps when comparing with suppliers that quote by volume.</p>

<p>Framing a roof? Rafter length depends on the slope, so find it first with the <a href="/roof-pitch-calculator">roof pitch calculator</a>, which also estimates roof area in roofing squares.</p>

<h2>Limitations</h2>
<ul>
<li>Board feet measure volume, not usable yield. Your usable wood depends on grade, defects and how you cut.</li>
<li>Lumber pricing practices differ between yards. Confirm whether prices use nominal or actual dimensions.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate board feet?', a: 'Multiply thickness (inches) by width (inches) by length (feet) and divide by 12. A 10-foot 2×6 is 2 × 6 × 10 ÷ 12 = 10 board feet.' },
    { q: 'How many cubic inches are in a board foot?', a: '144: a board 1 inch thick, 12 inches wide and 12 inches long.' },
    { q: 'How many board feet are in a cubic foot?', a: '12, because a cubic foot is 1,728 cubic inches and a board foot is 144 cubic inches.' },
    { q: 'Do you use nominal or actual size for board feet?', a: 'Dimensional softwood lumber is usually calculated with nominal size. Hardwood is usually measured by its rough thickness (4/4, 8/4 and so on). Check how your lumber yard prices it.' },
  ],
  sources: [
    { name: 'Virginia Department of Forestry: Board Foot (glossary)', url: 'https://dof.virginia.gov/glossary/board-foot' },
    { name: 'University of Wisconsin–Madison Forestry Extension: What Is a Board Foot?', url: 'https://forestry.extension.wisc.edu/files/2023/05/fem_042.pdf' },
  ],
};
