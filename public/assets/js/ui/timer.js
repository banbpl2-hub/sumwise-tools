import { remainingMs, displaySeconds, formatClock, progress, parseDuration, finishTime, MAX_SECONDS } from '../calc/timer.js';

const app = document.getElementById('tm-app');
if (app) init(app);

function init(app) {
  const $ = (id) => document.getElementById(id);
  const el = { time: $('tm-time'), sub: $('tm-sub'), label: $('tm-label'), bar: $('tm-bar'), start: $('tm-start'), reset: $('tm-reset'),
    plus: $('tm-plus'), full: $('tm-full'), done: $('tm-done'), stop: $('tm-stop'), again: $('tm-again'), set: $('tm-set'),
    name: $('tm-name'), sound: $('tm-sound'), repeat: $('tm-repeat'), test: $('tm-test'), link: $('tm-link'), copied: $('tm-copied') };
  const baseTitle = document.title;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage unavailable */ } } };

  // State: total = chosen duration (s); remaining = ms left while paused; endAt = wall-clock end while running.
  let total = Number(app.dataset.seconds) || 600;
  let remaining = total * 1000, endAt = 0, running = false, raf = 0, tick = 0, alarmLoop = 0, wakeLock = null;

  // URL options: ?t=7:30 (custom time) and ?label=Quiz
  const q = new URLSearchParams(location.search);
  const qt = parseDuration(q.get('t'));
  if (qt > 0 && qt <= MAX_SECONDS) { total = qt; remaining = qt * 1000; }
  if (q.get('label')) el.name.value = q.get('label').slice(0, 40);
  el.sound.value = store.get('tm-sound') || 'chime';
  el.repeat.checked = store.get('tm-repeat') !== '0';

  function render() {
    const ms = running ? remainingMs(endAt, Date.now()) : remaining;
    const secs = displaySeconds(ms);
    el.time.textContent = formatClock(secs);
    el.bar.setAttribute('stroke-dashoffset', String(Math.round(progress(ms / 1000, total) * 1000)));
    el.label.textContent = el.name.value.trim();
    document.title = running || ms < total * 1000 ? `${formatClock(secs)} · ${el.name.value.trim() || app.dataset.name}` : baseTitle;
    if (running && ms <= 0) finish();
  }
  function loop() { render(); if (running) raf = requestAnimationFrame(loop); }

  function start() {
    if (running) return;
    if (remaining <= 0) remaining = total * 1000;
    unlockAudio();
    endAt = Date.now() + remaining;
    running = true;
    el.start.textContent = 'Pause';
    el.sub.textContent = `Ends at ${finishTime(Date.now(), remaining / 1000)}`;
    app.classList.add('is-running');
    // rAF pauses in background tabs; the interval keeps the title and the alarm on time.
    tick = setInterval(render, 250);
    loop();
    requestWakeLock();
  }
  function pause() {
    if (!running) return;
    remaining = remainingMs(endAt, Date.now());
    running = false;
    clearInterval(tick); cancelAnimationFrame(raf);
    el.start.textContent = 'Resume';
    el.sub.textContent = 'Paused';
    app.classList.remove('is-running');
    releaseWakeLock();
    render();
  }
  function reset() {
    stopAlarm();
    running = false; clearInterval(tick); cancelAnimationFrame(raf);
    remaining = total * 1000;
    el.start.textContent = 'Start';
    el.sub.textContent = 'Press Start or the space bar';
    app.classList.remove('is-running', 'is-done');
    el.done.hidden = true;
    releaseWakeLock();
    render();
  }
  function finish() {
    running = false; clearInterval(tick); cancelAnimationFrame(raf);
    remaining = 0;
    el.start.textContent = 'Start';
    el.sub.textContent = `Finished at ${new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    app.classList.remove('is-running'); app.classList.add('is-done');
    el.done.hidden = false;
    document.title = `⏰ Time’s up · ${el.name.value.trim() || app.dataset.name}`;
    releaseWakeLock();
    if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
    playAlarm();
    if (el.repeat.checked) {
      let n = 0;
      alarmLoop = setInterval(() => { if (++n >= 30) stopAlarm(); else playAlarm(); }, 2000); // stops itself after ~1 minute
    }
    el.stop.focus({ preventScroll: true });
  }
  function stopAlarm() { clearInterval(alarmLoop); alarmLoop = 0; if (navigator.vibrate) navigator.vibrate(0); }
  function setDuration(secs) {
    if (!(secs > 0) || secs > MAX_SECONDS) return false;
    total = secs;
    app.querySelectorAll('.tm-preset').forEach((b) => b.classList.toggle('is-on', Number(b.dataset.sec) === secs));
    reset();
    return true;
  }
  function addMinute(sign) {
    if (running) {
      endAt = Math.max(Date.now() + 1000, endAt + sign * 60000);
      total = Math.max(total, Math.ceil((endAt - Date.now()) / 1000));
      el.sub.textContent = `Ends at ${finishTime(endAt, 0)}`;
    } else {
      remaining = Math.max(1000, remaining + sign * 60000);
      total = Math.max(total, Math.ceil(remaining / 1000));
    }
    stopAlarm(); el.done.hidden = true; app.classList.remove('is-done');
    render();
  }

  // ---- Sound: generated with Web Audio, so there are no files to load.
  let ctx = null;
  function unlockAudio() {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch { ctx = null; }
  }
  function tone(freq, startOffset, dur, type, peak) {
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + startOffset;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function playAlarm() {
    const kind = el.sound.value;
    if (kind === 'none') return;
    unlockAudio(); if (!ctx) return;
    if (kind === 'beep') [0, 0.25, 0.5, 0.75].forEach((s) => tone(880, s, 0.18, 'square', 0.15));
    else if (kind === 'bell') [0, 0.9].forEach((s) => { tone(660, s, 1.6, 'triangle', 0.5); tone(1320, s, 1.2, 'sine', 0.15); });
    else [[784, 0], [988, 0.22], [1175, 0.44], [1568, 0.66]].forEach(([f, s]) => tone(f, s, 0.7, 'sine', 0.35));
  }

  // ---- Keep the screen awake while the timer runs (where supported).
  async function requestWakeLock() { try { wakeLock = await navigator.wakeLock?.request('screen'); } catch { wakeLock = null; } }
  function releaseWakeLock() { try { wakeLock?.release(); } catch { /* ignore */ } wakeLock = null; }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { render(); if (running) requestWakeLock(); } });

  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else app.requestFullscreen?.().catch(() => {});
  }
  document.addEventListener('fullscreenchange', () => { el.full.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
  if (!document.fullscreenEnabled) el.full.hidden = true;

  // ---- Events
  el.start.addEventListener('click', () => (running ? pause() : start()));
  el.reset.addEventListener('click', reset);
  el.plus.addEventListener('click', () => addMinute(1));
  el.full.addEventListener('click', toggleFull);
  el.stop.addEventListener('click', () => { stopAlarm(); el.done.hidden = true; app.classList.remove('is-done'); reset(); });
  el.again.addEventListener('click', () => { reset(); start(); });
  el.test.addEventListener('click', () => { unlockAudio(); playAlarm(); });
  el.sound.addEventListener('change', () => store.set('tm-sound', el.sound.value));
  el.repeat.addEventListener('change', () => store.set('tm-repeat', el.repeat.checked ? '1' : '0'));
  el.name.addEventListener('input', render);
  el.set.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const ok = setDuration(parseDuration(el.set.value));
    el.set.setAttribute('aria-invalid', ok ? 'false' : 'true');
  });
  app.querySelectorAll('.tm-preset').forEach((b) => b.addEventListener('click', () => setDuration(Number(b.dataset.sec))));
  el.link.addEventListener('click', async () => {
    const u = new URL(location.href.split('?')[0]);
    if (total !== Number(app.dataset.seconds)) u.searchParams.set('t', formatClock(total));
    if (el.name.value.trim()) u.searchParams.set('label', el.name.value.trim());
    try { await navigator.clipboard.writeText(u.toString()); el.copied.textContent = 'Link copied'; }
    catch { el.copied.textContent = u.toString(); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, select, textarea, button, summary') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Space') { e.preventDefault(); running ? pause() : start(); }
    else if (e.key === 'r' || e.key === 'R') reset();
    else if (e.key === 'f' || e.key === 'F') toggleFull();
    else if (e.key === '+' || e.key === '=') addMinute(1);
    else if (e.key === '-' || e.key === '_') addMinute(-1);
  });

  render();
}
