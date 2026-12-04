// Run with: node --test --experimental-strip-types src/lib/selected.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseBib } from './bib.ts';
import { pickSelected } from './selected.ts';

const pubs = parseBib(readFileSync(new URL('../../publications.bib', import.meta.url), 'utf8'));

test('selected keys come back newest first, whatever their order in the list', () => {
  const picked = pickSelected(pubs, ['Layman2016a', 'Layman2023', 'Layman2020']);
  assert.deepEqual(picked.map((p) => p.key), ['Layman2023', 'Layman2020', 'Layman2016a']);
});

test('a key not in publications.bib fails, naming the file and key', () => {
  assert.throws(() => pickSelected(pubs, ['Layman2023', 'Nobody1999']), /selected-publications\.yaml: id: "Nobody1999"/);
});
