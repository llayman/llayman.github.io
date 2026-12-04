// Run with: node --test --experimental-strip-types src/lib/bib.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BibParseError, authorName, latexToText, parseAuthors, parseBib, scholarHref } from './bib.ts';

const realBib = readFileSync(new URL('../../publications.bib', import.meta.url), 'utf8');

const one = (record: string) => {
  const pubs = parseBib(record);
  assert.equal(pubs.length, 1);
  return pubs[0];
};

test('name forms: given name first, record order, Layman in bold', () => {
  const authors = parseAuthors('Layman, Lucas and Layman, L. and Lucas Layman and {Corporate Name} and Dennis S {Kubasko Jr.} and {St. Amant}, Robert and Layman, Lucas M');
  assert.deepEqual(authors.map(authorName), [
    'Lucas Layman', 'L. Layman', 'Lucas Layman', 'Corporate Name', 'Dennis S Kubasko Jr.', 'Robert St. Amant', 'Lucas M Layman',
  ]);
  assert.deepEqual(authors.map((a) => a.bold), [true, true, true, false, false, false, true]);
  const [williams, laurie] = parseAuthors('Williams, L and Layman, Laurie');
  assert.equal(williams.bold, false);
  assert.equal(laurie.bold, true);
  assert.equal(parseAuthors('Layman, Anna')[0].bold, false);
});

test('LaTeX in text becomes plain text', () => {
  assert.equal(latexToText('Computers {\\&} Security'), 'Computers & Security');
  assert.equal(latexToText('M{\\"{u}}nch, J{\\"{u}}rgen'), 'Münch, Jürgen');
  assert.equal(latexToText("Caf\\'e and \\c{c}a and na\\\"ive"), 'Café and ça and naïve');
  assert.equal(latexToText('{\\textcopyright} 2013 Springer'), '© 2013 Springer');
  assert.equal(latexToText('56{\\%} of students'), '56% of students');
  assert.equal(latexToText('162--170'), '162–170');
  assert.equal(latexToText('{{Interdisciplinary Collaboration}}'), 'Interdisciplinary Collaboration');
  assert.equal(latexToText('An \\emph{unknown} \\command{argument}'), 'An unknown argument');
});

test('pages get an en dash and the venue is not shortened', () => {
  const pub = one('@inproceedings{K, title={T}, year={2025}, booktitle={Proceedings of the 2025 ACM Southeast Conference (ACMSE 2025)}, pages={162-170}}');
  assert.equal(pub.pages, '162–170');
  assert.equal(pub.venue, 'Proceedings of the 2025 ACM Southeast Conference (ACMSE 2025)');
  assert.equal(one('@article{K, title={T}, year={2025}, journal={J}, pages={9:1--9:11}}').pages, '9:1–9:11');
  assert.equal(one('@article{K, title={T}, year={2025}, pages={Article 1261}}').pages, 'Article 1261');
});

test('link rules: DOI, arXiv, project site and host name', () => {
  const doiUrl = one('@article{K, title={T}, year={2020}, url={http://dx.doi.org/10.1007/s10664-016-9469-x}}');
  assert.equal(doiUrl.doi, '10.1007/s10664-016-9469-x');
  assert.equal(doiUrl.other, undefined);
  assert.equal(one('@article{K, title={T}, year={2020}, doi={http://dx.doi.org/10.1109/MS.2010.152}}').doi, '10.1109/MS.2010.152');
  assert.equal(one('@article{K, title={T}, year={2020}, url={https://arxiv.org/pdf/1609.03614.pdf}}').arxiv, '1609.03614');
  assert.equal(one('@article{K, title={T}, year={2020}, arxivId={1609.03614}}').arxiv, '1609.03614');
  assert.deepEqual(one('@misc{K, title={T}, year={2020}, url={https://example.org/tool/}}').other,
    { label: 'Project site', href: 'https://example.org/tool/' });
  assert.deepEqual(one('@phdthesis{K, title={T}, year={2008}, url={https://www.researchgate.net/x.pdf}}').other,
    { label: 'researchgate.net', href: 'https://www.researchgate.net/x.pdf' });
  assert.equal(one('@article{K, title={T}, year={2020}, doi={10.1/x}, url={https://publisher.example/x}}').other, undefined);
});

test('link rules on the real bib: of 14 records with a url, 4 arXiv, 3 project site, 2 host, 5 DOI only', () => {
  const withUrl = parseBib(realBib).filter((p) => /^\s*url\s*=/im.test(p.raw));
  assert.equal(withUrl.length, 14);
  const shows = (p: (typeof withUrl)[number]) =>
    p.arxiv ? 'arXiv' : p.other?.label === 'Project site' ? 'project' : p.other ? 'host' : p.doi ? 'doi' : 'none';
  const counts: Record<string, number> = {};
  for (const p of withUrl) counts[shows(p)] = (counts[shows(p)] ?? 0) + 1;
  assert.deepEqual(counts, { arXiv: 4, project: 3, host: 2, doi: 5 });
});

test('a misc record with a project site is software; other misc records and papers are not', () => {
  assert.equal(one('@misc{K, title={T}, year={2020}, url={https://example.org/tool/}}').software, true);
  assert.equal(one('@misc{K, title={T}, year={2020}}').software, false);
  assert.equal(one('@article{K, title={T}, year={2020}, url={https://example.org/x}}').software, false);
  const software = parseBib(realBib).filter((p) => p.software).map((p) => p.key).sort();
  assert.deepEqual(software, ['Layman2020a', 'Roden', 'Roden2019a']);
});

test('missing fields stay missing', () => {
  const pub = one('@misc{Bare, title={Only a title}, year={2004}, volume={}}');
  for (const field of ['venue', 'pages', 'doi', 'arxiv', 'other', 'abstract', 'month'] as const) {
    assert.equal(pub[field], undefined, field);
  }
  assert.deepEqual(pub.authors, []);
});

test('fields are case-insensitive, values may be braced, quoted or bare, and raw is exact', () => {
  const record = '@INPROCEEDINGS{Mixed,\n\tTITLE = "Quoted {Title}",\n\tYear = 2024,\n\tmonth = {3},\n  DOI={10.1/ABC}}';
  const pub = one(`% comment\n\n${record}\n\n`);
  assert.equal(pub.title, 'Quoted Title');
  assert.equal(pub.year, 2024);
  assert.equal(pub.month, 3);
  assert.equal(pub.doi, '10.1/ABC');
  assert.equal(pub.type, 'conference');
  assert.equal(pub.raw, record);
  assert.equal(pub.line, 3);
});

test('sort: year descending, then month descending with undated last, then title', () => {
  const pubs = parseBib(`
@misc{A, title={Beta}, year={2020}}
@misc{B, title={Alpha}, year={2020}}
@misc{C, title={Zeta}, year={2020}, month={2}}
@misc{D, title={Any}, year={2021}}
@misc{E, title={Late}, year={2020}, month={11}}
`);
  assert.deepEqual(pubs.map((p) => p.key), ['D', 'E', 'C', 'B', 'A']);
});

test('an unreadable record fails the build, naming its line', () => {
  const noKey = '@misc{K1, title={A}, year={2020}}\n\n@article{\n  title={No key}, year={2020}}\n';
  assert.throws(() => parseBib(noKey), (e: unknown) => e instanceof BibParseError && e.line === 3 && /no key/.test(e.message));
  const neverClosed = '@misc{K1, title={A}, year={2020}}\n@misc{K2, title={Open, year={2020}}\n@misc{K3, title={C}, year={2021}}\n';
  assert.throws(() => parseBib(neverClosed), (e: unknown) => e instanceof BibParseError && e.line === 2);
  const extraClose = '@misc{K1, title={A}, year={2020}}\n@misc{K2, title={B}}, year={2020}}\n';
  assert.throws(() => parseBib(extraClose), (e: unknown) => e instanceof BibParseError && e.line === 2);
});

test('the real bib: 71 records, three type groups, 34 abstracts, unique keys', () => {
  const pubs = parseBib(realBib);
  assert.equal(pubs.length, 71);
  const groups: Record<string, number> = {};
  for (const p of pubs) groups[p.type] = (groups[p.type] ?? 0) + 1;
  assert.deepEqual(groups, { conference: 41, journal: 14, other: 16 });
  assert.equal(pubs.filter((p) => p.abstract).length, 34);
  assert.equal(new Set(pubs.map((p) => p.key)).size, 71);
  assert.equal(pubs[0].year, 2025);
  assert.equal(pubs.at(-1)?.year, 2003);
  for (const p of pubs) {
    assert.ok(realBib.includes(p.raw), p.key);
    assert.doesNotMatch(`${p.title} ${p.venue ?? ''} ${p.abstract ?? ''}`, /[{}\\]/, p.key);
  }
});

test('the Scholar link searches for the exact title, encoded', () => {
  assert.equal(
    scholarHref('Cry Wolf: Toward an Experimentation Platform & "Dataset"'),
    'https://scholar.google.com/scholar?q=%22Cry%20Wolf%3A%20Toward%20an%20Experimentation%20Platform%20%26%20%22Dataset%22%22',
  );
});
