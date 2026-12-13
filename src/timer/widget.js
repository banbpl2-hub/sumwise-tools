// Shared countdown widget markup for every /timers/* page.
// The UI script (/assets/js/ui/timer.js) reads data-seconds and data-name.
import { formatClock } from '../../public/assets/js/calc/timer.js';

const PRESETS = [60, 120, 180, 300, 600, 900, 1200, 1800, 3600];
const presetLabel = (s) => (s >= 3600 ? `${s / 3600} hr` : `${s / 60} min`);

export function timerWidget({ seconds, name }) {
  const presets = PRESETS.map((s) =>
    `<button type="button" class="tm-preset${s === seconds ? ' is-on' : ''}" data-sec="${s}">${presetLabel(s)}</button>`).join('');
  return `
<div class="panel timer-app" id="tm-app" data-seconds="${seconds}" data-name="${name}">
  <div class="tm-face">
    <svg class="tm-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <circle class="tm-track" cx="60" cy="60" r="54"/>
      <circle class="tm-bar" id="tm-bar" cx="60" cy="60" r="54" pathLength="1000" stroke-dasharray="1000" stroke-dashoffset="0"/>
    </svg>
    <div class="tm-center">
      <p class="tm-label" id="tm-label"></p>
      <p class="tm-time tnum" id="tm-time" role="timer" aria-label="Time remaining">${formatClock(seconds)}</p>
      <p class="tm-sub" id="tm-sub">Press Start or the space bar</p>
    </div>
  </div>
  <div class="tm-controls">
    <button type="button" class="btn tm-main" id="tm-start" aria-keyshortcuts="Space">Start</button>
    <button type="button" class="btn ghost" id="tm-reset" aria-keyshortcuts="R">Reset</button>
    <button type="button" class="btn ghost" id="tm-plus" aria-keyshortcuts="+">+1 min</button>
    <button type="button" class="btn ghost" id="tm-full" aria-keyshortcuts="F">Full screen</button>
  </div>
  <div class="tm-done" id="tm-done" role="alert" hidden>
    <strong>Time’s up!</strong>
    <button type="button" class="btn small" id="tm-stop">Stop alarm</button>
    <button type="button" class="btn ghost small" id="tm-again">Restart</button>
  </div>
  <div class="tm-presets" role="group" aria-label="Quick durations">${presets}</div>
  <details class="tm-settings">
    <summary>Settings: custom time, label and alarm sound</summary>
    <div class="row3">
      <div class="field"><label for="tm-set">Set a custom time</label><input id="tm-set" type="text" inputmode="text" autocomplete="off" placeholder="e.g. 7:30, 90s or 1h 15m"><span class="hint">Press Enter to apply. A plain number means minutes.</span></div>
      <div class="field"><label for="tm-name">Label (optional)</label><input id="tm-name" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Quiz, Tea, Plank"></div>
      <div class="field"><label for="tm-sound">Alarm sound</label><select id="tm-sound"><option value="chime">Chime</option><option value="beep">Beep</option><option value="bell">Bell</option><option value="none">Silent (flash only)</option></select></div>
    </div>
    <div class="btn-row">
      <label class="tm-check"><input type="checkbox" id="tm-repeat" checked> Repeat alarm until stopped</label>
      <button type="button" class="btn ghost small" id="tm-test">Test sound</button>
      <button type="button" class="btn ghost small" id="tm-link">Copy link to this timer</button>
      <span class="small muted" id="tm-copied" aria-live="polite"></span>
    </div>
  </details>
  <p class="tm-keys small muted">Shortcuts: <kbd>Space</kbd> start/pause · <kbd>R</kbd> reset · <kbd>F</kbd> full screen · <kbd>+</kbd>/<kbd>−</kbd> add or remove a minute</p>
</div>`;
}
