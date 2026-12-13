import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/30-minute-timer',
  name: '30 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: 'timer 30 minutes',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['30 minute timer', '30 minutes timer', '30min timer', 'timer 30min', '30 min timer', 'timer for 30 minutes',
    'time for 30 minutes', 'set a timer for 30 minutes', 'set a 30 minute timer', 'set timer for 30 minutes', 'set timer 30 minutes',
    'timer thirty minutes', 'thirty minute timer', 'half hour timer', '30 minute countdown'],
  country: 'every country',
  blurb: 'A half hour countdown with alarm for workouts, study sessions, meetings and screen-time limits.',
  reviewCycle: 'stable',
  published: '2026-12-14',
  updated: '2026-12-14',
  layout: 'wide',
  title: 'Timer 30 Minutes: Free Half Hour Countdown With Alarm',
  description: 'Timer 30 minutes: a free half hour countdown with alarm. One click to start, accurate in background tabs, full screen and silent mode. No app or sign-up needed.',
  h1: 'Timer 30 Minutes',
  lede: 'Press Start and this timer counts down 30 minutes, then rings. Use it for a daily walk, a revision session, a half hour meeting slot or a limit on screen time.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/45-minute-timer', 'timers/25-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 1800, name: '30 Minute Timer' }),
  content: `
<h2>How to start a 30 minute timer</h2>
<ol>
<li>Press <strong>Start</strong> or the space bar. The display drops from 30:00 straight away.</li>
<li>At the halfway mark the ring is exactly half empty and the clock reads 15:00, a handy cue to check your progress.</li>
<li>When the half hour is over, the alarm plays and the tab title changes, so you notice it even from another window.</li>
</ol>
<p>Need a reminder of what the timer is for? Type a label such as “Walk” or “Homework” in Settings. It appears above the digits and in the browser tab.</p>

<figure class="art"><img src="/assets/img/timers/30-minute-timer.svg" alt="Timer 30 minutes clock face with half of the dial shaded" width="400" height="400" loading="lazy"><figcaption>Thirty minutes fills exactly half the clock face, from 12 to 6.</figcaption></figure>

<h2>30 minute timer for exercise</h2>
<p>The CDC says adults need at least 150 minutes of moderate-intensity physical activity a week, such as 30 minutes a day, 5 days a week, plus at least 2 days of muscle-strengthening activity. A half hour countdown turns that guideline into something simple to follow: start the timer when you leave the door for a brisk walk and turn back when it reaches 15:00. Cycling, swimming and dancing all count too, as long as the effort is moderate.</p>

<h2>Timer for 30 minutes: other everyday uses</h2>
<ul>
<li><strong>Revision sessions.</strong> Half an hour on one topic, then a short break, is a manageable rhythm for exam preparation. Write the topic in the label so you stay on it.</li>
<li><strong>Meeting slots.</strong> Many calendars book meetings in half hour slots. Put the countdown on a shared screen so the last agenda item does not spill into the next call.</li>
<li><strong>Screen-time limits.</strong> Agree in advance that games or videos end when the alarm rings. Children accept a timer’s verdict more readily than a parent’s.</li>
<li><strong>Housework sprints.</strong> Ironing, a deep clean of one room or meal prep for the week all fit into a single half hour block.</li>
<li><strong>Reading time.</strong> Thirty minutes of reading before bed is a simple daily habit to track.</li>
<li><strong>Kitchen jobs.</strong> Resting dough, marinating meat or letting a roast stand are common half hour tasks. Follow your recipe for the exact time.</li>
</ul>

<h2>Half an hour in other units</h2>
<div class="table-scroll"><table><thead><tr><th>30 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">1,800</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.5</td></tr>
<tr><td>Half hours in a day</td><td class="num">48</td></tr>
<tr><td>Half hours in an 8-hour shift</td><td class="num">16</td></tr>
<tr><td>Five 30 minute sessions</td><td class="num">150 minutes (2.5 hours)</td></tr>
</tbody></table></div>
<p>Many employers pay or deduct breaks in half hour units, so 30 minutes is 0.5 on a timesheet. Use the <a href="/time-card-calculator">time card calculator</a> to total a week of shifts with unpaid lunch breaks taken off.</p>

<h2>Set timer 30 minutes on any device</h2>
<p>This page needs no app. It runs in Chrome, Safari, Edge and Firefox on computers, tablets and phones. Because the timer saves its finish time and checks the real clock, you can minimise the window or open email in another tab and it will still ring on time. On an iPhone or Android phone, check the ringer switch and media volume before a long countdown, or choose the flash-only alarm if you are somewhere quiet. Press <strong>Full screen</strong> to show big digits on a TV or projector.</p>
<p>Want something different? The <a href="/timers/25-minute-timer">25 minute timer</a> is built for Pomodoro focus sessions, the <a href="/timers/45-minute-timer">45 minute timer</a> suits longer lessons and workouts, and the <a href="/timers">online timers</a> page lists every length.</p>`,
  faqs: [
    { q: 'How do I set a timer for 30 minutes?', a: 'Open this page and press Start or the space bar. The countdown runs for half an hour and an alarm sounds when it reaches zero.' },
    { q: 'How many seconds are in 30 minutes?', a: '1,800 seconds. Thirty minutes is also 0.5 hours.' },
    { q: 'Is 30 minutes of exercise a day enough?', a: 'The CDC says adults need at least 150 minutes of moderate-intensity activity a week, for example 30 minutes a day on 5 days, plus muscle-strengthening activity on at least 2 days.' },
    { q: 'Can I make the timer quieter or silent?', a: 'Yes. In Settings, choose a softer sound or “Silent (flash only)”. You can also press M to mute every sound.' },
    { q: 'Can I send this half hour timer to someone else?', a: 'Yes. Press Share to copy a link or send it by WhatsApp, Facebook, X or email. Any custom label you set is included.' },
  ],
  sources: [
    { name: 'CDC, Adult Activity: An Overview (physical activity guidelines for adults)', url: 'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html' },
  ],
};
