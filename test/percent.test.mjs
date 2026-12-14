import assert from 'node:assert/strict';
import test from 'node:test';
import { clampPercent } from '../src/math.mjs';

test('clampPercent clamps values below the percent range', () => {
  assert.equal(clampPercent(-1), 0);
});

test('clampPercent keeps the lower boundary and interior values', () => {
  assert.equal(clampPercent(0), 0);
  assert.equal(clampPercent(37), 37);
});

test('clampPercent keeps the upper boundary', () => {
  assert.equal(clampPercent(100), 100);
});

test('clampPercent clamps values above the percent range', () => {
  assert.equal(clampPercent(101), 100);
});
