import assert from 'node:assert/strict';
import test from 'node:test';
import { validBounds } from '../src/bounds.mjs';
import { clamp } from '../src/math.mjs';

// Exact BigInt reference used to derive large-magnitude expectations without
// calling the implementation or hard-coding computed constants.
const referenceClamp = (n, lo, hi) => {
  if (lo > hi) return null;
  if (n < lo) return lo;
  if (n > hi) return hi;
  return n;
};

const toExactNumber = (value) => {
  const asNumber = Number(value);
  // The reference stays exact only while the BigInt round-trips through Number.
  assert.equal(BigInt(asNumber), value);
  return asNumber;
};

test('validBounds accepts ordered bounds', () => {
  assert.equal(validBounds(1, 2), true);
  assert.equal(validBounds(0, 10), true);
  assert.equal(validBounds(-5, -1), true);
});

test('validBounds accepts equal bounds', () => {
  assert.equal(validBounds(2, 2), true);
  assert.equal(validBounds(-4, -4), true);
  assert.equal(validBounds(0, 0), true);
});

test('validBounds rejects reversed bounds', () => {
  assert.equal(validBounds(2, 1), false);
  assert.equal(validBounds(-1, -5), false);
  assert.equal(validBounds(0.5, -0.5), false);
});

test('clamp returns null for reversed bounds', () => {
  assert.equal(clamp(9, 3, 1), null);
  assert.equal(clamp(1, 2, 1), null);
  assert.equal(clamp(0, -1, -5), null);
});

test('clamp keeps interior values and returns the bounds outside them', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-1, 0, 10), 0);
  assert.equal(clamp(11, 0, 10), 10);
});

test('clamp returns n at the interval boundaries', () => {
  assert.equal(clamp(0, 0, 10), 0);
  assert.equal(clamp(10, 0, 10), 10);
});

test('clamp collapses to equal bounds', () => {
  assert.equal(clamp(3, 3, 3), 3);
  assert.equal(clamp(2, 3, 3), 3);
  assert.equal(clamp(5, 3, 3), 3);
});

test('clamp handles negative bounds', () => {
  assert.equal(clamp(-20, -10, -2), -10);
  assert.equal(clamp(-1, -10, -2), -2);
  assert.equal(clamp(-7, -10, -2), -7);
});

test('clamp matches an exact BigInt reference for large magnitudes', () => {
  const scale = 10n ** 15n;
  const cases = [
    { n: -12n * scale, lo: -7n * scale, hi: 3n * scale },
    { n: 9n * scale, lo: -7n * scale, hi: 3n * scale },
    { n: -3n * scale, lo: -7n * scale, hi: 3n * scale },
    { n: -7n * scale, lo: -7n * scale, hi: 3n * scale },
    { n: 3n * scale, lo: -7n * scale, hi: 3n * scale },
    { n: 4n * scale, lo: 5n * scale, hi: 5n * scale },
    { n: 1n * scale, lo: 3n * scale, hi: -3n * scale },
  ];

  for (const { n, lo, hi } of cases) {
    const expected = referenceClamp(n, lo, hi);
    const actual = clamp(toExactNumber(n), toExactNumber(lo), toExactNumber(hi));
    assert.equal(actual, expected === null ? null : toExactNumber(expected));
  }
});
