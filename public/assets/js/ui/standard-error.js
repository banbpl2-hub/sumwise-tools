import { parseData, describe, seMean, seProportion } from '../calc/batch5.js';
import { readNum, radio, $, $$, debounce, num } from './format.js';
const f = (x, d = 4) => num(x, d);
function run() {
  const err = $('#se-err'); const mode = radio('se-mode');
  $$('[data-mode]').forEach((el) => { el.hidden = el.dataset.mode !== mode; });
  const conf = Number($('#se-conf').value), cl = `${Math.round(conf * 100)}%`;
  try {
    if (mode === 'prop') {
      const x = readNum('se-x', { min: 0, required: false }), n = readNum('se-pn', { min: 1 }), p = readNum('se-p', { min: 0, max: 1, required: false });
      if ([x, n, p].some(Number.isNaN)) throw new Error('Please check the highlighted fields.');
      if (x == null && p == null) throw new Error('Enter the number of successes or the sample proportion.');
      const r = seProportion({ successes: x != null ? x : null, p: x == null ? p : null, n, conf });
      $('#se-lab').textContent = 'Standard error of the proportion';
      $('#se-out').textContent = f(r.se);
      $('#se-sub').textContent = `${num(r.se * 100, 2)} percentage points`;
      $('#se-kv').innerHTML = [['Sample proportion p̂', f(r.p)], ['Sample size', num(n)], [`z for ${cl}`, f(r.z, 3)], ['Margin of error', `± ${f(r.margin)}`], [`${cl} confidence interval`, `${f(r.p - r.margin)} to ${f(r.p + r.margin)}`]]
        .map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('') + (r.okNormal ? '' : '<dt>Warning</dt><dd>Fewer than 5 successes or failures: the normal-based interval is unreliable.</dd>');
      $('#se-f').textContent = `SE = √(p̂(1 − p̂) ÷ n) = √(${f(r.p)} × ${f(1 - r.p)} ÷ ${n}) = ${f(r.se)}`;
    } else {
      let sd, n, mean = null;
      if (mode === 'data') { const d = describe(parseData($('#se-data').value)); sd = d.sd; n = d.n; mean = d.mean; }
      else { sd = readNum('se-sd', { min: 0 }); n = readNum('se-n', { min: 2 }); if ([sd, n].some(Number.isNaN)) throw new Error('Please check the highlighted fields.'); if (!Number.isInteger(n)) throw new Error('Sample size must be a whole number.'); }
      const r = seMean({ sd, n, conf });
      $('#se-lab').textContent = 'Standard error of the mean';
      $('#se-out').textContent = f(r.se);
      $('#se-sub').textContent = `n = ${num(n)}, standard deviation ${f(sd)}`;
      const rows = [];
      if (mean != null) rows.push(['Mean', f(mean)], ['Sample standard deviation (n − 1)', f(sd)]);
      rows.push(['Degrees of freedom', num(r.df)], [`t for ${cl}`, f(r.t, 3)], ['Margin of error', `± ${f(r.margin)}`]);
      if (mean != null) rows.push([`${cl} confidence interval for the mean`, `${f(mean - r.margin)} to ${f(mean + r.margin)}`]);
      $('#se-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
      $('#se-f').textContent = `SE = s ÷ √n = ${f(sd)} ÷ √${n} = ${f(r.se)}`;
    }
    err.textContent = '';
  } catch (e) { err.textContent = e.message; }
}
$('#se-form').addEventListener('input', debounce(run)); $('#se-form').addEventListener('change', run); run();
