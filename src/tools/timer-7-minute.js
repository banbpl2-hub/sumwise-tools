import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/7-minute-timer',
  name: '7 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '7 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['7 minutes timer', 'seven minute timer', 'seven minutes timer', 'timer 7 minutes', 'timer 7 minute', 'timer for 7 minutes',
    'time 7 minutes', 'time for 7 minutes', 'set a timer for 7 minutes', 'set timer 7 minutes', '7 min timer', '7 minute countdown'],
  country: 'every country',
  blurb: 'A seven minute countdown with alarm for the 7-minute workout, quick tidy-ups, short talks and timed tasks.',
  reviewCycle: 'stable',
  published: '2026-12-15',
  updated: '2026-12-15',
  layout: 'wide',
  title: '7 Minute Timer: Free Countdown for the 7-Minute Workout',
  description: 'Free 7 minute timer with alarm. Start a seven minute countdown for the 7-minute workout, a speech, a tidy-up or a timed task. Big digits, works offline.',
  h1: '7 Minute Timer',
  lede: 'Press Start and the clock counts down seven minutes, then rings. Use it for one circuit of the popular 7-minute workout, a short talk, a quick tidy of one room or any task you want to box in.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/8-minute-timer', 'timers/6-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 420, name: '7 Minute Timer' }),
  content: `
<h2>Using the 7 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> (or the space bar). The digits start at 7:00 and tick down once a second.</li>
<li>Need to answer the door? <strong>Pause</strong> freezes the count and <strong>Resume</strong> picks it up from the same second.</li>
<li>At zero the alarm plays and a “Time’s up” message appears. <strong>Restart</strong> begins another seven minutes straight away, which is handy when you are doing more than one round.</li>
</ol>
<p>Settings lets you type any other length, for example 6:45 or 7m 30s, and choose between the beep, bell and chime alarms.</p>

<figure class="art"><img src="/assets/img/timers/7-minute-timer.svg" alt="7 minute timer dial with a thin seven-minute wedge shaded" width="400" height="400" loading="lazy"><figcaption>Seven minutes fills a thin wedge of the dial, a little past the first hour marker.</figcaption></figure>

<h2>Timer for 7 minutes: the 7-minute workout</h2>
<p>The best-known use for this length is the bodyweight circuit published by Brett Klika and Chris Jordan in the American College of Sports Medicine’s <em>Health &amp; Fitness Journal</em> in 2013. A summary from Boston Medical Center describes it as a set of 12 exercises done as 30-second hard intervals with 10-second rests between them, and notes that the circuit can be repeated two or three times.</p>
<p>How to pair it with this page: start the 7 minute timer as you begin the first exercise and keep an eye on the seconds digits to change moves every half minute, or let a separate interval app call the moves while this clock shows how much of the whole circuit is left. When it rings, rest, then press Restart for the next round.</p>
<p>The same summary warns that very hard, short workouts are not suited to everyone, including people with high blood pressure or heart disease, and suggests checking with a doctor first. Ease into it if you are new to exercise.</p>

<h2>Other good jobs for seven minutes</h2>
<h3>Practising a short talk</h3>
<p>Many club meetings, school assignments and conference lightning slots give speakers somewhere around five to seven minutes. Rehearse with the clock running and you will learn which parts to cut long before the real day.</p>
<h3>Clearing one small space</h3>
<p>Pick a single surface, a drawer or the kitchen counter and work until the alarm. A fixed end point makes a dull job easier to start, and seven minutes is usually enough to make visible progress on one spot.</p>
<h3>Waiting periods in the kitchen</h3>
<p>Plenty of recipes call for a few minutes of simmering, resting or soaking. If yours says seven, set it here; if it gives a range, start with the shorter time and check.</p>

<h2>Seven minutes in other units</h2>
<div class="table-scroll"><table><thead><tr><th>7 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">420</td></tr>
<tr><td>Hours (decimal)</td><td class="num">about 0.117</td></tr>
<tr><td>Share of an hour</td><td class="num">about 11.7%</td></tr>
<tr><td>30-second intervals</td><td class="num">14</td></tr>
<tr><td>Three back-to-back rounds</td><td class="num">21 minutes</td></tr>
</tbody></table></div>

<h2>Set a timer for 7 minutes on any device</h2>
<p>The countdown is based on your device clock, so it stays accurate even if you switch to another tab. On a phone propped on the floor during a workout, turn the screen brightness up and press the full-screen button so the digits are readable from a mat. On a laptop, keep the lid open, because some computers pause web pages when they sleep. If the room is noisy, pick the beep sound in Settings and turn up the device volume before you start.</p>
<p>For a slightly longer block, try the <a href="/timers/8-minute-timer">8 minute timer</a>; for a shorter one, the <a href="/timers/6-minute-timer">6 minute timer</a>. Every length is listed on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I start a 7 minute timer?', a: 'Press Start or the space bar on this page. It counts down from 7:00 and sounds an alarm at zero.' },
    { q: 'How many seconds are in 7 minutes?', a: '420 seconds. As a decimal, 7 minutes is about 0.117 of an hour.' },
    { q: 'What is the 7-minute workout?', a: 'A circuit of 12 bodyweight exercises, each done hard for about 30 seconds with a short rest in between, described by Klika and Jordan in the ACSM Health & Fitness Journal in 2013.' },
    { q: 'Can I repeat the timer for several rounds?', a: 'Yes. When the alarm rings, press Restart and another seven minutes begin. Three rounds take 21 minutes plus any rest you add.' },
    { q: 'Will the timer keep running if I switch tabs?', a: 'Yes. It works from the device clock, so it stays on time in the background. Keep the device awake so the alarm can play.' },
  ],
  sources: [
    { name: 'Boston Medical Center (via Boston University Wellness), The 4 Minute and 7 Minute Workout: Too good to be true?', url: 'https://www.bu.edu/wellness/files/2015/06/The-4-Minute-and-7-Minute-Workout.pdf' },
  ],
};
