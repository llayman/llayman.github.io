<!-- bmad:context -->
<!-- Verified 2026-12-03 against 6b827ea. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## llayman.github.io

Personal academic website, deployed to GitHub Pages by GitHub Actions. The live site on `main` is Hugo (extended) with the HugoBlox `academic-cv` theme as a Hugo Module, Tailwind v4 and Pagefind; the `astro-rebuild` branch replaces it with a static Astro site, and the Hugo files stay until the cutover. `README.md` is the maintainer guide for the Hugo site; BMad planning output lives in `_bmad-output/`.

## Policy

- Meet WCAG 2.2 AA in everything you add or change: meaningful `alt` text on images (`alt=""` only for decorative ones), heading levels in order, descriptive link text (never "click here"), and AA contrast in any CSS under `layouts/_partials/hooks/head-end/`.
- Work on a branch and open a PR. Astro rebuild story PRs target `astro-rebuild` until the cutover PR merges it into `main`; everything else targets `main`. Push to `main` only when explicitly told to. Never base work on or target `gh-pages` or `master` — both are stale; Pages deploys from Actions on `main`.
- Never rename, move, or delete files in `public/glu-life-quiz/` or `public/uploads/resume.pdf` — external pages link to `/glu-life-quiz/<name>` and `/uploads/resume.pdf`, and the bytes must stay identical. Adding files is fine.
- Never silence Hugo `WARN`s with `ignoreLogs`; fix the underlying config or content.

## Where things are

- Before editing `publications.bib`, `content/publications/`, `go.mod`, or `.github/workflows/`, read the matching section of `README.md`.

## Running and verifying

- Use Hugo extended at the version in `hugoblox.yaml` `build.hugo_version`; CI reads it there, so bump it there.
- `pnpm lint` is a placeholder that checks nothing. Verify with `pnpm build` (Astro), which must exit 0 and write `dist/`.
- `pnpm check` runs the four PR checks in order (`astro check`, `astro build`, a link check of `dist/`, axe on every `dist` page in light, dark and chosen dark) and must pass before opening a PR; CI's `site-checks` job runs the same command. The first run needs `pnpm exec playwright install chromium`.

## Known pitfalls

- After any publication import (local `academic import` or the "Import Publications From Bibtex" PR), run `python3 scripts/migrate_pubs.py --write`; the importer writes legacy frontmatter that causes deprecation WARNs, and the `hugoblox migrate publications` command those warnings name does not exist.

<!-- /bmad:context -->
