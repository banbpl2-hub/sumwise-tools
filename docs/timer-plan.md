# Timer pages: keyword clusters and build queue

One page per keyword cluster. Every wording of the same search (e.g. "15 minute timer", "15 minutes timer",
"timer for 15 minutes", "fifteen minute timer", "set a timer for 15 minutes") goes in that page's
`primaryKeyword` + `secondaryKeywords`. The build refuses a keyword claimed by two pages.

**Selection rule (owner's rule): primary keyword Semrush KD ≤ 29 (US).**
Semrush KD is the deciding number. OpenSEO KD runs much lower (often 0) and is only a fallback when
Semrush has no units left; pages built on OpenSEO KD alone are marked `KD unverified` below.

Data: Semrush US (2026-12-13) and OpenSEO/DataForSEO US ranked-keyword data for timerbox.net and
stagetimer.io (2026-12-13). Volumes are monthly US searches. OpenSEO groups close variants, so one
cluster shares one volume; do not add variant volumes together.

## Built

| Date | Page | Primary (Semrush vol / KD) | Cluster volume (OpenSEO) |
|---|---|---|---|
| 2026-12-13 | /timers/15-minute-timer | 15 minute timer (450,000 / 18) | 550,000 |
| 2026-12-13 | /timers/2-minute-timer | 2 minute timer (201,000 / 29) | 301,000 |
| 2026-12-13 | /timers/25-minute-timer | 25 minute timer (74,000 / 25) | 110,000 |

## Queue (build top to bottom, 3 a day)

Status: `todo` → `built YYYY-MM-DD`. Check the primary's Semrush KD before building any row marked
"unverified"; if it is above 29, move the row to "Blocked".

| # | Page slug | Primary keyword | Semrush vol / KD | OpenSEO vol / KD | Cluster variants seen in data | Status |
|---|---|---|---|---|---|---|
| 1 | timers/45-minute-timer | 45 minute timer | 40,500 / 27 | 60,500 / 0 | 45 minutes timer, timer 45 minutes, timer for 45 minutes | todo |
| 2 | timers/30-minute-timer | timer 30 minutes | 60,500 / 28 | 368,000 / 0 | 30 minute timer (Semrush KD 51, harder), 30 minutes timer, 30min timer, timer 30min, timer for 30 minutes, time for 30 minutes, set a timer for 30 minutes, set a 30 minute timer, set timer for 30 minutes, set timer 30 minutes, timer thirty minutes, 30 minutes | todo |
| 3 | timers/8-minute-timer | 8 minute timer | unverified | 90,500 / 0 | 8 minutes timer, eight minute timer, eight minutes timer, timer 8 minutes, timer 8 minute, timer for 8 minutes, time 8 minutes, timer eight minutes, set a timer for 8 minutes | todo |
| 4 | timers/7-minute-timer | 7 minute timer | unverified | 90,500 / 0 | 7 minutes timer, seven minutes timer, timer 7 minutes | todo |
| 5 | timers/6-minute-timer | 6 minute timer | unverified | 74,000 / 0 | 6-minute timer, timer 6 minutes, timer 6 minute, timer for 6 minutes, time 6 minutes, time for 6 minutes | todo |
| 6 | timers/12-minute-timer | 12 minute timer | unverified | 60,500 / 0 | 12 minutes timer, twelve minute timer, timer 12 minute, timer 12 minutes | todo |
| 7 | timers/40-minute-timer | 40 minute timer | unverified | 60,500 / 0 | 40 minutes timer, 40-minute timer, timer 40 minute, timer 40 minutes, timer for 40 minute, timer for 40 minutes, timer : 40 minutes | todo |
| 8 | timers/30-second-timer | 30 second timer | unverified | 135,000 / 0 | thirty second timer | todo |
| 9 | timers/9-minute-timer | 9 minute timer | unverified | 40,500 / 0 | nine minute timer, timer 9 minutes | todo |
| 10 | timers/50-minute-timer | 50 minute timer | unverified | 40,500 / 0 | 50 minutes timer, timer 50 minutes, timer for 50 minutes | todo |
| 11 | timers/13-minute-timer | 13 minute timer | unverified | 40,500 / 0 | timer 13 minutes | todo |
| 12 | timers/2-hour-timer | 2 hour timer | unverified | 33,100 / 0 | 2 hours timer, two hour timer, 2 hour time | todo |
| 13 | timers/35-minute-timer | 35 minute timer | unverified | 33,100 / 0 | timer 35 minutes | todo |
| 14 | timers/11-minute-timer | 11 minute timer | unverified | 22,200 / 0 | timer for 11 minutes | todo |
| 15 | timers/60-minute-timer | 60 minute timer | unverified | 22,200 / 0 | timer 60 minutes (page also covers "1 hour timer", Semrush KD 34) | todo |
| 16 | timers/3-hour-timer | 3 hour timer | unverified | 12,100 / 0 | timer 3 hours | todo |
| 17 | timers/19-minute-timer | 19 minute timer | unverified | 14,800 / 0 | 19 minutes timer | todo |

After the queue is empty: research the next clusters (e.g. 90 second, 16–18, 21–24, 55 minute timers,
and use-case timers such as classroom, workout, egg, meditation, sleep, stopwatch) with Semrush, add
them here with real numbers, then continue. Never invent volumes or KD.

## Blocked (Semrush KD above 29 on 2026-12-13)

| Cluster | Semrush vol / KD | Note |
|---|---|---|
| 10 minute timer | 450,000 / 52 | Biggest prize. Revisit once the site has backlinks (DR 20+). |
| 5 minute timer | 450,000 / 44 | Revisit with DR 20+. |
| 20 minute timer | 246,000 / 45 | Revisit with DR 20+. |
| 1 minute timer | 201,000 / 30 | One point over. Re-check monthly. |
| 3 minute timer | 165,000 / 31 | Re-check monthly. |
| 4 minute timer | 90,500 / 32 | Re-check monthly. |
| 1 hour timer | 90,500 / 34 | Covered as a variant on the 60 minute timer page. |

## Page checklist (owner's on-page SEO rules)

1. Primary keyword at the start of the `title`, title under 60 characters.
2. Clean hyphenated slug under `/timers/`.
3. Primary keyword in the meta `description` (70–170 characters).
4. Primary keyword in the H1.
5. Keyword variations in H2s (e.g. "Timer for 8 minutes: …", "Set a timer for 8 minutes on any device").
6. Illustration with the keyword in its alt text: `node scripts/timer-art.js <seconds>` writes
   `public/assets/img/timers/<slug>.svg`.
7. Internal links to related timer pages and a relevant calculator.
8. At least one external link to an authority source that backs a fact on the page (verify the URL works).
9. 500+ words of content that is genuinely about that duration (real use cases, conversions, FAQs).
   Do not copy paragraphs between timer pages.
