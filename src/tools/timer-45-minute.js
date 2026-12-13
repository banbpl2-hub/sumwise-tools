import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/45-minute-timer',
  name: '45 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '45 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['45 minutes timer', 'timer 45 minutes', 'timer for 45 minutes', 'time for 45 minutes', 'forty five minute timer',
    'set a timer for 45 minutes', 'set a 45 minute timer', 'set timer for 45 minutes', '45 min timer', '45 minute countdown'],
  country: 'every country',
  blurb: 'A 45 minute countdown with alarm for lessons, study blocks, workouts and baking.',
  reviewCycle: 'stable',
  published: '2026-12-14',
  updated: '2026-12-14',
  layout: 'wide',
  title: '45 Minute Timer: Free Countdown for Classes and Workouts',
  description: 'Free 45 minute timer with alarm. Start a three-quarter-hour countdown for a lesson, study block, gym session or bake. Full screen, custom sounds, no sign-up.',
  h1: '45 Minute Timer',
  lede: 'Press Start for a 45 minute countdown that rings when the time is up. It is a natural length for a school lesson, a deep-work block, a gym session or a dish in the oven.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/25-minute-timer', 'timers/15-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 2700, name: '45 Minute Timer' }),
  content: `
<h2>How to use the 45 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> (or the space bar). The clock begins at 45:00 and counts down to zero.</li>
<li>Glance at the line under the digits to see the exact clock time the timer will end, which is useful when you are planning the rest of your afternoon around it.</li>
<li>When the alarm sounds, press <strong>Stop alarm</strong>. If you need a little longer, <strong>+1 min</strong> adds time without losing your place.</li>
</ol>
<p>Forty-five minutes is long enough that you may wander away from the screen. Turn on “Repeat alarm until stopped” in Settings so the sound keeps going until you come back.</p>

<figure class="art"><img src="/assets/img/timers/45-minute-timer.svg" alt="45 minute timer clock face with three quarters of the dial shaded" width="400" height="400" loading="lazy"><figcaption>A 45 minute timer sweeps three quarters of the way around the clock, from 12 to 9.</figcaption></figure>

<h2>Timer for 45 minutes: where this length shows up</h2>
<h3>Each half of a football (soccer) match</h3>
<p>Under the Laws of the Game published by the IFAB, a match lasts for two equal halves of 45 minutes, and players are entitled to a half-time interval of no more than 15 minutes. Coaches, referees in training and fans running a watch party can use this page to time a half, then switch to the <a href="/timers/15-minute-timer">15 minute timer</a> for the break. Youth and small-sided games are often shorter, so check your league’s competition rules.</p>
<h3>Lessons and tutoring sessions</h3>
<p>Many schools and private tutors plan lessons in blocks of around 45 minutes. Putting the countdown on a projector lets students pace a starter, the main task and a plenary without asking how long is left. Silent mode with a flashing display works well during tests.</p>
<h3>Deep-work and study blocks</h3>
<p>Some people find a 25 minute Pomodoro too short for writing, coding or revision that takes a while to get into. A 45 minute block followed by a 15 minute break fits neatly into an hour, so you can run several cycles and still start each one on the hour. If you prefer the shorter classic cycle, use the <a href="/timers/25-minute-timer">25 minute timer</a> instead.</p>
<h3>Gym sessions and long walks</h3>
<p>A 45 minute workout leaves room for a warm-up, a main set and a cool-down. Set the timer when you step on the gym floor and you will know exactly when to wrap up, which is handy before work or school pick-up.</p>
<h3>Baking and slow cooking</h3>
<p>Plenty of cakes, casseroles and tray bakes spend somewhere around three quarters of an hour in the oven. Recipes and ovens vary, so start this timer for the recipe’s stated time and check for doneness at the end rather than relying on the clock alone.</p>

<h2>45 minutes in other units</h2>
<div class="table-scroll"><table><thead><tr><th>45 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">2,700</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.75</td></tr>
<tr><td>Share of an hour</td><td class="num">75% (three quarters)</td></tr>
<tr><td>Two back-to-back 45 minute blocks</td><td class="num">90 minutes</td></tr>
<tr><td>Five 45 minute sessions in a week</td><td class="num">225 minutes (3.75 hours)</td></tr>
</tbody></table></div>
<p>On a timesheet, 45 minutes is written as 0.75 hours. The <a href="/time-card-calculator">time card calculator</a> does that conversion for every shift in a week, including unpaid breaks.</p>

<h2>Set a timer for 45 minutes on a laptop, phone or classroom screen</h2>
<p>The countdown is tied to your device’s clock rather than to on-screen animation, so it stays correct if you open other tabs during a long session. On laptops, check that the system volume is up before you start; a quiet chime is easy to miss after three quarters of an hour of concentration. On phones, the page asks the screen to stay awake, but some browsers ignore that request in battery-saver mode, so plug the phone in for a long countdown. For a whiteboard or TV, press <strong>F</strong> for full screen.</p>
<p>Want a different length? The <a href="/timers/30-minute-timer">30 minute timer</a> covers a half-hour slot, or browse every option on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I set a 45 minute timer?', a: 'Open this page and press Start or the space bar. The countdown runs from 45:00 to 0:00 and then sounds an alarm.' },
    { q: 'How many seconds are in 45 minutes?', a: '2,700 seconds. In decimal hours, 45 minutes is 0.75 hours.' },
    { q: 'How long is each half of a soccer match?', a: 'Under the IFAB Laws of the Game, a match is two equal halves of 45 minutes, with a half-time interval of no more than 15 minutes. Competitions can set shorter times, for example for youth games.' },
    { q: 'Is 45 minutes a good length for studying?', a: 'Many students use it for subjects that need time to get into. Pair each 45 minute block with a 15 minute break so each cycle lasts exactly one hour.' },
    { q: 'Will the alarm keep ringing if I leave the room?', a: 'Yes, if “Repeat alarm until stopped” is ticked in Settings. Keep the tab open and the volume on.' },
  ],
  sources: [
    { name: 'IFAB, Laws of the Game, Law 7: The Duration of the Match', url: 'https://theifab.com/laws/latest/the-duration-of-the-match' },
  ],
};
