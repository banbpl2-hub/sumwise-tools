import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/2-hour-timer',
  name: '2 Hour Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '2 hour timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['2 hours timer', 'two hour timer', 'two hours timer', 'timer 2 hours', 'timer 2 hour', 'timer for 2 hours',
    'set a timer for 2 hours', '2 hr timer', '2 hour countdown', '120 minute timer', 'timer 120 minutes'],
  country: 'every country',
  blurb: 'A two hour countdown with alarm for the food safety 2-hour rule, sunscreen reapplication, long study blocks and exams.',
  reviewCycle: 'stable',
  published: '2026-12-17',
  updated: '2026-12-19',
  layout: 'wide',
  title: '2 Hour Timer: Free 120 Minute Countdown with Alarm',
  description: 'Free 2 hour timer with alarm. Count down 120 minutes for the food safety 2-hour rule, sunscreen reapplication, a long study block or a mock exam. No sign-up.',
  h1: '2 Hour Timer',
  lede: 'Press Start and this page counts down two hours, then rings. Two hours is the limit food safety agencies give for leaving perishable food out, and the longest gap the FDA advises between coats of sunscreen.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/60-minute-timer', 'timers/3-hour-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 7200, name: '2 Hour Timer' }),
  content: `
<h2>Running the 2 hour timer</h2>
<ol>
<li>Press <strong>Start</strong> or the space bar. The display shows 2:00:00 and counts down in hours, minutes and seconds.</li>
<li><strong>Pause</strong> keeps your place if you need to stop the clock; <strong>+1 min</strong> adds time without a restart.</li>
<li>When the alarm sounds, press <strong>Stop alarm</strong>. <strong>Reset</strong> or the R key returns to 2:00:00.</li>
</ol>
<p>Because two hours is a long wait, keep the tab open and check that your sound is on before you walk away. The finish time is fixed from your device clock when you press Start, so the countdown stays correct even if the page sits in the background.</p>

<figure class="art"><img src="/assets/img/timers/2-hour-timer.svg" alt="2 hour timer clock face with the first two hours of a twelve hour dial shaded" width="400" height="400" loading="lazy"><figcaption>On a twelve-hour dial, two hours fills one sixth of the face, from 12 to 2.</figcaption></figure>

<h2>Timer for 2 hours: the food safety 2-hour rule</h2>
<p>The US Department of Agriculture's Food Safety and Inspection Service says perishable food should not be left out for more than 2 hours at room temperature, or 1 hour when the temperature is above 90 °F, and that food left out longer should be thrown away. A 2 hour timer is a practical reminder at a buffet, a party or a picnic table:</p>
<ul>
<li>Start the timer when the platters go out, not when guests arrive.</li>
<li>When it rings, put leftovers in the fridge or discard them.</li>
<li>On a hot day above 90 °F, use the <strong>Settings</strong> box to set 1:00:00 instead.</li>
</ul>
<p>For anything where a missed alarm matters, set your phone's own clock app as a backup as well.</p>

<h2>Sunscreen: reapply every two hours</h2>
<p>The US Food and Drug Administration advises reapplying sunscreen at least every two hours, and more often if you are swimming or sweating. A day at the beach or the pool goes by quickly, so start this timer right after you put sunscreen on and restart it each time you top up. After a swim, reapply straight away rather than waiting for the alarm.</p>

<h2>Long study blocks, exams and screen breaks</h2>
<p>If your exam or mock paper is two hours long, this timer lets you sit a full practice paper under real conditions. It also works as an upper bound for a deep revision session: one long block with a planned stop is often more productive than an open-ended evening. If you split the time, two 50-minute blocks with breaks fit inside it, as does a feature-length film.</p>

<p>For a full MBE practice session or another three-hour exam block, switch to the <a href="/timers/3-hour-timer">3 hour timer</a>.</p>

<h2>2 hours converted</h2>
<div class="table-scroll"><table><thead><tr><th>2 hours equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Minutes</td><td class="num">120</td></tr>
<tr><td>Seconds</td><td class="num">7,200</td></tr>
<tr><td>Share of a day</td><td class="num">1/12 (8.33%)</td></tr>
<tr><td>Half-hour blocks</td><td class="num">4</td></tr>
<tr><td>Share of a 40-hour work week</td><td class="num">5%</td></tr>
<tr><td>Angle on a 12-hour dial</td><td class="num">60°</td></tr>
</tbody></table></div>

<h2>Set a timer for 2 hours on any device</h2>
<p>On a laptop, keep the lid open and plugged in so the computer does not go to sleep before the alarm. On a phone, the page asks the screen to stay on where the browser supports it, but battery saver can override that, so a charger helps for the full two hours. Silent mode may block web sounds; if you cannot have sound, choose the flash-only alarm and keep the screen in view. Logging a two-hour shift or task? The <a href="/time-card-calculator">time card calculator</a> turns start and end times into totals.</p>
<p>Need less time? The <a href="/timers/45-minute-timer">45 minute timer</a> and <a href="/timers/30-minute-timer">30 minute timer</a> are one click away, and the <a href="/timers">online timers</a> page lists every length.</p>`,
  faqs: [
    { q: 'How do I set a 2 hour timer?', a: 'Press Start or the space bar on this page. It counts down from 2:00:00 and plays an alarm when the two hours are up.' },
    { q: 'How many minutes and seconds are in 2 hours?', a: '120 minutes, or 7,200 seconds. Two hours is one twelfth of a day.' },
    { q: 'What is the 2-hour rule for food?', a: 'USDA food safety guidance says perishable food should not sit at room temperature for more than 2 hours, or 1 hour when it is above 90 °F. After that it should be discarded.' },
    { q: 'How often should I reapply sunscreen?', a: 'The FDA says at least every two hours, and more often if you are swimming or sweating.' },
    { q: 'Will a 2 hour timer still ring if my screen locks?', a: 'The countdown stays accurate, but a locked phone or sleeping laptop may stop sound from playing. Keep the screen on and the tab open, or use your device clock app as a backup.' },
  ],
  sources: [
    { name: 'USDA Food Safety and Inspection Service, Keep Food Safe! Food Safety Basics', url: 'https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/steps-keep-food-safe' },
    { name: 'US Food and Drug Administration, Sunscreen: How to Help Protect Your Skin from the Sun', url: 'https://www.fda.gov/drugs/understanding-over-counter-medicines/sunscreen-how-help-protect-your-skin-sun' },
  ],
};
