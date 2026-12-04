// Proves every address in the page plan's "Addresses that already exist" table against dist/:
// - each of the 73 old /publications/<slug>/ addresses is a redirect page to /publications/#<key>,
//   and that entry exists on /publications/ (the link check also follows each fallback link);
// - the 57 quiz files are served with the checksums recorded before the move, and resume.pdf is
//   served at its address (its contents may change; Lucas replaces the CV);
// - the retired HugoBlox listings and feed are not built, so they reach the not-found page.
// Prints each failing address and exits 1.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import process from 'node:process';

const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path.replace(/^\//, ''), dist));
const slugs = JSON.parse(readFileSync(new URL('../src/data/legacy-publication-slugs.json', import.meta.url), 'utf8'));
const statics = JSON.parse(readFileSync(new URL('../src/data/legacy-static-files.json', import.meta.url), 'utf8'));
const retired = ['/authors/', '/tags/', '/publication_types/', '/index.xml'];

const failures = [];
const fail = (address, reason) => failures.push(`${address}  ${reason}`);
const builtPath = (address) => (address.endsWith('/') ? `${address}index.html` : address);

const publications = read('/publications/index.html').toString();
const ids = new Set([...publications.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1].replaceAll('&amp;', '&')));

if (Object.keys(slugs).length !== 73) fail('src/data/legacy-publication-slugs.json', `lists ${Object.keys(slugs).length} addresses, not 73`);
for (const [slug, key] of Object.entries(slugs)) {
  const address = `/publications/${slug}/`;
  const file = new URL(builtPath(address).slice(1), dist);
  if (!existsSync(file)) {
    fail(address, 'no redirect page');
    continue;
  }
  const page = readFileSync(file, 'utf8');
  if (!page.includes(`content="0; url=/publications/#${key}"`)) fail(address, `does not redirect to /publications/#${key}`);
  if (!ids.has(key)) fail(address, `/publications/ has no entry #${key}`);
}

if (Object.keys(statics).length !== 57) fail('src/data/legacy-static-files.json', `lists ${Object.keys(statics).length} files, not 57`);
for (const [address, sha256] of Object.entries(statics)) {
  const file = new URL(address.slice(1), dist);
  if (!existsSync(file)) fail(address, 'missing');
  else if (createHash('sha256').update(readFileSync(file)).digest('hex') !== sha256) fail(address, 'checksum differs from before the move');
}
if (!existsSync(new URL('uploads/resume.pdf', dist))) fail('/uploads/resume.pdf', 'missing');

for (const address of retired) {
  if (existsSync(new URL(builtPath(address).slice(1), dist))) fail(address, 'is built; it should reach the not-found page');
}
if (!existsSync(new URL('404.html', dist))) fail('/404.html', 'missing');

for (const line of failures) console.error(line);
console.log(`Old addresses: ${Object.keys(slugs).length} redirects, ${Object.keys(statics).length} quiz files, resume.pdf, ${retired.length} retired, ${failures.length} failing.`);
process.exit(failures.length ? 1 : 0);
