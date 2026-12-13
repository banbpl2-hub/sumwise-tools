// Pure countdown math. No DOM. Times are in milliseconds unless named otherwise.

// Remaining time for a running timer. Uses the wall-clock end time, so the
// countdown stays correct even when the browser throttles a background tab.
export function remainingMs(endAt, now) {
  return Math.max(0, endAt - now);
}

// Whole seconds still to show. Rounds UP so the display reads 10:00 at the
// start and only reaches 0:00 when time has fully elapsed.
export function displaySeconds(ms) {
  return Math.max(0, Math.ceil(ms / 1000));
}

// 0:45, 9:59, 1:00:00. Hours appear only when needed.
export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
}

// Fraction of the timer already used, 0 → 1.
export function progress(remaining, total) {
  if (!(total > 0)) return 1;
  return Math.min(1, Math.max(0, 1 - remaining / total));
}

// Accepts "10", "10:00", "1:30:00", "90s", "1h 30m", "2 min". Returns seconds or NaN.
export function parseDuration(input) {
  const s = String(input ?? '').trim().toLowerCase();
  if (!s) return NaN;
  if (/^\d+(\.\d+)?$/.test(s)) return Math.round(parseFloat(s) * 60); // bare number = minutes
  if (/^\d{1,3}(:\d{1,2}){1,2}$/.test(s)) {
    const parts = s.split(':').map(Number);
    if (parts.slice(1).some((p) => p > 59)) return NaN;
    return parts.length === 2 ? parts[0] * 60 + parts[1] : parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  const re = /(\d+(?:\.\d+)?)\s*(h|hr|hrs|hour|hours|m|min|mins|minute|minutes|s|sec|secs|second|seconds)\b/g;
  let total = 0, matched = '', m;
  while ((m = re.exec(s))) {
    const v = parseFloat(m[1]), u = m[2][0];
    total += u === 'h' ? v * 3600 : u === 'm' ? v * 60 : v;
    matched += m[0];
  }
  if (!matched || s.replace(re, '').replace(/[\s,and]+/g, '') !== '') return NaN;
  return Math.round(total);
}

// Clock time when a timer started now will finish, e.g. "3:42 PM".
export function finishTime(now, seconds, locale = 'en-US') {
  return new Date(now + seconds * 1000).toLocaleTimeString(locale, { hour: 'numeric', minute: '2-digit' });
}

export const MAX_SECONDS = 24 * 3600;
