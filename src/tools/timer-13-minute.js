import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/13-minute-timer',
  name: '13 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '13 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['13 minutes timer', 'thirteen minute timer', 'thirteen minutes timer', 'timer 13 minutes', 'timer 13 minute',
    'timer for 13 minutes', 'set a timer for 13 minutes', '13 min timer', '13 minute countdown'],
  country: 'every country',
  blurb: 'A thirteen minute countdown with alarm for simmering quinoa, a brisk walking mile and short timed tasks.',
  reviewCycle: 'stable',
  published: '2026-12-17',
  updated: '2026-12-17',
  layout: 'wide',
  title: '13 Minute Timer: Free Countdown for Quinoa and Walks',
  description: 'Free 13 minute timer with alarm. Count down thirteen minutes for simmering quinoa, a brisk walking mile or a short task. Big digits, full screen, no sign-up.',
  h1: '13 Minute Timer',
  lede: 'Press Start and this page counts down thirteen minutes, then sounds an alarm. It sits in the middle of the usual simmering time for quinoa and is about how long a brisk walker takes to cover a mile.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/12-minute-timer', 'timers/15-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 780, name: '13 Minute Timer' }),
  content: `
<h2>How to use the 13 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> or tap the space bar; the clock runs down from 13:00.</li>
<li><strong>Pause</strong> freezes the countdown and <strong>+1 min</strong> extends it to fourteen minutes on the fly.</li>
<li>At zero the alarm plays until you press <strong>Stop alarm</strong>. <strong>Reset</strong> or the R key brings back 13:00.</li>
</ol>
<p>A label such as “Quinoa” or “Walk” in Settings appears above the digits, which helps if you have several timers open in different tabs.</p>

<figure class="art"><img src="/assets/img/timers/13-minute-timer.svg" alt="13 minute timer clock face with thirteen minutes of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Thirteen minutes sweeps the dial from 12 to just past the 2.</figcaption></figure>

<h2>Timer for 13 minutes: cooking quinoa</h2>
<p>The Whole Grains Council cooking guide from Oldways lists quinoa at 12 to 15 minutes, using one cup of grain to two cups of water, and a cooking handout from the US Department of Veterans Affairs gives a range of 12 to 20 minutes. Thirteen minutes is a sensible first check inside both ranges. The basic method:</p>
<ol>
<li>Rinse the quinoa, then bring it to the boil with the water in a covered pan.</li>
<li>Turn the heat down to a gentle simmer and press Start.</li>
<li>When the alarm rings, check that the water has been absorbed and the grains have turned translucent. If not, give it another minute or two with <strong>+1 min</strong>.</li>
</ol>
<p>Bulgur, which the same guides list at 10 to 12 minutes, is usually done before the timer ends, so check it early; for exactly twelve minutes there is a <a href="/timers/12-minute-timer">12 minute timer</a>.</p>

<h2>A brisk walking mile in 13 minutes</h2>
<p>The CDC counts walking briskly, at 2.5 miles per hour or faster, as moderate-intensity activity. Walking a mile in thirteen minutes works out to about 4.6 miles per hour, comfortably above that threshold. Start the timer at your front door and see where you are when it rings; repeat the route a few times a week and the distance you cover is an easy way to track progress. A 5K walked at this pace takes a little over 40 minutes.</p>

<h2>Other good uses for thirteen minutes</h2>
<ul>
<li><strong>A short presentation slot.</strong> Speakers who are told to keep it under a quarter of an hour can rehearse to 13 minutes and leave room for one question.</li>
<li><strong>One reading chapter.</strong> Thirteen minutes is long enough to finish a short chapter or a long article without skimming.</li>
<li><strong>A focused clean-up.</strong> Pick one space, such as a desk or a car interior, and stop when the alarm goes.</li>
</ul>

<h2>13 minutes in other units</h2>
<div class="table-scroll"><table><thead><tr><th>13 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">780</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.2167</td></tr>
<tr><td>Share of an hour</td><td class="num">21.7%</td></tr>
<tr><td>Speed at a 13-minute mile</td><td class="num">4.62 mph</td></tr>
<tr><td>Same pace per kilometre</td><td class="num">about 8:05</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">78°</td></tr>
</tbody></table></div>

<h2>Set a timer for 13 minutes on any device</h2>
<p>In the kitchen, a tablet leaning against the splashback is easier to glance at than a phone in a pocket; choose the bell sound so the alarm carries over the hob fan. Out walking, keep the phone in a pocket or armband with the volume up, because silent mode can block web audio. The timer counts from your device clock, so it stays accurate when you switch apps or tabs. Short work blocks of 13 minutes come to 0.22 of an hour each, and the <a href="/time-card-calculator">time card calculator</a> totals them if you track time for clients.</p>
<p>Prefer a round number? Try the <a href="/timers/15-minute-timer">15 minute timer</a>, or pick another length on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I start a 13 minute timer?', a: 'Press Start or the space bar on this page. It counts down from 13:00 and rings when the time runs out.' },
    { q: 'How many seconds are in 13 minutes?', a: '780 seconds. As a decimal, 13 minutes is about 0.2167 hours.' },
    { q: 'Is 13 minutes long enough to cook quinoa?', a: 'Usually, yes. The Whole Grains Council guide lists 12 to 15 minutes of simmering for one cup of quinoa in two cups of water. Check that the water has been absorbed and add a minute if needed.' },
    { q: 'How fast is a 13 minute mile?', a: 'About 4.6 miles per hour, or roughly 8 minutes 5 seconds per kilometre. That is a brisk walk, well above the 2.5 mph the CDC uses for moderate-intensity walking.' },
    { q: 'Can I change the alarm sound?', a: 'Yes. Open Settings under the timer and choose chime, beep, bell or a silent flash.' },
  ],
  sources: [
    { name: 'Oldways Whole Grains Council, Cooking Whole Grains', url: 'https://oldwayspt.org/wp-content/uploads/2024/05/WGC-CookingWholeGrains_1.pdf' },
    { name: 'US Department of Veterans Affairs Nutrition and Food Services, Cooking Whole Grains', url: 'https://www.nutrition.va.gov/docs/UpdatedPatientEd/CookingWholeGrains2018.pdf' },
    { name: 'Centers for Disease Control and Prevention, How to Measure Physical Activity Intensity', url: 'https://www.cdc.gov/physical-activity-basics/measuring/index.html' },
  ],
};
