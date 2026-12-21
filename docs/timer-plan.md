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
| 2026-12-14 | /timers/45-minute-timer | 45 minute timer (40,500 / 27) | 60,500 |
| 2026-12-14 | /timers/30-minute-timer | timer 30 minutes (60,500 / 28); "30 minute timer" (KD 51) is a secondary | 368,000 |
| 2026-12-14 | /timers/8-minute-timer | 8 minute timer (60,500 / 29, checked 2026-12-14) | 90,500 |
| 2026-12-15 | /timers/7-minute-timer | 7 minute timer (60,500 / 20, checked 2026-12-14) | 90,500 |
| 2026-12-15 | /timers/6-minute-timer | 6 minute timer (Semrush: KD unverified (OpenSEO 0); Semrush had no API units on 2026-12-15) | 74,000 |
| 2026-12-15 | /timers/12-minute-timer | 12 minute timer (Semrush: KD unverified (OpenSEO 0); Semrush had no API units on 2026-12-15) | 60,500 |
| 2026-12-16 | /timers/40-minute-timer | 40 minute timer (Semrush: KD unverified (OpenSEO 0); Semrush had no API units on 2026-12-16) | 60,500 |
| 2026-12-16 | /timers/30-second-timer | 30 second timer (Semrush: KD unverified (OpenSEO 0); Semrush had no API units on 2026-12-16) | 135,000 |
| 2026-12-16 | /timers/9-minute-timer | 9 minute timer (Semrush: KD unverified (OpenSEO 0); Semrush had no API units on 2026-12-16) | 40,500 |
| 2026-12-17 | /timers/50-minute-timer | 50 minute timer (Semrush: KD unverified (OpenSEO 0, vol 27,100 on 2026-12-17); Semrush had no API units on 2026-12-17) | 40,500 |
| 2026-12-17 | /timers/13-minute-timer | 13 minute timer (Semrush: KD unverified (OpenSEO 0, vol 33,100 on 2026-12-17); Semrush had no API units on 2026-12-17) | 40,500 |
| 2026-12-17 | /timers/2-hour-timer | 2 hour timer (Semrush: KD unverified (OpenSEO 0, vol 33,100 on 2026-12-17); Semrush had no API units on 2026-12-17) | 33,100 |
| 2026-12-18 | /timers/35-minute-timer | 35 minute timer (Semrush: KD unverified (OpenSEO 0, vol 33,100 from the 2026-12-13 data); on 2026-12-18 Semrush had no API units and OpenSEO had too few credits for a fresh check) | 33,100 |
| 2026-12-18 | /timers/11-minute-timer | 11 minute timer (Semrush: KD unverified (OpenSEO 0, vol 22,200 from the 2026-12-13 data); no fresh check possible on 2026-12-18) | 22,200 |
| 2026-12-18 | /timers/60-minute-timer | 60 minute timer (Semrush: KD unverified (OpenSEO 0, vol 22,200 from the 2026-12-13 data); no fresh check possible on 2026-12-18); "1 hour timer" (Semrush 90,500 / 34) is a secondary | 22,200 |
| 2026-12-19 | /timers/3-hour-timer | 3 hour timer (Semrush: KD unverified (OpenSEO 0, vol 12,100 from the 2026-12-13 data); on 2026-12-19 Semrush had no API units and OpenSEO had too few credits for a fresh check) | 12,100 |
| 2026-12-20 | /timers/19-minute-timer | 19 minute timer (Semrush: KD unverified (OpenSEO 0, vol 14,800 from the 2026-12-13 data); on 2026-12-20 Semrush had no API units and OpenSEO had too few credits (11) for a fresh check). Angle: sauna session length (KIHD study), sub-20 5K pace, 20 minute talk slots | 14,800 |

## Queue (build top to bottom, 1 a day)

Rows marked `waiting for owner KD` (added 2026-12-19 from Semrush Growth Actions) are SKIPPED until the owner gives the Semrush KD; do not use the OpenSEO fallback for them, because the exact-match terms are blocked and OpenSEO under-reports KD. When the owner gives KD ≤ 29, change the status to `todo`.

Status: `todo` → `built YYYY-MM-DD` (built rows move to the Built table). Check the primary's Semrush KD before building any row marked
"unverified"; if it is above 29, move the row to "Blocked".

| # | Page slug | Primary keyword | Semrush vol / KD | OpenSEO vol / KD | Cluster variants seen in data | Status |
|---|---|---|---|---|---|---|
| 18 | timers/20-minute-timer | 20 00 timer (variant primary, like the 30 minute page; "20 minute timer" KD 45 is a secondary) | needs owner's Semrush KD | — | 20 minute timer, timer 20 minutes | waiting for owner KD |
| 19 | timers/1-minute-timer | timer to 1 minute (variant primary; "1 minute timer" KD 30 is a secondary) | needs owner's Semrush KD | — | 1 minute countdown, 1 minute timer | waiting for owner KD |
| 20 | timers/4-minute-timer | timer for 4 minutes (variant primary; "4 minute timer" KD 32 is a secondary) | needs owner's Semrush KD | — | 4 minute timer | waiting for owner KD |

**Status 2026-12-20:** no `todo` rows are left; the three rows above wait for the owner's Semrush KD. The next run must research use-case clusters, which needs Semrush API units or OpenSEO credits (both were empty on 2026-12-20).

**Status 2026-12-21:** still blocked. Semrush returned "no API units" and OpenSEO had 2 credits (a check of the 8 use-case candidates needs about 17). No page was built; the run only trimmed keyword repetition on the 11 and 35 minute timers (both now under 3%).

**Status 2026-12-22:** still blocked. Semrush returned "no API units"; OpenSEO had 2 credits (one keyword check needs about 16). No page was built. The build showed no keyword-repetition WARN lines, so no older pages needed fixing.

After the queue is empty (owner decision, 2026-12-19): **no more plain "N minute" lengths** without a specific
real-world use (no 16–18, 21–24 or 55 minute pages). Build USE-CASE timers only: tools that do something a plain
countdown does not (classroom timer with a big display, interval/tabata/workout timer with rounds, egg timer with
doneness choices, meditation timer with interval bells, Pomodoro with automatic breaks, stopwatch with laps).
Research each with Semrush, add it here with real numbers (primary KD ≤ 29), then continue. Never invent volumes or KD.

**Similarity gate:** `npm run build` runs scripts/check-similarity.js and FAILS if any two timer pages share more
than 15% of their wording, or if more than 35% of a page's wording appears elsewhere among the timers. If it fails,
rewrite the new page in original words; never loosen the limits.


> **Pace change (owner, 2026-12-19):** timers are now **1 new page per day** (was 3), to keep the site's total publishing pace safe under Google's scaled content and doorway policies. Prefer a use-case timer when one with verified KD ≤ 29 is available. Each run may also fix up to 3 older pages flagged for keyword repetition.

## Variety plan (owner decision, 2026-12-18)

Search Console's first data shows timers ranking faster than the finance tools, so timers stay at 3 a day,
but the site must not become dozens of near-identical "N minute timer" pages. From now on, **at least one of
the 3 pages each day should be a use-case timer** that does something a plain countdown does not.
A use-case page needs a real feature difference, not just new text around the same widget:

| Candidate cluster | What makes it a different tool | Widget work needed | KD |
|---|---|---|---|
| pomodoro timer | Automatic work/break cycles (25/5, long break after 4), session counter | cycle mode in timer engine | needs owner KD check |
| interval timer / tabata timer | Work/rest rounds with round counter and distinct sounds | interval mode | needs owner KD check |
| stopwatch online | Counts up, laps, split times | count-up mode | needs owner KD check |
| classroom timer / visual timer | Large colour-changing face for projectors, no distractions | display preset | needs owner KD check |
| egg timer | Soft/medium/hard presets with sourced cooking times (USDA/egg board) | presets only | needs owner KD check |
| meditation timer | Interval bells, gentle start/end sounds, no ticking | interval bells | needs owner KD check |

Rules: build a row only after its primary keyword's KD is filled in from Semrush (≤ 29). If Semrush and
OpenSEO both have no credits, do NOT build rows that have no KD data at all; report that they are waiting
for a KD check instead. Each use-case page goes in the same `timers` category and links to 2–3 duration pages.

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
10. The build now runs `scripts/check-html.js` and FAILS on: a title over 60 characters (the " | Tally & Tick"
    suffix is added only when it fits), anything but exactly one H1, a skipped heading level (H1 → H3), or
    WebApplication/SoftwareApplication structured data without genuine ratings. Always check the build's exit
    code before committing.
11. Open every external source link before publishing; replace any that 404 (Semrush flags broken outbound links).
12. Keyword repetition (Semrush flagged keyword stuffing on the 15 minute timer, 2026-12-18): the duration phrase
    ("25 minute", "8 minute"…) should be at most ~3% of the content words. Keep it in the title, H1, H2 variations and
    image alt text; elsewhere write "the countdown", "the timer", "it". The build prints a WARN line for any timer above 3%.
    Each daily run: after building the new pages, fix up to 3 older pages that still show this WARN (rewrite sentences,
    do not delete useful content), oldest warnings first.

