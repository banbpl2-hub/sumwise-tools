import { totalFromSections, estimateFromRaw, validSection, BENCHMARK, QUESTIONS } from '../calc/sat.js';
import { readNum, radio, setText, $, $$, debounce } from './format.js';

const bench = (v, b) => v >= b ? `<span style="color:var(--good)">Meets benchmark (${b})</span>` : `<span style="color:var(--warn)">Below benchmark (${b})</span>`;

function bars(rw, m) {
  const bar = (label, v, b, color) => {
    const w = (v - 200) / 600 * 100, bw = (b - 200) / 600 * 100;
    return `<div style="margin:10px 0"><div class="small" style="display:flex;justify-content:space-between"><span>${label}</span><strong class="tnum">${v}</strong></div>
      <div style="position:relative;height:12px;background:#eeece4;border-radius:6px" role="img" aria-label="${label} ${v} of 800, benchmark ${b}">
      <div style="width:${w}%;height:100%;background:${color};border-radius:6px"></div>
      <div title="Benchmark ${b}" style="position:absolute;left:${bw}%;top:-3px;width:2px;height:18px;background:#16191d"></div></div></div>`;
  };
  return bar('Reading and Writing', rw, BENCHMARK.rw, '#0f5c4d') + bar('Math', m, BENCHMARK.math, '#b4761c') +
    '<p class="small muted">Black marks show the College Board readiness benchmarks. Scale 200–800.</p>';
}

function run() {
  const mode = radio('sat-mode');
  $$('[data-show]').forEach((el) => { el.hidden = el.dataset.show !== mode; });
  const err = $('#sat-err');
  if (mode === 'scaled') {
    const rw = readNum('sat-rw', { min: 200, max: 800 }), m = readNum('sat-m', { min: 200, max: 800 });
    for (const [id, v] of [['sat-rw', rw], ['sat-m', m]]) if (!validSection(v)) document.getElementById(id).setAttribute('aria-invalid', 'true');
    if (!validSection(rw) || !validSection(m)) { err.textContent = 'Section scores must be between 200 and 800, in steps of 10.'; return; }
    err.textContent = '';
    setText('sat-big-l', 'Total SAT score');
    setText('sat-total', String(totalFromSections(rw, m)));
    setText('sat-range', 'Exact total of the section scores you entered (scale 400–1600).');
    $('#sat-kv').innerHTML = `<dt>Reading and Writing</dt><dd>${rw}</dd><dt></dt><dd class="small">${bench(rw, BENCHMARK.rw)}</dd><dt>Math</dt><dd>${m}</dd><dt></dt><dd class="small">${bench(m, BENCHMARK.math)}</dd>`;
    $('#sat-bars').innerHTML = bars(rw, m);
  } else {
    const a = readNum('sat-rw-raw', { min: 0, max: QUESTIONS.rw }), b = readNum('sat-m-raw', { min: 0, max: QUESTIONS.math });
    if (Number.isNaN(a) || Number.isNaN(b)) { err.textContent = `Enter correct answers: 0–${QUESTIONS.rw} for Reading and Writing, 0–${QUESTIONS.math} for Math.`; return; }
    err.textContent = '';
    const e1 = estimateFromRaw(a, QUESTIONS.rw), e2 = estimateFromRaw(b, QUESTIONS.math);
    setText('sat-big-l', 'Estimated total (unofficial)');
    setText('sat-total', `≈ ${e1.mid + e2.mid}`);
    setText('sat-range', `Rough range ${e1.low + e2.low}–${e1.high + e2.high}. Not a College Board conversion.`);
    $('#sat-kv').innerHTML = `<dt>Reading and Writing (est.)</dt><dd>${e1.low}–${e1.high}</dd><dt>Math (est.)</dt><dd>${e2.low}–${e2.high}</dd><dt>Correct answers</dt><dd>${a}/${QUESTIONS.rw} · ${b}/${QUESTIONS.math}</dd>`;
    $('#sat-bars').innerHTML = bars(e1.mid, e2.mid);
  }
}
$('#sat-form').addEventListener('input', debounce(run));
$('#sat-form').addEventListener('change', run);
run();
