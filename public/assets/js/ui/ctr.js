import { ctrMetrics, clicksAt } from '../calc/ctr.js';
import { readNum, $, debounce, num } from './format.js';
const p2 = (v) => `${(v * 100).toFixed(2)}%`;
const usd = (v, d = 2) => (v == null ? '—' : `$${v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })}`);
function run() {
  const imp = readNum('ct-imp', { min: 1 }), clk = readNum('ct-clk', { min: 0 });
  const cost = readNum('ct-cost', { min: 0, required: false }), tgt = readNum('ct-target', { min: 0, max: 100, required: false });
  const err = $('#ct-err');
  if ([imp, clk, cost, tgt].some(Number.isNaN)) { err.textContent = 'Please check the highlighted fields.'; return; }
  let r; try { r = ctrMetrics({ impressions: imp, clicks: clk, cost: cost ?? null, targetCtr: tgt ? tgt / 100 : null }); } catch (e) { err.textContent = e.message; return; }
  err.textContent = '';
  $('#ct-out').textContent = p2(r.ctr);
  const rows = [['Clicks', num(clk)], ['Impressions', num(imp)], ['Click-through rate', `${(r.ctr * 100).toFixed(4)}%`]];
  if (r.cpm != null) rows.push(['Cost per click (CPC)', r.cpc == null ? '— (no clicks)' : usd(r.cpc)], ['Cost per 1,000 impressions (CPM)', usd(r.cpm)]);
  $('#ct-kv').innerHTML = rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  const st = $('#ct-target-out');
  if (r.clicksForTarget != null) {
    st.hidden = false; st.className = `status ${r.extraClicks ? 'warn' : 'good'}`;
    st.textContent = r.extraClicks
      ? `To reach a ${tgt}% CTR on ${num(imp)} impressions you need ${num(r.clicksForTarget)} clicks: ${num(r.extraClicks)} more than now.`
      : `You have already reached a ${tgt}% CTR (${num(r.clicksForTarget)} clicks needed).`;
  } else st.hidden = true;
  const steps = [0.5, 1, 2, 3, 5, 10].map((c) => c / 100);
  $('#ct-table').innerHTML = `<table><thead><tr><th>CTR</th><th class="num">Clicks from ${num(imp)} impressions</th>${r.cpm != null ? '<th class="num">CPC at this CTR</th>' : ''}</tr></thead><tbody>${
    steps.map((c) => { const k = clicksAt(imp, c); return `<tr><td>${(c * 100).toFixed(1)}%</td><td class="num">${num(k)}</td>${r.cpm != null ? `<td class="num">${k > 0 ? usd(cost / k) : '—'}</td>` : ''}</tr>`; }).join('')}</tbody></table>`;
}
$('#ct-form').addEventListener('input', debounce(run)); $('#ct-form').addEventListener('change', run); run();
