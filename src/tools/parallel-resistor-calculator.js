export default {
  slug: 'parallel-resistor-calculator',
  name: 'Parallel Resistor Calculator',
  category: 'education-calculators',
  primaryKeyword: 'parallel resistor calculator',
  secondaryKeywords: ['resistors in parallel calculator', 'parallel resistance calculator', 'equivalent resistance calculator', 'parallel circuit calculator'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-18',
  blurb: 'Equivalent resistance of resistors in parallel, with branch currents and power, or the resistor you need for a target.',
  title: 'Parallel Resistor Calculator: Equivalent Resistance',
  description: 'Free parallel resistor calculator. Find the equivalent resistance of any number of resistors in parallel, the current and power in each branch, or a missing resistor.',
  h1: 'Parallel Resistor Calculator',
  lede: 'Add the resistors connected in parallel, in ohms, kilohms or megohms, to get the equivalent resistance. Enter a supply voltage to see the total current and the current and power in each branch, or work backwards to the resistor you need for a target value.',
  script: '/assets/js/ui/parallel-resistor.js',
  related: ['wire-gauge-calculator', 'act-score-calculator', 'sat-score-calculator'],
  calculator: `
<form class="panel" id="pr-form" novalidate aria-labelledby="pr-in">
  <h2 id="pr-in">Resistors in parallel</h2>
  <div class="table-scroll"><table class="tc-table bf-table">
    <thead><tr><th>Resistance</th><th>Unit</th><th class="num">Current</th><th class="num">Power</th><th><span class="sr">Remove</span></th></tr></thead>
    <tbody id="pr-rows"></tbody></table></div>
  <div class="btn-row"><button type="button" class="btn ghost small" id="pr-add">+ Add a resistor</button></div>
  <div class="row2" style="margin-top:14px">
    <div class="field"><label for="pr-v">Supply voltage <span class="muted">(optional)</span></label><div class="affix post"><input id="pr-v" type="number" inputmode="decimal" min="0" step="0.1" value="3"><span class="suf">V</span></div></div>
    <div class="field"><label for="pr-t">Target resistance <span class="muted">(optional)</span></label><div class="affix post"><input id="pr-t" type="number" inputmode="decimal" min="0" step="any" placeholder="e.g. 4"><span class="suf">Ω</span></div><span class="hint">Shows the resistor to add in parallel to reach it</span></div>
  </div>
  <p class="error" id="pr-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="pr-res">
  <h2 id="pr-res">Result</h2>
  <p class="big-label">Equivalent resistance</p>
  <p class="big" id="pr-out">—</p>
  <dl class="kv" id="pr-kv"></dl>
</section>`,
  content: `
<h2>The parallel resistor formula</h2>
<p>Resistors are in parallel when each one connects across the same two points, so each has the full supply voltage across it and the current splits between them. The equivalent resistance is the single resistor that would draw the same total current. For any number of resistors in parallel:</p>
<div class="formula">1 / R<sub>eq</sub> = 1 / R₁ + 1 / R₂ + … + 1 / R<sub>N</sub>
R<sub>eq</sub> = 1 ÷ (1/R₁ + 1/R₂ + … + 1/R<sub>N</sub>)

Two resistors:        R<sub>eq</sub> = (R₁ × R₂) ÷ (R₁ + R₂)
N identical resistors: R<sub>eq</sub> = R ÷ N</div>
<p>Because every extra branch gives current another path, the equivalent resistance of a parallel group is always <strong>less than the smallest resistor</strong> in it. That is a quick check on any answer: if your result is larger than the smallest value, something has gone wrong.</p>

<h2>Worked example</h2>
<p>Three resistors of 10 Ω, 25 Ω and 15 Ω are connected in parallel across a 3 V battery.</p>
<ul>
<li><strong>Equivalent resistance:</strong> 1/10 + 1/25 + 1/15 = 0.1 + 0.04 + 0.0667 = 0.2067, so R<sub>eq</sub> = 1 ÷ 0.2067 = <strong>4.84 Ω</strong>.</li>
<li><strong>Total current:</strong> 3 V ÷ 4.84 Ω = <strong>0.62 A</strong>.</li>
<li><strong>Branch currents:</strong> 3 ÷ 10 = 0.30 A, 3 ÷ 25 = 0.12 A and 3 ÷ 15 = 0.20 A. They add up to 0.62 A, as Kirchhoff's current rule requires.</li>
<li><strong>Power:</strong> each branch dissipates V² ÷ R: 0.9 W, 0.36 W and 0.6 W, for 1.86 W in total.</li>
</ul>
<p>This is the same example used in the OpenStax <em>Physics</em> textbook, so you can check the calculator against it.</p>

<h2>Finding a missing resistor</h2>
<p>Sometimes you need a value you don't have, and the fix is to put another resistor in parallel. Rearranging the formula gives the resistor to add:</p>
<div class="formula">R<sub>add</sub> = 1 ÷ (1/R<sub>target</sub> − 1/R<sub>existing</sub>)</div>
<p>For example, to get 100 Ω from a 150 Ω resistor, add 1 ÷ (1/100 − 1/150) = <strong>300 Ω</strong> in parallel. The target must be lower than what you already have, because adding a parallel branch can only lower the resistance.</p>

<h2>Parallel vs series</h2>
<div class="table-scroll"><table><thead><tr><th></th><th>Series</th><th>Parallel</th></tr></thead><tbody>
<tr><td>Equivalent resistance</td><td>Sum of the resistors</td><td>Reciprocal of the sum of reciprocals</td></tr>
<tr><td>Compared with the parts</td><td>Larger than the largest</td><td>Smaller than the smallest</td></tr>
<tr><td>Same in every resistor</td><td>Current</td><td>Voltage</td></tr>
<tr><td>If one fails open</td><td>The whole circuit stops</td><td>Other branches keep working</td></tr>
</tbody></table></div>
<p>The calculator also shows the series total of the same resistors for comparison. Household wiring is a familiar parallel circuit: each appliance gets the full voltage and works independently of the others.</p>

<h2>Practical tips</h2>
<ul>
<li><strong>Power ratings:</strong> check each resistor's wattage. In parallel, the smallest resistor carries the most current and dissipates the most power.</li>
<li><strong>Tolerance:</strong> real resistors are within a tolerance, often ±1% or ±5%, so measured values will differ slightly from the calculation.</li>
<li><strong>Units:</strong> 1 kΩ = 1,000 Ω and 1 MΩ = 1,000,000 Ω. Mixing units is the most common mistake in homework answers.</li>
</ul>`,
  faqs: [
    { q: 'How do you calculate resistors in parallel?', a: 'Add the reciprocals of the resistances, then take the reciprocal of the total: R_eq = 1 ÷ (1/R₁ + 1/R₂ + …).' },
    { q: 'What is the equivalent of two resistors in parallel?', a: 'The product divided by the sum: (R₁ × R₂) ÷ (R₁ + R₂). Two 100 Ω resistors give 50 Ω.' },
    { q: 'Why is parallel resistance lower than the smallest resistor?', a: 'Each branch adds another path for current, so the total current rises and the combined resistance falls.' },
    { q: 'What is the resistance of 10, 25 and 15 ohms in parallel?', a: 'About 4.84 Ω. Across 3 V, the total current is about 0.62 A.' },
    { q: 'Is voltage the same across parallel resistors?', a: 'Yes. Every resistor in a parallel group has the same voltage across it; the current divides between them.' },
  ],
  sources: [
    { name: 'OpenStax Physics, 19.3 Parallel Circuits', url: 'https://openstax.org/books/physics/pages/19-3-parallel-circuits' },
    { name: 'OpenStax University Physics Volume 2, 10.2 Resistors in Series and Parallel', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel' },
  ],
};
