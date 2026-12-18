import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { studyRows, studyCsv } from '../src/pages/take-home-study.js';

test('study rows match the per-state worked examples on the calculator pages', () => {
  const at = (k) => studyRows().find((r) => r.key === k && r.salary === 60000);
  assert.equal(at('massachusetts').perPaycheck, 1826.99);
  assert.equal(at('ohio').perPaycheck, 1886.36);
  assert.equal(at('illinois').perPaycheck, 1832.03);
  assert.equal(at('texas').perPaycheck, 1940.69);
});
test('every row reconciles: salary − federal − FICA − state ≈ take-home', () => {
  for (const r of studyRows()) assert.ok(Math.abs(r.salary - r.federal - r.fica - r.state - r.net) < 0.5, `${r.name} ${r.salary}`);
});
test('published CSV is current with the engine', () => {
  assert.equal(readFileSync(new URL('../public/data/take-home-pay-by-state-2027.csv', import.meta.url), 'utf8'), studyCsv());
});
