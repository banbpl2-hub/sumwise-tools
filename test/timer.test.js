import test from 'node:test';
import assert from 'node:assert/strict';
import { remainingMs, displaySeconds, formatClock, progress, parseDuration } from '../public/assets/js/calc/timer.js';

test('remaining never negative', () => {
  assert.equal(remainingMs(1000, 400), 600);
  assert.equal(remainingMs(1000, 5000), 0);
});
test('display rounds up so the start shows the full time', () => {
  assert.equal(displaySeconds(600000), 600);
  assert.equal(displaySeconds(599001), 600);
  assert.equal(displaySeconds(599000), 599);
  assert.equal(displaySeconds(1), 1);
  assert.equal(displaySeconds(0), 0);
});
test('format clock', () => {
  assert.equal(formatClock(600), '10:00');
  assert.equal(formatClock(59), '0:59');
  assert.equal(formatClock(3600), '1:00:00');
  assert.equal(formatClock(5400), '1:30:00');
  assert.equal(formatClock(-5), '0:00');
});
test('progress', () => {
  assert.equal(progress(600, 600), 0);
  assert.equal(progress(300, 600), 0.5);
  assert.equal(progress(0, 600), 1);
  assert.equal(progress(5, 0), 1);
});
test('parse durations', () => {
  assert.equal(parseDuration('10'), 600);
  assert.equal(parseDuration('2.5'), 150);
  assert.equal(parseDuration('10:00'), 600);
  assert.equal(parseDuration('1:30:00'), 5400);
  assert.equal(parseDuration('90s'), 90);
  assert.equal(parseDuration('1h 30m'), 5400);
  assert.equal(parseDuration('2 min'), 120);
  assert.equal(parseDuration('1 hour and 15 minutes'), 4500);
  assert.ok(Number.isNaN(parseDuration('')));
  assert.ok(Number.isNaN(parseDuration('abc')));
  assert.ok(Number.isNaN(parseDuration('10:75')));
});
