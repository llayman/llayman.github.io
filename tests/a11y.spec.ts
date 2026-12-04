import { globSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Every built page, found at run time, so a new page needs no change here. The 73 old per-paper
// addresses are left out: each redirects to /publications/ at once, so axe would only re-check it.
const distDir = fileURLToPath(new URL('../dist/', import.meta.url));
const slugs = JSON.parse(readFileSync(new URL('../src/data/legacy-publication-slugs.json', import.meta.url), 'utf8'));
const redirects = Object.keys(slugs).map((slug) => `publications/${slug}/index.html`);
const files = globSync('**/*.html', { cwd: distDir, exclude: redirects }).sort();
if (files.length === 0) {
  throw new Error(`No HTML pages in ${distDir}. Run \`pnpm build\` first.`);
}

// dist file to URL path: index.html -> /, x/index.html -> /x/, y.html -> /y.html
function toUrlPath(file: string): string {
  const posix = file.split('\\').join('/');
  if (posix === 'index.html') return '/';
  if (posix.endsWith('/index.html')) return `/${posix.slice(0, -'index.html'.length)}`;
  return `/${posix}`;
}

const pages = files.map(toUrlPath);

// The dark tokens live in two CSS blocks: system dark with nothing stored, and a stored
// dark choice. Each gets its own state so both are checked.
const states = [
  { name: 'light', scheme: 'light', stored: null },
  { name: 'dark', scheme: 'dark', stored: null },
  { name: 'dark, chosen', scheme: 'light', stored: 'dark' },
] as const;

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const path of pages) {
  for (const s of states) {
    test(`${path} (${s.name})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: s.scheme });
      if (s.stored) {
        await page.addInitScript((theme) => {
          window.localStorage.setItem('theme', theme);
        }, s.stored);
      }
      await page.goto(path);

      const html = page.locator('html');
      if (s.stored) {
        await expect(html).toHaveAttribute('data-theme', s.stored);
      } else {
        await expect(html).not.toHaveAttribute('data-theme');
      }

      const results = await new AxeBuilder({ page }).withTags(tags).analyze();
      const report = results.violations
        .map((v) => {
          const targets = v.nodes.map((n) => `    ${n.target.join(' ')}`).join('\n');
          return `${v.id}: ${v.help}\n${targets}`;
        })
        .join('\n');
      // Compare the count, not the array, so the failure shows this report rather than a raw diff.
      expect(results.violations.length, `axe violations on ${path} (${s.name}):\n${report}`).toBe(0);
    });
  }
}
