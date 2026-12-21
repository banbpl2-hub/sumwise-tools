export default {
  slug: 'radical-calculator',
  name: 'Radical Calculator',
  category: 'education-calculators',
  primaryKeyword: 'radical calculator',
  secondaryKeywords: ['simplify radicals calculator', 'simplest radical form calculator', 'square root simplifier', 'simplify square roots', 'cube root simplifier'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-21',
  updated: '2026-12-21',
  blurb: 'Simplify square roots, cube roots and any nth root to simplest radical form, with the prime factor steps and the decimal value.',
  title: 'Radical Calculator: Simplify Square and Nth Roots',
  description: 'Free radical calculator. Simplify square roots, cube roots and nth roots to simplest radical form, with step-by-step prime factoring and the decimal value.',
  h1: 'Radical Calculator',
  lede: 'Put any square root, cube root or higher root into simplest radical form. Enter the number under the root (the radicand) and the index, and the calculator factors it, pulls out every perfect power, shows each step and gives the decimal value, so you can check homework rather than just copy an answer.',
  script: '/assets/js/ui/radical.js',
  related: ['standard-error-calculator', 'parallel-resistor-calculator', 'gpa-calculator-high-school'],
  calculator: `
<form class="panel" id="rd-form" novalidate aria-labelledby="rd-h">
  <h2 id="rd-h">Your radical</h2>
  <div class="row3">
    <div class="field"><label for="rd-c">Coefficient <span class="muted">(number in front)</span></label><input id="rd-c" type="number" inputmode="decimal" step="any" value="1"></div>
    <div class="field"><label for="rd-n">Index (which root)</label><input id="rd-n" type="number" inputmode="numeric" min="2" max="20" step="1" value="2"><span class="hint">2 = square root, 3 = cube root</span></div>
    <div class="field"><label for="rd-r">Radicand (number under the root)</label><input id="rd-r" type="number" inputmode="numeric" step="1" value="72"><span class="hint">Whole number; negatives allowed</span></div>
  </div>
  <p class="error" id="rd-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="rd-res">
  <h2 id="rd-res">Simplest radical form</h2>
  <p class="big-label" id="rd-q">—</p>
  <p class="big" id="rd-out">—</p>
  <p class="muted small" id="rd-sub"></p>
  <ol class="small" id="rd-steps"></ol>
</section>`,
  content: `
<h2>What “simplest radical form” means</h2>
<p>A radical is in simplest form when the number under the root has no factor that is a perfect power of the index: no perfect square under a square root, no perfect cube under a cube root, and so on. OpenStax’s <em>Intermediate Algebra 2e</em> compares it to reducing a fraction: just as a fraction is simplified when the top and bottom share no common factor, a radical is simplified when nothing more can come out of the root.</p>
<p>The tool behind it is the <strong>product property of roots</strong>: the nth root of a product equals the product of the nth roots. If the radicand contains a factor that is a perfect nth power, that factor’s root can be written outside the radical sign.</p>
<div class="formula">ⁿ√(a × b) = ⁿ√a × ⁿ√b
√72  = √(36 × 2) = √36 × √2 = 6√2
∛54  = ∛(27 × 2) = ∛27 × ∛2 = 3∛2</div>

<h2>How the calculator simplifies a radical</h2>
<ol>
<li><strong>Prime factorisation.</strong> The radicand is broken into primes. 72 = 2³ × 3².</li>
<li><strong>Pull out groups.</strong> Every complete group of <em>n</em> identical primes comes out as one factor. For a square root, 2³ is 2² × 2, so one 2 comes out and one stays; 3² comes out completely as 3. The result is 2 × 3 = 6 outside and 2 inside: 6√2.</li>
<li><strong>Reduce the index if possible.</strong> If every leftover exponent shares a factor with the index, the root itself can be simplified. ∜9 = ∜3², and 2 divides both the 4 and the exponent, so ∜9 = √3.</li>
<li><strong>Handle signs.</strong> An odd root of a negative number is negative: ∛−16 = −2∛2. An even root of a negative number is not a real number, so the calculator writes it with <em>i</em>, the imaginary unit: √−50 = 5i√2.</li>
<li><strong>Multiply by any coefficient.</strong> 3√12 = 3 × 2√3 = 6√3.</li>
</ol>

<h2>Worked examples</h2>
<div class="table-scroll"><table><thead><tr><th>Radical</th><th>Factored</th><th>Simplest form</th><th class="num">Decimal</th></tr></thead><tbody>
<tr><td>√72</td><td>√(2³ × 3²)</td><td>6√2</td><td class="num">8.4853</td></tr>
<tr><td>√50</td><td>√(2 × 5²)</td><td>5√2</td><td class="num">7.0711</td></tr>
<tr><td>3√12</td><td>3√(2² × 3)</td><td>6√3</td><td class="num">10.3923</td></tr>
<tr><td>∛54</td><td>∛(2 × 3³)</td><td>3∛2</td><td class="num">3.7798</td></tr>
<tr><td>∛−16</td><td>∛(−1 × 2⁴)</td><td>−2∛2</td><td class="num">−2.5198</td></tr>
<tr><td>∜48</td><td>∜(2⁴ × 3)</td><td>2∜3</td><td class="num">2.6321</td></tr>
<tr><td>⁶√64</td><td>⁶√2⁶</td><td>2</td><td class="num">2</td></tr>
<tr><td>√17</td><td>17 is prime</td><td>√17</td><td class="num">4.1231</td></tr>
</tbody></table></div>

<h2>Perfect squares and cubes worth memorising</h2>
<p>Simplifying by hand is much faster if you recognise the common perfect powers. Look for the largest one that divides the radicand.</p>
<ul>
<li><strong>Squares:</strong> 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225.</li>
<li><strong>Cubes:</strong> 8, 27, 64, 125, 216, 343, 512, 729, 1,000.</li>
<li><strong>Fourth powers:</strong> 16, 81, 256, 625.</li>
</ul>
<p>If you only spot a smaller perfect square first, that is fine: √72 = √(4 × 18) = 2√18 = 2√(9 × 2) = 6√2. You reach the same answer in more steps, which is why prime factorisation is the reliable method.</p>

<h2>Common mistakes</h2>
<ul>
<li><strong>Adding under a root.</strong> √(9 + 16) is √25 = 5, not √9 + √16 = 7. The product property works for multiplication only.</li>
<li><strong>Stopping too early.</strong> 2√18 is not simplest form, because 18 still contains the perfect square 9.</li>
<li><strong>Losing the sign.</strong> Cube roots of negative numbers are real and negative; square roots of negative numbers are imaginary.</li>
<li><strong>Rounding too soon.</strong> Keep the exact radical through a calculation and convert to a decimal at the end.</li>
</ul>

<h2>Limits of this calculator</h2>
<p>It simplifies a single radical with a whole-number radicand up to one trillion and an index from 2 to 20. It does not simplify variables (such as √(x³y²)), fractions under a root, or sums of radicals. For fractions, simplify the numerator and denominator separately with the quotient property and rationalise the denominator if your course asks for it.</p>`,
  faqs: [
    { q: 'What is the simplest radical form of √72?', a: '6√2. Since 72 = 36 × 2 and √36 = 6, √72 = 6√2, which is about 8.485.' },
    { q: 'How do you simplify a cube root?', a: 'Factor the number and take out every group of three equal factors. For example ∛54 = ∛(27 × 2) = 3∛2.' },
    { q: 'Can you take the square root of a negative number?', a: 'Not as a real number. In the complex numbers √−1 is written i, so √−50 = 5i√2. Cube roots of negative numbers are real: ∛−8 = −2.' },
    { q: 'Why does the calculator change ∜9 to √3?', a: 'Because 9 = 3², and the fourth root of a square is a square root: ∜(3²) = 3^(2/4) = 3^(1/2) = √3.' },
  ],
  sources: [
    { name: 'OpenStax Intermediate Algebra 2e, 8.2 Simplify Radical Expressions', url: 'https://openstax.org/books/intermediate-algebra-2e/pages/8-2-simplify-radical-expressions' },
    { name: 'OpenStax College Algebra 2e, 1.3 Radicals and Rational Exponents', url: 'https://openstax.org/books/college-algebra-2e/pages/1-3-radicals-and-rational-exponents' },
  ],
};
