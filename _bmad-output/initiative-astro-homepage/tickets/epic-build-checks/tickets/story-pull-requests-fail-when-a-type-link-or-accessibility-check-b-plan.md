---
title: 'Pull requests fail when a type, link, or accessibility check breaks'
type: feature
ticket: '1'
created: '2026-12-04'
status: built
baseline_revision: 'a453619a6aef9323d6d50359d5c35d16f10e00d0'
route: full
route_source: auto
risk: medium
review: quick
review_source: pinned
lenses_ran: [quick, quick]
review_loop_iteration: 1
context:
  - '{project-root}/_bmad-output/website-design-academic-homepage/EXPERIENCE.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Nothing checks the Astro site on a pull request. The only PR workflow (`build.yml`) builds Hugo on PRs into `main`, so an agent edit that breaks a type, a data file, a link, or contrast in one theme merges silently.

**Approach:** One new workflow, `checks.yml`, runs on PRs into `astro-rebuild` and `main`: `astro check`, `astro build`, a link check of `dist/`, and axe through Playwright on every HTML page in `dist/` in light and dark. One package script, `pnpm check`, runs the same four steps locally. Lucas makes the job a required check.

## Boundaries & Constraints

**Always:** Pages are found from `dist/**/*.html` at run time, never from a list. Any failure exits non-zero and names the file, link, or page and theme. Pin new dev dependencies to exact versions. Keep the `pnpm build` contract (exit 0, writes `dist/`).

**Never:** Change `deploy.yml` or `build.yml` (Hugo still deploys from `main`). Add the old-address list to the link check (story 5.1). Check external links (flaky on CI; the story asks about pages that do not exist). Silence an axe rule or a type error to get green; fix the page instead. Add visual comparison against mockups.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Clean PR | current `astro-rebuild` | all four steps pass, job green | none |
| Type error | `const x: number = 'a'` in a `.astro`/`.ts` file | `astro check` fails | log names the file and line |
| Broken data | a field removed from `src/data/site.json` that a page reads, or an unparseable `publications.bib` record | `astro check` or the build fails | log names the file |
| Dead link | `<a href="/nope/">` or `href="/publications/#no-such-id"` | link check fails | log names the broken URL and the page it is on |
| Dark-only contrast | low-contrast color only under the dark tokens | axe fails for dark, passes for light | failing test title names page path and `dark` |
| New page | `src/pages/x.astro`, no workflow change | link and axe checks include `/x/` | none |

</frozen-after-approval>

## Code Map

- `package.json` -- scripts: `build` is `astro build`; `lint` is a placeholder (leave it). Add dev deps and the check scripts here.
- `.github/workflows/build.yml` -- Hugo build, also called by `deploy.yml`; reuse its action versions (`actions/checkout@v7`, `actions/setup-node@v6`, `pnpm/action-setup@v6`, which reads `packageManager: pnpm@10.14.0`). Do not edit.
- `.github/workflows/deploy.yml` -- do not edit.
- `src/layouts/Base.astro:50-60` -- theme: inline script applies `localStorage.theme` (`light`/`dark`) as `data-theme` on `<html>`; with none stored, CSS follows `prefers-color-scheme`.
- `src/styles/global.css:8-29` -- light tokens on `:root`; dark tokens under `prefers-color-scheme: dark` and `[data-theme="dark"]` (identical values).
- `src/pages/` -- `index.astro`, `publications/index.astro`, `courses/index.astro`; `dist/` currently holds three HTML pages. `public/` holds only `favicon.svg`, 57 `.jpg` quiz files and `uploads/resume.pdf`, so every `dist` HTML page is Astro-rendered.
- `tsconfig.json` -- extends `astro/tsconfigs/strict`, includes `**/*` (so `src/lib/bib.test.ts` and the new spec are type-checked).
- `.gitignore` -- add Playwright output folders.
- `AGENTS.md` "Running and verifying" -- says verify with `pnpm build`; add `pnpm check`.

## Tasks & Acceptance

**Execution:**
- [x] `package.json` -- add exact-pinned dev deps `@astrojs/check@0.9.12`, `typescript@6.0.3` (`@astrojs/check` peers `^5 || ^6`; 7.x is not accepted), `@playwright/test@1.65.2`, `@axe-core/playwright@4.14.1`, `linkinator@8.1.0` via `pnpm add -D -E`; add scripts `check:types` (`astro check`), `check:links`, `check:a11y` (`playwright test`), and `check` running types, `build`, links, a11y in that order, stopping at the first failure -- one command for local and CI.
- [x] `linkinator.config.json` (or flags in `check:links`) -- check every `dist/**/*.html` page, recurse, `checkFragments: true`, skip any URL not on the local server -- dead internal pages and anchors fail.
- [x] `playwright.config.ts` -- `testDir: 'tests'`, chromium only, `webServer` runs `astro preview` on a fixed port with `reuseExistingServer: !process.env.CI`, `forbidOnly` and `retries: 0` in CI, `list` reporter.
- [x] `tests/a11y.spec.ts` -- at load time glob `dist/**/*.html`, map each file to its URL path (`index.html` → `/`, `x/index.html` → `/x/`, other `y.html` → `/y.html`), and for each page × the three theme states in Design Notes define a test titled `<path> (<state>)` that sets up that state, asserts the rendered theme, loads the page, runs `AxeBuilder` with tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`, and asserts zero violations with a message listing each rule id, help text and target selectors. Throw if `dist/` has no HTML, so a missing build cannot pass.
- [x] `.github/workflows/checks.yml` -- name `Checks`, job id and name `site-checks`; `on: pull_request` for `astro-rebuild` and `main`, plus `workflow_dispatch`; `permissions: contents: read`; concurrency per head ref; Node 24; `pnpm install --frozen-lockfile`; `pnpm exec playwright install --with-deps chromium`; then `pnpm check` -- the required check Lucas turns on.
- [x] `.gitignore` -- add `test-results/` and `playwright-report/`.
- [x] `AGENTS.md` -- in "Running and verifying", say `pnpm check` runs the four PR checks and must pass before a PR; first run needs `pnpm exec playwright install chromium`.
- [x] Fix whatever existing code `astro check`, the link check or axe flag on the current pages, in the page or CSS, keeping WCAG 2.2 AA.

**Acceptance Criteria:**
- Given a clean checkout of this branch, when `pnpm check` runs, then all four steps pass and it exits 0.
- Given each deliberate break in the I/O matrix applied locally one at a time, when `pnpm check` runs, then it exits non-zero at the expected step and the output names the file, link, or page and theme; each break is reverted afterwards.
- Given a new page added under `src/pages/` with no other change, when `pnpm check` runs, then the a11y output lists `/<new>/ (light)`, `(dark)` and `(dark, chosen)` tests and the link check scans it; the page is removed afterwards.
- Given the PR opened into `astro-rebuild`, when CI runs, then the `site-checks` job runs and passes.
- Given Lucas makes `site-checks` required in GitHub's settings, when a PR fails it, then GitHub blocks its merge (HITL; Lucas confirms).

## Implementation Notes

- **Link seeding:** linkinator's own glob seeding works. `linkinator.config.json` sets `serverRoot: "dist"`, and `check:links` passes the quoted glob `"**/*.html"`, which linkinator expands under `dist/` and serves with `dist/` as the site root. No generated seed list was needed. An unlinked page (`src/pages/x.astro` in the new-page check) shows up as `x/index.html` in the debug crawl.
- **Local-only links:** the config skips every URL that does not start with `http(s)://localhost` or `127.0.0.1`. That covers external links and the absolute `https://llayman.github.io/...` canonical, `og:url` and `og:image` addresses. `mailto:` links are skipped by linkinator itself.
- **astro preview runs in the background under an AI agent:** Astro 7 moves `astro preview` to a background daemon when it detects an AI agent (`AI_AGENT`, `CLAUDECODE`). Playwright then sees the webServer process exit and fails. The webServer command passes `--ignore-lock`, which keeps it in the foreground. CI does not trigger the background mode, but the flag does no harm there.
- **Port:** preview uses `127.0.0.1:4399`, not 4321, so `reuseExistingServer` can never pick up a running `astro dev`.
- **Theme check:** before running axe, each test asserts that `data-theme` on `<html>` equals the theme under test, so a run that rendered the other theme cannot pass.
- **Missing build:** Playwright starts the webServer before it loads the spec, so a bad `dist/` fails there first. With no `dist/`, `astro preview` exits ("not able to start"). With a `dist/` that has no `index.html`, the server never answers `/` and the run times out after 60 s. Both exit non-zero. The spec's own throw on an empty page list is a backstop that these cases never reach.
- **Existing-code fixes:** `astro check` flagged only `src/lib/bib.test.ts`, which could not resolve `node:test`, `node:assert/strict` or `node:fs`; see the Plan Change Log. axe and the link check found nothing on the current three pages, so no page or CSS changed.
- **Violation report:** the spec asserts `violations.length` is 0 rather than `toEqual([])`, so a failure prints the rule id, help text and target list without a several-hundred-line JSON diff of the axe result.
- **Break outcomes (2026-12-04, second pass):** clean `pnpm check` exit 0, 9 a11y tests pass, link check clean. Type error appended to `src/lib/bib.ts`: `astro check` fails, `src/lib/bib.ts:417:14 - error ts(2322)`. `copyrightYear` removed from `site.json`: `astro check` fails, `src/layouts/Base.astro:103:26 ... Property 'copyrightYear' does not exist`. Unclosed record appended to `publications.bib`: build fails, `publications.bib line 885: unbalanced braces`. `href="/nope/"` on home: link check fails, `[404] nope/` under `index.html`. `href="/publications/#no-such-id"`: link check fails, `[#] publications/#no-such-id` under `index.html`. `--mute: #33363C` in the `prefers-color-scheme: dark` block only: the three `(dark)` tests fail on color-contrast, light and `(dark, chosen)` pass. Same value in the `[data-theme="dark"]` block only: the three `(dark, chosen)` tests fail, the rest pass. New `src/pages/x.astro`: `/x/ (light)`, `(dark)`, `(dark, chosen)` run and pass (12 tests); with a dead link added, the link check reports it under the unlinked `x/index.html`. Every break was reverted and `git status` showed `src/` and `publications.bib` clean. With `dist/` moved aside, `CI=true pnpm check:a11y` exits 1 with "Process from config.webServer was not able to start". After `rm -rf node_modules && pnpm install --frozen-lockfile`, `CI=true pnpm check` exits 0.
- **Local install:** after `pnpm add -D`, the hoisted `node_modules` was missing `@emnapi/core`, which `@astrojs/check` needs, even though the lockfile was correct. `rm -rf node_modules && pnpm install --frozen-lockfile` fixed it, and a clean install from the lockfile in a scratch folder was fine. Existing checkouts may need the same reinstall after pulling.
- **Walkthrough fix (2026-12-04, Lucas):** the linkinator CLI skipped every full `https://llayman.github.io/...` link, so a dead one passed. The CLI cannot fix this: skip rules run on found links before any rewrite, and it has no fixed port. `check:links` now runs `scripts/check-links.mjs`, which calls linkinator's library with port 4398, rewrites the site's own address to the local server, and skips only other sites; `linkinator.config.json` is removed. Tested: dead full-address link, dead relative link and missing anchor each fail naming the page; the clean build passes with 69 links.

## Plan Change Log

- 2026-12-04 (review loop 1): **Trigger:** quick review found every dark axe test stored `theme=dark`, so `[data-theme="dark"]` overrode the `prefers-color-scheme: dark` block and the system-dark tokens most dark visitors get were never checked; a low-contrast value placed only there passed. **Amended:** Design Notes (three theme states with golden example), the `tests/a11y.spec.ts` task, the new-page AC, and Verification (9 tests; split dark-only contrast break; record outcomes). **Avoids:** a test suite that only checks one of the two dark token blocks. **KEEP:** everything else from the first pass worked and must survive: exact pins incl. `@types/node@24.19.4`; `check` script order and `check:links` = `linkinator "**/*.html"` with `linkinator.config.json` (`serverRoot: dist`, recurse, `checkFragments`, local-only skip regex); `playwright.config.ts` on `127.0.0.1:4399` with `astro preview --ignore-lock`; spec's file discovery, `toUrlPath`, empty-dist throw, axe tags and violation report; `checks.yml` exactly as before (pnpm setup before setup-node with `cache: pnpm`, `checks-` concurrency group); `.gitignore` and `AGENTS.md` lines. After `pnpm add`, reinstall with `rm -rf node_modules && pnpm install --frozen-lockfile` if `astro check` crashes on `@emnapi/core`.
- 2026-12-04: added a sixth exact-pinned dev dependency, `@types/node@24.19.4` (Node 24 line). Without it, `astro check` fails on the existing `src/lib/bib.test.ts` (`Cannot find name 'node:test'`), and the new `tests/a11y.spec.ts` and `playwright.config.ts` also import `node:` modules. No `tsconfig.json` change was needed.

## Review Triage Log

- Pass 1 (quick): high 0, medium 1, low 0, false 1, maybe-false 0.
  - medium, bad_plan -- `tests/a11y.spec.ts` dark tests always set `data-theme="dark"`; `global.css:23-29` (same specificity, later) then overrides `global.css:16-22`, so the system-dark tokens are never tested. Confirmed: a value changed only in the system-dark block would not reach any test. Plan Design Notes prescribed storing the theme, so looped back.
  - false -- "plan records no outcome for AC 2/4": the implementer ran every matrix break and reported each step and the file, link, or page it named; the orchestrator reran the dark-contrast break (3 dark tests failed on color-contrast, light passed). No code defect named. Recording outcomes in Implementation Notes is added to Verification anyway.
- Pass 2 (quick): high 0, medium 0, low 2, false 1, maybe-false 0.
  - false -- "AC4/AC5 have no evidence": both depend on the PR existing and Lucas's GitHub setting; no code defect. They are handed to Lucas at presentation.
  - low, patch -- `README.md:86` tree comment and `README.md:183-189` workflow table omit `checks.yml`; confirmed by reading both. Fix: add the row and `checks` to the comment.
  - low, defer -- `AGENTS.md:22` still says "Verify with `pnpm build`" beside the new `pnpm check` bullet, so an agent may take the build alone as enough; confirmed. Fix edits an agent-context file, so deferred to deferred-work.md.

## Design Notes

- **Link checker: linkinator, not a custom script.** It serves `dist/` itself, checks fragments, and story 5.1 can feed it the old addresses. Seed it with every HTML file so an unlinked page is still scanned (R3). If its glob seeding does not serve paths from `dist/` as the site root, generate the seed list in the script instead; record which in Implementation Notes.
- **Theme states in axe.** The dark tokens live in two CSS blocks (`prefers-color-scheme: dark` with nothing stored, and `[data-theme="dark"]`); the second wins whenever `data-theme="dark"` is set, so each block needs its own test. Light tokens live only on `:root`. Three states per page:
  - `light` -- `colorScheme: 'light'`, nothing stored; assert `<html>` has no `data-theme`.
  - `dark` -- `colorScheme: 'dark'`, nothing stored (the default for a dark-system visitor and the only dark path without script); assert no `data-theme`.
  - `dark, chosen` -- `colorScheme: 'light'`, `localStorage.theme = 'dark'` via `addInitScript`; assert `data-theme="dark"`.
- **Test per page and state**, generated from the file list, so a failure names both in its title and a new page needs no edit:

```ts
const states = [
  { name: 'light', scheme: 'light', stored: null },
  { name: 'dark', scheme: 'dark', stored: null },
  { name: 'dark, chosen', scheme: 'light', stored: 'dark' },
] as const;
for (const path of pages) for (const s of states)
  test(`${path} (${s.name})`, async ({ page }) => { /* emulateMedia, optional init script, goto, assert data-theme, axe */ });
```

- **Required check on `main`:** the workflow reaches `main` only at cutover (5.2). Requiring `site-checks` on `main` before then would leave every Hugo PR into `main` waiting on a check that never runs, so Lucas should turn it on for `main` with the cutover PR.

## Verification

**Commands:**
- `pnpm install --frozen-lockfile && pnpm check` -- expected: exit 0, three pages × three theme states (9 tests) pass axe, link check reports no broken links.
- `pnpm build` -- expected: exit 0, writes `dist/`.
- `node --test --experimental-strip-types src/lib/bib.test.ts` -- expected: still passes.

**Manual checks:**
- Apply each I/O-matrix break in turn, run `pnpm check`, confirm it fails naming the right thing, revert, and confirm `git status` is clean of the break. For dark-only contrast, run it twice: once with the low-contrast value only in the `prefers-color-scheme: dark` block (expect only `(dark)` tests to fail) and once only in the `[data-theme="dark"]` block (expect only `(dark, chosen)` to fail). Record each break's outcome in Implementation Notes.
- After the PR opens, confirm the `site-checks` run on GitHub is green.
