import { timerWidget } from '../timer/widget.js';

export default {
  slug: 'timers/60-minute-timer',
  name: '60 Minute Timer',
  category: 'timers',
  appCategory: 'UtilitiesApplication',
  primaryKeyword: '60 minute timer',
  // Keyword cluster: every wording of the same search intent belongs to this one page.
  // "1 hour timer" (Semrush KD 34) is covered here as a variant, not as a separate page.
  secondaryKeywords: ['60 minutes timer', 'sixty minute timer', 'sixty minutes timer', 'timer 60 minutes', 'timer 60 minute',
    'timer for 60 minutes', 'set a timer for 60 minutes', '60 min timer', '60 minute countdown',
    '1 hour timer', 'one hour timer', 'timer 1 hour', 'timer for 1 hour', 'set a timer for 1 hour', '1 hr timer', 'set timer for one hour'],
  country: 'every country',
  blurb: 'A sixty minute (one hour) countdown with alarm for kids\' daily activity, lessons, meetings and long focus blocks.',
  reviewCycle: 'stable',
  published: '2026-12-18',
  updated: '2026-12-18',
  layout: 'wide',
  title: '60 Minute Timer: Free 1 Hour Countdown with Alarm',
  description: 'Free 60 minute timer with alarm. Count down one hour for children\'s daily activity, a lesson, a meeting, an exam paper or a deep-work block. Full screen, no sign-up.',
  h1: '60 Minute Timer',
  lede: 'Press Start and this page counts down sixty minutes, one full hour, then rings. An hour is the daily amount of activity the CDC recommends for children and teenagers, and the standard length of many lessons, meetings and appointments.',
  script: '/assets/js/ui/timer.js',
  related: ['timers/50-minute-timer', 'timers/2-hour-timer', 'time-card-calculator'],
  calculator: timerWidget({ seconds: 3600, name: '60 Minute Timer' }),
  content: `
<h2>How the 60 minute timer works</h2>
<ol>
<li>Press <strong>Start</strong> or the space bar. Because the countdown is a full hour, the display shows 1:00:00 and then drops to 59:59.</li>
<li><strong>Pause</strong> stops the clock and keeps your place; press it again to continue.</li>
<li>When the hour is up the alarm rings. Press <strong>Stop alarm</strong>, then <strong>Reset</strong> or R to load another hour.</li>
</ol>
<p>The finish time is fixed from your device clock the moment you press Start, so you can work in another window and the alarm will still sound on time while the tab stays open.</p>

<figure class="art"><img src="/assets/img/timers/60-minute-timer.svg" alt="60 minute timer clock face with the whole dial shaded for one hour" width="400" height="400" loading="lazy"><figcaption>Sixty minutes is one complete turn of the minute hand, so the whole dial is shaded.</figcaption></figure>

<h2>Timer for 60 minutes: kids' daily activity</h2>
<p>The Centers for Disease Control and Prevention says children and adolescents aged 6 to 17 need at least 60 minutes of moderate-to-vigorous physical activity every day. Within that hour, the CDC asks for vigorous activity, muscle-strengthening activity such as climbing or push-ups, and bone-strengthening activity such as jumping or running, each on at least 3 days a week.</p>
<p>A visible one hour countdown turns that guideline into something children can see and aim for:</p>
<ul>
<li><strong>Outdoor play.</strong> Start the timer when they head into the garden or park; they play until it rings.</li>
<li><strong>Split it up.</strong> The hour does not have to be continuous. Run the timer during a bike ride, pause it at home, and resume during an evening kick-about until it reaches zero.</li>
<li><strong>Mix the types.</strong> Use part of the hour on the strengthening activities listed above, such as a climbing frame, skipping or a game of tag.</li>
</ul>

<h2>One hour timer for lessons, meetings and exams</h2>
<p>Many lessons, tutoring sessions and meetings are booked in one-hour slots, and a shared countdown keeps them honest. In a meeting, put the timer on the screen in full screen mode so everyone can see when the hour will end, and leave the last ten minutes for decisions and next steps. For revision, an hour-long past paper under timed conditions shows whether you can finish in time. For deep work, an hour is long enough to make real progress on writing, coding or design; take a proper break before starting another block.</p>
<p>Board games, practice sessions on an instrument and screen-time limits are other places where an agreed hour avoids arguments: set the timer at the start, and when it rings, the session is over.</p>

<h2>60 minutes converted</h2>
<div class="table-scroll"><table><thead><tr><th>60 minutes equals</th><th class="num">Value</th></tr></thead><tbody>
<tr><td>Seconds</td><td class="num">3,600</td></tr>
<tr><td>Hours (decimal)</td><td class="num">1.0</td></tr>
<tr><td>Share of a day</td><td class="num">4.17% (1/24)</td></tr>
<tr><td>Milliseconds</td><td class="num">3,600,000</td></tr>
<tr><td>Hours in a week of daily 60-minute sessions</td><td class="num">7</td></tr>
<tr><td>Angle on a clock dial</td><td class="num">360°</td></tr>
</tbody></table></div>

<h2>Set a timer for 1 hour on any device</h2>
<p>On a laptop or classroom display, press F for full screen and the digits fill the screen. On a phone, plug in if the battery is low, keep the volume up and check that silent mode is off, since some phones mute web audio; the flashing alarm is a visual backup. If you bill by the hour, one countdown equals exactly 1.0 hour, and the <a href="/time-card-calculator">time card calculator</a> adds up a week of sessions for a timesheet.</p>
<p>Need a little less or a lot more? Try the <a href="/timers/50-minute-timer">50 minute timer</a> or the <a href="/timers/2-hour-timer">2 hour timer</a>, or browse every length on the <a href="/timers">online timers</a> page.</p>`,
  faqs: [
    { q: 'How do I set a 60 minute timer?', a: 'Press Start or the space bar on this page. It counts down from 1:00:00 and plays an alarm when the hour is up.' },
    { q: 'Is a 60 minute timer the same as a 1 hour timer?', a: 'Yes. Sixty minutes is exactly one hour, or 3,600 seconds, so this page works as a one hour timer.' },
    { q: 'How much exercise should children get each day?', a: 'The CDC says children and adolescents aged 6 to 17 need at least 60 minutes of moderate-to-vigorous physical activity every day, including vigorous, muscle-strengthening and bone-strengthening activity on at least 3 days a week each.' },
    { q: 'Can I pause the timer and finish the hour later?', a: 'Yes. Pause keeps the remaining time while the page stays open, so you can split the hour into several shorter sessions.' },
    { q: 'Will the timer stay accurate in a background tab?', a: 'Yes. It calculates the time left from the real clock, so it does not drift when the browser slows down background tabs.' },
  ],
  sources: [
    { name: 'Centers for Disease Control and Prevention, Child Activity: An Overview', url: 'https://www.cdc.gov/physical-activity-basics/guidelines/children.html' },
  ],
};
