import { nps, tally } from '../calc/nps.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
function run() {
  const mode = radio('np-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  const err = $('#np-err'); let g;
  try {
    if (mode === 'counts') {
      const p = readNum('np-p', { min: 0 }), m = readNum('np-m', { min: 0 }), d = readNum('np-d', { min: 0 });
      if ([p, m, d].some(Number.isNaN)) throw new Error('Please check the highlighted fields.');
      g = { promoters: p, passives: m, detractors: d };
    } else {
      const raw = $('#np-raw').value.split(/[\s,;]+/).filter(Boolean).map(Number);
      g = tally(raw);
    }
    var r = nps(g);
  } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#np-out').textContent = (r.score > 0 ? '+' : '') + num(r.score, 0);
  $('#np-bar').innerHTML = [['promoters', r.pctPromoters], ['passives', r.pctPassives], ['detractors', r.pctDetractors]]
    .map(([k, v]) => `<span class="np-${k}" style="width:${v}%"></span>`).join('');
  $('#np-kv').innerHTML = [['Responses', num(r.total)], ['Promoters (9–10)', `${num(g.promoters)} · ${num(r.pctPromoters, 1)}%`],
    ['Passives (7–8)', `${num(g.passives)} · ${num(r.pctPassives, 1)}%`], ['Detractors (0–6)', `${num(g.detractors)} · ${num(r.pctDetractors, 1)}%`],
    ['Exact score', num(r.score, 2)], ['Margin of error (95%)', r.moe == null ? '—' : `± ${num(r.moe, 1)} points`]]
    .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
}
$('#np-form').addEventListener('input', debounce(run)); $('#np-form').addEventListener('change', run); run();
