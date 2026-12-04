<!-- bmad:context -->
<!-- Verified 2026-12-04 against 2d27212. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## llayman.github.io

Personal academic website: a static Astro site (plain CSS, YAML content collections checked by Zod, publications parsed from `publications.bib`), deployed to GitHub Pages from `main` by GitHub Actions. `README.md` is the maintainer guide; BMad planning output lives in `_bmad-output/`, with the design contract in `_bmad-output/design-direction-academic-homepage/DESIGN.md` and `_bmad-output/website-design-academic-homepage/EXPERIENCE.md`.

## Policy

- Meet WCAG 2.2 AA in everything you add or change: meaningful `alt` text on images (`alt=""` only for decorative ones), heading levels in order, descriptive link text (never "click here"), and AA contrast in both themes in `src/styles/global.css`.
- Work on a branch and open a PR to `main`. Push to `main` only when explicitly told to. Never base work on or target `gh-pages` or `master` — both are stale; Pages deploys from Actions on `main`.
- Never rename, move, or delete files in `public/glu-life-quiz/` or `public/uploads/resume.pdf` — external pages link to `/glu-life-quiz/<name>` and `/uploads/resume.pdf`. The quiz files' bytes must stay identical; only Lucas replaces `resume.pdf`'s contents. Adding files is fine.

## Where things are

- Before editing `publications.bib`, `src/content/`, `src/data/`, or `.github/workflows/`, read the matching section of `README.md`.

## Running and verifying

- `pnpm check` runs the five PR checks in order (`astro check`, `astro build`, a link check of `dist/`, `check:addresses` for the old addresses and static-file checksums, axe on every `dist` page except the 73 redirect pages in light, dark and chosen dark) and must pass before opening a PR; CI's `site-checks` job runs the same command. The first run needs `pnpm exec playwright install chromium`.
- After changing `src/lib/`, also run `node --test --experimental-strip-types src/lib/*.test.ts`; neither `pnpm check` nor CI runs the unit tests.

<!-- /bmad:context -->
