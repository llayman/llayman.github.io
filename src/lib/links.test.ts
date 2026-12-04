// Run with: node --test --experimental-strip-types src/lib/links.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasBrokenLink, linkSegments, plainText } from './links.ts';

test('a line splits into text and links in order', () => {
  assert.deepEqual(linkSegments('Chief Technology Officer, [NSAT Systems](https://nsat.ai)'), [
    { text: 'Chief Technology Officer, ' },
    { text: 'NSAT Systems', href: 'https://nsat.ai' },
  ]);
  assert.deepEqual(linkSegments('[Computer Science](https://uncw.edu/csc)'), [{ text: 'Computer Science', href: 'https://uncw.edu/csc' }]);
  assert.deepEqual(linkSegments('Associate Professor'), [{ text: 'Associate Professor' }]);
});

test('plain text drops the addresses', () => {
  assert.equal(plainText('CTO, [NSAT Systems](https://nsat.ai) and [X](https://x.org)'), 'CTO, NSAT Systems and X');
});

test('a malformed link is caught, a good one or none is not', () => {
  assert.equal(hasBrokenLink('[NSAT Systems](nsat.ai)'), true);
  assert.equal(hasBrokenLink('[NSAT Systems] (https://nsat.ai)'), true);
  assert.equal(hasBrokenLink('[NSAT Systems](https://nsat.ai'), true);
  assert.equal(hasBrokenLink('[NSAT Systems](https://nsat.ai)'), false);
  assert.equal(hasBrokenLink('Associate Professor'), false);
});
