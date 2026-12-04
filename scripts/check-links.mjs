// Link check of the built site in dist/: every HTML page, every internal link and #anchor.
// Links written as full https://llayman.github.io/... addresses are checked against the
// build too, so a dead one fails like a relative link. Other sites are skipped.
// Uses linkinator's library because its CLI has no fixed port, which the rewrite needs.
import process from 'node:process';
import { LinkChecker } from 'linkinator';

const port = 4398;
const local = `http://127.0.0.1:${port}`;
const site = 'https://llayman.github.io';

const result = await new LinkChecker().check({
  path: '**/*.html',
  serverRoot: 'dist',
  port,
  recurse: true,
  checkFragments: true,
  urlRewriteExpressions: [{ pattern: /^https:\/\/llayman\.github\.io(?=\/|$)/, replacement: local }],
  // Skip rules run before the rewrite, so the site's own address must not be skipped.
  linksToSkip: ['^(?!https?://(localhost|127\\.0\\.0\\.1|llayman\\.github\\.io)[:/])'],
});

const show = (url) => (url ?? '').replace(local, site);
const broken = result.links.filter((link) => link.state === 'BROKEN');
for (const link of broken) {
  // A page that exists with a missing #anchor comes back as a 200 marked broken.
  const reason = link.status === 200 ? 'missing anchor' : link.status;
  console.error(`[${reason}] ${show(link.url)}  on ${show(link.parent)}`);
}
console.log(`Link check: ${result.links.length} links scanned, ${broken.length} broken.`);
process.exit(result.passed ? 0 : 1);
