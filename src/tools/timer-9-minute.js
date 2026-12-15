import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/9-minute-timer',
  name: '9 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '9 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['9 minutes timer', 'nine minute timer', 'nine minutes timer', 'timer 9 minutes', 'timer 9 minute',
    'timer for 9 minutes', 'set a timer for 9 minutes', '9 min timer', '9 minute countdown'],
  country: 'every country',
  blurb: 'A nine minute countdown with alarm for hard-cooked medium eggs, steady runs, quick tidy-ups and short tasks.',
  reviewCycle: 'stable',
  published: '2026-12-16',
  updated: '2026-12-16',
  layout: 'wide',
  title: '9 Minute Timer: Free Countdown for Eggs, Runs and Tasks',
  description: 'Free 9 minute timer with alarm. Count down nine minutes for hard-cooked medium eggs, a steady run, a tidy-up or a short task. Big digits, full screen, no sign-up.',
  h1: '9 Minute Timer',
  lede: 'Press Start and this page counts down nine minutes, then rings. It is the standing time for hard-cooked medium eggs in a well-known US recipe, and a handy short block for a run or a quick job.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/8-minute-timer', 'timers/12-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 540, name: '9 Minute Timer' }),
  content: `
<h2>Running the 9 minute timer</h2>
<ol>
<li>Hit <strong>Start</strong> or the space bar and the clock counts down from 9:00.</li>
<li>Use <strong>Pause</strong> if you are interrupted, or <strong>+1 min</strong> to stretch it to ten minutes without starting over.</li>
<li>When the alarm sounds, press <strong>Stop alarm</strong>. <strong>Reset</strong> (or the R key) loads 9:00 again for the next batch.</li>
</ol>
<p>Cooking more than one thing? Give the countdown a label such as “Eggs” in Settings so you know which pan it belongs to.</p>

<figure class="art"><img src="/assets/img/timers/9-minute-timer.svg" alt="9 minute timer clock face with nine minutes of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Nine minutes reaches just short of the 2 on the dial, 15% of the way round.</figcaption></figure>

<h2>Timer for 9 minutes: hard-cooked medium eggs</h2>
<p>The Perfect Hard-Cooked Eggs recipe from Food Hero, a programme of the Oregon State University Extension Service, also published by MedlinePlus at the US National Library of Medicine, uses a standing method rather than boiling the eggs the whole time:</p>
<ol>
<li>Put the eggs in a single layer in a pan and cover them with at least an inch of cold water.</li>
<li>Heat on high just until the water comes to a full boil.</li>
<li>Take the pan off the heat, cover it and leave the eggs in the hot water.</li>
</ol>
<p>The recipe gives the standing time by egg size: 9 minutes for medium eggs, 12 for large and 15 for extra large. So press Start on this timer as soon as you lift the pan off the heat when you are cooking medium eggs. For large eggs use the <a href="/timers/12-minute-timer">12 minute timer</a>. The Oregon State version adds a peeling tip: refrigerate eggs for 7 to 10 days before cooking them.</p>

<h2>More ways to fill nine minutes</h2>
<h3>A steady mile</h3>
<p>A nine-minute mile is a steady, sustainable pace to aim for if you are building up your running. Run until the alarm and see how far you got, or use the table below to translate the pace: at nine minutes per mile you are moving at about 6.7 miles per hour, roughly 5:35 per kilometre, and a 5K would take close to 28 minutes.</p>
<h3>A tidy-up before guests arrive</h3>
<p>Nine minutes is enough to clear a kitchen counter, load the dishwasher or blitz one room, and short enough that nobody minds helping. Turn it into a race against the alarm.</p>
<h3>Starting one small task</h3>
<p>Pick one thing you keep postponing, such as a phone call, a form or a single email, and give it nine minutes. A firm end makes it easier to begin.</p>

<h2>Nine minutes converted</h2>
<div class="table-scroll"><table><thead><tr><th>9 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">540</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.15 exactly</td></tr>
<tr><td>Share of an hour</td><td class="num">15%</td></tr>
<tr><td>Speed at a 9-minute mile</td><td class="num">6.67 mph</td></tr>
<tr><td>Same pace per kilometre</td><td class="num">about 5:35</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">54°</td></tr>
</tbody></table></div>

<h2>Set a timer for 9 minutes on any device</h2>
<p>In the kitchen, prop a phone or tablet where you can see it from the stove and pick the bell sound, which is easy to hear over an extractor fan. The countdown follows your device clock, so it stays right even if you swap to a recipe in another tab; keep the screen awake and the volume up. On a run, an armband keeps the phone close enough to hear. Because nine minutes is exactly 0.15 hours, short tasks are simple to log; the <a href="/time-card-calculator">time card calculator</a> totals them into a timesheet.</p>
<p>One minute less? Try the <a href="/timers/8-minute-timer">8 minute timer</a>. The <a href="/timers">online timers</a> page has every other length.</p>`,
  faqs: [
    { q: 'How do I set a 9 minute timer?', a: 'Press Start or the space bar on this page. It counts down from 9:00 and sounds an alarm when time is up.' },
    { q: 'How many seconds are in 9 minutes?', a: '540 seconds. Nine minutes is exactly 0.15 hours.' },
    { q: 'Are 9 minutes enough for hard-cooked eggs?', a: 'For medium eggs, yes, using the standing method from the Food Hero recipe on MedlinePlus: bring to a boil, take off the heat, cover and leave 9 minutes. Large eggs need 12 and extra large 15.' },
    { q: 'What speed is a 9-minute mile?', a: 'About 6.67 miles per hour, which is roughly 5 minutes 35 seconds per kilometre.' },
    { q: 'Can I add a minute to make it 10?', a: 'Yes. Press +1 min while the timer is running and it adds a minute without restarting.' },
  ],
  sources: [
    { name: 'MedlinePlus (US National Library of Medicine), Perfect Hard-Cooked Eggs', url: 'https://medlineplus.gov/recipes/perfect-hard-cooked-eggs' },
    { name: 'Oregon State University Extension Service (Food Hero), Perfect Hard-Cooked Eggs', url: 'https://extension.oregonstate.edu/imported-publication/perfect-hard-cooked-eggs' },
  ],
};
