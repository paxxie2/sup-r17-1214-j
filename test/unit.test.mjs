import assert from 'node:assert/strict';
import test from 'node:test';
import { clampUnit } from '../src/math.mjs';

test('clampUnit clamps values below the unit range', () => {
  assert.equal(clampUnit(-1), 0);
});

test('clampUnit keeps the lower boundary', () => {
  assert.equal(clampUnit(0), 0);
});

test('clampUnit keeps interior values', () => {
  assert.equal(clampUnit(0.25), 0.25);
});

test('clampUnit keeps the upper boundary', () => {
  assert.equal(clampUnit(1), 1);
});

test('clampUnit clamps values above the unit range', () => {
  assert.equal(clampUnit(2), 1);
});
