// Run with: node --test --experimental-strip-types src/lib/jsonld.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseBib } from './bib.ts';
import { PERSON_ID, articleLd, ldJson, personLd } from './jsonld.ts';

test('an article links Lucas to the Person and leaves out fields the record lacks', () => {
  const [pub] = parseBib('@misc{Layman2099,\n title = {A Tool},\n author = {Layman, Lucas and Doe, Jane},\n year = {2099}\n}');
  const ld = articleLd(pub) as Record<string, unknown>;
  assert.equal(ld['@type'], 'ScholarlyArticle');
  assert.equal(ld['@id'], 'https://llayman.github.io/publications/#Layman2099');
  assert.deepEqual(ld.author, [
    { '@id': PERSON_ID, '@type': 'Person', name: 'Lucas Layman' },
    { '@type': 'Person', name: 'Jane Doe' },
  ]);
  for (const field of ['isPartOf', 'pagination', 'abstract', 'sameAs']) assert.equal(field in ld, false, field);
});

test('ldJson escapes < so a value cannot close the script tag', () => {
  assert.equal(ldJson({ a: '</script>' }), '{"a":"\\u003c/script>"}');
});

test('the Person carries the profile facts and leaves out a missing role', () => {
  const links = { scholar: 'https://scholar.example/', github: 'https://github.com/x' };
  const ld = personLd({ name: 'Lucas Layman', email: 'a@b.edu', dept: 'CS', links }, 'https://x/p.jpg') as Record<string, unknown>;
  assert.equal(ld['@type'], 'Person');
  assert.equal(ld['@id'], PERSON_ID);
  assert.equal(ld.email, 'mailto:a@b.edu');
  assert.equal('jobTitle' in ld, false);
  assert.deepEqual(ld.sameAs, Object.values(links));
});

test('the Person carries postnominals as honorificSuffix, and leaves it out when there are none', () => {
  const links = { github: 'https://github.com/x' };
  const withPhd = personLd({ name: 'Lucas Layman', postnominals: 'PhD', email: 'a@b.edu', links }, 'https://x/p.jpg') as Record<string, unknown>;
  assert.equal(withPhd.honorificSuffix, 'PhD');
  assert.equal(withPhd.name, 'Lucas Layman');
  const without = personLd({ name: 'Lucas Layman', email: 'a@b.edu', links }, 'https://x/p.jpg') as Record<string, unknown>;
  assert.equal('honorificSuffix' in without, false);
});
