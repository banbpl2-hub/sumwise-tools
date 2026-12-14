import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/15-minute-timer',
  name: '15 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '15 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  secondaryKeywords: ['15 minutes timer', 'fifteen minute timer', 'timer 15 minutes', 'timer for 15 minutes', 'time for 15 minutes',
    'set a 15 minute timer', 'set a timer for 15 minutes', 'set timer for 15 minutes', 'set timer 15 minutes', 'set 15 minutes timer',
    '15 minute countdown', '15 min timer'],
  country: 'every country',
  blurb: 'A one-click 15 minute countdown with alarm, full screen mode and a progress ring.',
  reviewCycle: 'stable',
  published: '2026-12-13',
  updated: '2026-12-13',
  layout: 'wide',
  title: '15 Minute Timer: Free Countdown With Alarm',
  description: 'Free 15 minute timer with alarm. Start a 15 minute countdown in one click, go full screen, pick a sound and add time. Works in any browser, no sign-up.',
  h1: '15 Minute Timer',
  lede: 'Press Start for a 15 minute countdown that rings when time is up. It stays accurate in a background tab, goes full screen for a classroom or meeting, and lets you add a minute without starting over.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/12-minute-timer', 'timers/25-minute-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 900, name: '15 Minute Timer' }),
  content: `
<h2>How to use this 15 minute timer</h2>
<ol>
<li>Press <strong>Start</strong>, or tap the space bar. The 15 minute countdown begins at once.</li>
<li>Watch the ring shrink as the minutes pass. The line under the time shows the clock time when the timer will end.</li>
<li>Need a break? Press <strong>Pause</strong> and then <strong>Resume</strong>. Running late? Press <strong>+1 min</strong> to extend the timer for 15 minutes into 16 without resetting it.</li>
<li>When the 15 minutes are up, the alarm plays, the screen flashes and the browser tab shows “Time’s up”. Press <strong>Stop alarm</strong> or <strong>Restart</strong>.</li>
</ol>
<p>Open <em>Settings</em> to choose a chime, beep, bell or silent alarm, add a label such as “Reading” or “Quiz”, or copy a link that opens this timer with your label already set.</p>

<figure class="art"><img src="/assets/img/timers/15-minute-timer.svg" alt="15 minute timer clock face with a quarter of the dial shaded" width="400" height="400" loading="lazy"><figcaption>A 15 minute timer covers a quarter of the clock face, from 12 to 3.</figcaption></figure>

<h2>What you can do with a 15 minute countdown</h2>
<p>Fifteen minutes is a quarter of an hour: long enough to finish a real piece of work, short enough that almost anyone can stay focused for the whole time. That makes a 15 minute timer one of the most useful lengths for everyday life.</p>
<ul>
<li><strong>Stand-up meetings.</strong> The Scrum Guide sets the Daily Scrum at 15 minutes. A visible countdown keeps everyone to time without the facilitator having to interrupt.</li>
<li><strong>Classroom activities.</strong> Use it for silent reading, a short quiz, group discussion or a lab step. Students can see exactly how long they have.</li>
<li><strong>Power naps.</strong> The Sleep Foundation suggests keeping a short nap to about 20 minutes. Setting 15 minutes leaves a few minutes to fall asleep and helps you wake before deep sleep.</li>
<li><strong>Focus sprints.</strong> If a 25-minute work block feels too long, a 15 minute sprint followed by a short break is an easier way to start.</li>
<li><strong>Tidying and chores.</strong> A “15 minute clean-up” turns an overwhelming room into a short, finite task.</li>
<li><strong>Exercise.</strong> A quick workout circuit, a warm-up or a stretching routine fits neatly into a quarter hour.</li>
</ul>

<h2>Timer for 15 minutes: how long is it in other units?</h2>
<div class="table-scroll"><table><thead><tr><th>15 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">900</td></tr>
<tr><td>Hours (decimal)</td><td class="num">0.25</td></tr>
<tr><td>Share of an hour</td><td class="num">25% (a quarter)</td></tr>
<tr><td>Share of a 24-hour day</td><td class="num">about 1%</td></tr>
<tr><td>Fifteen minute blocks in an 8-hour workday</td><td class="num">32</td></tr>
</tbody></table></div>
<p>Payroll systems often record time in quarter hours, so 15 minutes is 0.25 hours on a timesheet. Our <a href="/time-card-calculator">time card calculator</a> converts minutes to decimal hours for a whole week of shifts.</p>

<h2>Set a timer for 15 minutes on any device</h2>
<p>This page works on laptops, tablets and phones. On a computer, keep the tab open and the volume on, and the alarm will play even if you switch to another tab, because the timer checks the real clock rather than counting animation frames. On a phone, the timer asks the screen to stay on while it runs, where the browser allows it. Many phones mute web audio in silent mode, so choose the flash-only alarm or turn the ringer on if you need to hear it.</p>
<p>For a projector or interactive whiteboard, press <strong>Full screen</strong> or the F key. The digits grow to fill the display, and the controls stay available underneath.</p>

<h2>Fifteen minute timer tips</h2>
<ul>
<li><strong>Decide what “done” looks like</strong> before you start. A clear goal for the 15 minutes makes the time far more productive.</li>
<li><strong>Chain timers with breaks.</strong> Two or three 15 minute blocks with a five minute break between them add up to a solid hour of focused work.</li>
<li><strong>Need something different?</strong> Try the <a href="/timers/25-minute-timer">25 minute timer</a> for a classic Pomodoro session, or the <a href="/timers/2-minute-timer">2 minute timer</a> for quick tasks. You can also type any length in Settings, such as 14:30 or 1h 15m.</li>
</ul>`,
  faqs: [
    { q: 'How do I set a timer for 15 minutes?', a: 'Open this page and press Start or the space bar. The 15 minute countdown begins immediately, and an alarm plays when it reaches zero.' },
    { q: 'Will the 15 minute timer keep running if I switch tabs?', a: 'Yes. The timer records when it should finish and checks the real clock, so it stays accurate in a background tab. Keep the tab open and your sound on.' },
    { q: 'Can I add more time to a running timer?', a: 'Yes. Press +1 min, or the plus key, to add a minute without restarting. The minus key removes a minute.' },
    { q: 'How many seconds are in 15 minutes?', a: '900 seconds. Fifteen minutes is also 0.25 hours, or a quarter of an hour.' },
    { q: 'Is there a silent 15 minute timer?', a: 'Yes. In Settings, choose “Silent (flash only)”. When time is up, the display flashes instead of playing a sound.' },
  ],
  sources: [
    { name: 'The Scrum Guide: the Daily Scrum is a 15-minute event', url: 'https://scrumguides.org/scrum-guide.html' },
    { name: 'Sleep Foundation, Napping: Benefits and Tips', url: 'https://www.sleepfoundation.org/sleep-hygiene/napping' },
  ],
};
