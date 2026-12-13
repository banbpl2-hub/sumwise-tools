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
    <div class="tm-disc" aria-hidden="true"></div>
    <svg class="tm-ring" viewBox="0 0 120 120" aria-hidden="true" focusable="false">
      <defs><linearGradient id="tm-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff3d77"/><stop offset=".5" stop-color="#a855f7"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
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
    <button type="button" class="btn ghost tm-icon" id="tm-mute" aria-pressed="false" aria-keyshortcuts="M" title="Mute (M)"><span aria-hidden="true" id="tm-mute-i">🔊</span><span id="tm-mute-t">Sound on</span></button>
    <button type="button" class="btn ghost tm-icon" id="tm-share" aria-expanded="false" aria-controls="tm-sharebox"><span aria-hidden="true">↗</span>Share</button>
  </div>
  <div class="tm-sharebox" id="tm-sharebox" hidden>
    <p class="small muted" style="margin:0 0 8px">Share this timer. Your custom time and label are included in the link.</p>
    <div class="btn-row" style="justify-content:center;margin:0">
      <button type="button" class="btn small" id="tm-copy">Copy link</button>
      <a class="btn ghost small" id="tm-wa" target="_blank" rel="noopener">WhatsApp</a>
      <a class="btn ghost small" id="tm-fb" target="_blank" rel="noopener">Facebook</a>
      <a class="btn ghost small" id="tm-x" target="_blank" rel="noopener">X</a>
      <a class="btn ghost small" id="tm-mail">Email</a>
    </div>
    <p class="small" id="tm-shared" aria-live="polite" style="margin:8px 0 0"></p>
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
      <label class="tm-check"><input type="checkbox" id="tm-startsound" checked> Sound when the timer starts</label>
      <button type="button" class="btn ghost small" id="tm-test">Test sound</button>
    </div>
  </details>
  <p class="tm-keys small muted">Shortcuts: <kbd>Space</kbd> start/pause · <kbd>R</kbd> reset · <kbd>F</kbd> full screen · <kbd>M</kbd> mute · <kbd>+</kbd>/<kbd>−</kbd> add or remove a minute</p>
</div>`;
}
