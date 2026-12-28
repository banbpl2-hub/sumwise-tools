export default {
  // 2026-12-28: hidden from Google (noindex, out of sitemap) during the indexing recovery; page stays live.
  noindex: true,
  slug: 'dog-pregnancy-calculator',
  name: 'Dog Pregnancy Calculator',
  category: 'health-calculators',
  primaryKeyword: 'dog pregnancy calculator',
  secondaryKeywords: ['dog due date calculator', 'dog gestation calculator', 'whelping calculator', 'how long are dogs pregnant', 'puppy due date calculator'],
  country: 'US · UK · CA · AU',
  reviewCycle: 'stable',
  published: '2026-12-19',
  updated: '2026-12-19',
  blurb: 'Estimate a dog’s whelping window from the breeding date, LH surge or diestrus, using the Merck Veterinary Manual’s gestation ranges.',
  title: 'Dog Pregnancy Calculator: Whelping Due Date',
  description: 'Free dog pregnancy calculator. Estimate the whelping window from the breeding date, LH surge or first day of diestrus, with vet-sourced gestation ranges.',
  h1: 'Dog Pregnancy Calculator',
  lede: 'Find out when your dog’s puppies are due. Enter the date of the first breeding, or a more precise date from your veterinarian’s ovulation timing, and the calculator gives the expected whelping window using the gestation ranges in the Merck Veterinary Manual.',
  script: '/assets/js/ui/dog-pregnancy.js',
  related: ['implantation-calculator', 'water-intake-calculator', 'prorated-rent-calculator'],
  calculator: `
<form class="panel" id="dp-form" novalidate aria-labelledby="dp-h">
  <h2 id="dp-h">Your dog’s dates</h2>
  <div class="field"><label for="dp-basis">The date I know is</label><select id="dp-basis">
    <option value="breeding">The first breeding (mating or insemination)</option>
    <option value="lh">The LH surge or first progesterone rise (from vet tests)</option>
    <option value="diestrus">The first day of diestrus (from vaginal cytology)</option></select></div>
  <div class="field"><label for="dp-date">Date</label><input id="dp-date" type="date"></div>
  <p class="error" id="dp-err" role="alert"></p>
</form>
<section class="panel results" aria-live="polite" aria-labelledby="dp-res">
  <h2 id="dp-res">Result</h2>
  <p class="big-label">Expected whelping window</p>
  <p class="big" id="dp-out">—</p>
  <dl class="kv" id="dp-kv"></dl>
</section>`,
  content: `
<h2>How long are dogs pregnant?</h2>
<p>The answer depends on which date you count from. Dogs can mate several days before they ovulate, their eggs need time to mature after ovulation, and sperm can survive in the reproductive tract for days. So the breeding date is only a loose guide to when conception actually happened. The Merck Veterinary Manual gives three normal ranges for gestation in dogs:</p>
<div class="table-scroll"><table><thead><tr><th>Counted from</th><th class="num">Normal gestation</th><th>How the date is found</th></tr></thead><tbody>
<tr><td>First breeding the female accepted</td><td class="num">58–72 days</td><td>Your own records</td></tr>
<tr><td>LH surge or first rise in progesterone</td><td class="num">64–66 days</td><td>Blood progesterone tests by a veterinarian</td></tr>
<tr><td>First day of diestrus</td><td class="num">56–58 days</td><td>Vaginal cytology by a veterinarian</td></tr>
</tbody></table></div>
<p>The breeding-date range is two weeks wide because breeding and conception do not line up closely; the manual says breeding dates cannot predict whelping accurately. If your veterinarian timed ovulation with progesterone tests, use that date for a window of only three days.</p>

<h2>How the dog due date calculator works</h2>
<p>The calculator adds the matching range to the date you enter:</p>
<div class="formula">From first breeding: due date = breeding date + 58 to 72 days
From the LH surge:    due date = LH surge date + 64 to 66 days
From diestrus:        due date = first day of diestrus + 56 to 58 days</div>
<p>Example: a female first bred on March 1, 2027 would be expected to whelp between April 28 and May 12. If progesterone testing put her LH surge on March 1 instead, the window narrows to May 4 to May 6. If diestrus began on March 1, puppies would be due from April 26 to April 28.</p>

<h2>Confirming the pregnancy</h2>
<p>A due date only means something once the pregnancy is confirmed. According to the Merck Veterinary Manual:</p>
<ul>
<li><strong>Ultrasound</strong> is the most useful test. It is best done at 25 to 35 days of gestation, and it can show whether the puppies are alive. Before about 21 days, it can miss a pregnancy.</li>
<li><strong>A relaxin blood test</strong> can detect a pregnancy from about 22 to 27 days of gestation.</li>
<li><strong>X-rays</strong> show the puppies’ skeletons from about day 42 to 45, and late X-rays after day 55 are the best way to count the litter, which helps you know when whelping is finished.</li>
</ul>
<p>Changes in the teats, weight gain and a bigger belly are not reliable signs on their own.</p>

<h2>Signs that whelping is close</h2>
<p>In most dogs, rectal temperature drops for a short time 8 to 24 hours before whelping, linked to a fall in progesterone. Taking her temperature regularly during the last week makes the drop easier to spot. Labor usually starts within about a day of progesterone falling below 2 ng/mL, which your veterinarian can measure. Nesting, restlessness and loss of appetite are common but less precise signs.</p>

<h2>When to call your veterinarian</h2>
<p>Talk to your veterinarian before the due window about what is normal for your dog’s breed and size, and agree a plan for whelping. Call them promptly if your dog goes past the end of her window without signs of labor, or if anything about the labor worries you: the Merck manual warns that waiting too long can cost puppies’ lives, just as intervening too early can harm them. It also notes that a planned cesarean is safest after day 62 of gestation, so accurate dates matter.</p>

<h2>Limitations</h2>
<ul>
<li>This calculator estimates dates. It does not diagnose pregnancy or problems with a pregnancy.</li>
<li>If the female was bred on several days, enter the first one; the window then covers the later breedings as well.</li>
<li>Your veterinarian’s ovulation timing, when available, is more accurate than any breeding-date estimate.</li>
</ul>`,
  faqs: [
    { q: 'How long is a dog pregnant?', a: 'About 58 to 72 days counted from the first breeding, or 64 to 66 days counted from the LH surge measured by a veterinarian, according to the Merck Veterinary Manual.' },
    { q: 'Why is the due date range so wide?', a: 'Dogs can mate days before they ovulate, and sperm survive for several days, so the breeding date does not show exactly when conception happened. Progesterone testing narrows the window to about three days.' },
    { q: 'When can a vet confirm my dog is pregnant?', a: 'Ultrasound works best at 25 to 35 days of gestation, a relaxin blood test from about 22 to 27 days, and X-rays after about day 42 to 45.' },
    { q: 'How do I know my dog is about to give birth?', a: 'Her rectal temperature usually drops for a short time 8 to 24 hours before whelping. Restlessness, nesting and loss of appetite are common too.' },
  ],
  sources: [
    { name: 'Merck Veterinary Manual: Whelping and Queening in Bitches and Queens', url: 'https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/whelping-and-queening-in-bitches-and-queens' },
    { name: 'Merck Veterinary Manual: Pregnancy Determination in Bitches and Queens', url: 'https://www.merckvetmanual.com/management-and-nutrition/management-of-reproduction-dogs-and-cats/pregnancy-determination-in-bitches-and-queens' },
    { name: 'American Kennel Club: How Long Are Dogs Pregnant?', url: 'https://www.akc.org/expert-advice/dog-breeding/breeding-tips-best-practices/how-long-are-dogs-pregnant/' },
  ],
};
