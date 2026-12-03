<!-- bmad:context -->
<!-- Verified 2026-12-03 against a9cfdf6. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## llayman.github.io

Personal academic website. Hugo (extended) with the HugoBlox `academic-cv` theme as a Hugo Module, Tailwind v4 and Pagefind, deployed to GitHub Pages by GitHub Actions. `README.md` is the maintainer guide; BMad planning output lives in `_bmad-output/`.

## Policy

- Meet WCAG 2.2 AA in everything you add or change: meaningful `alt` text on images (`alt=""` only for decorative ones), heading levels in order, descriptive link text (never "click here"), and AA contrast in any CSS under `layouts/_partials/hooks/head-end/`.
- Work on a branch and open a PR into `main`; push to `main` only when explicitly told to. Never base work on or target `gh-pages` or `master` — both are stale; Pages deploys from Actions on `main`.
- Never rename, move, or delete files in `static/glu-life-quiz/` — external pages link to these URLs. Adding files is fine.
- Never silence Hugo `WARN`s with `ignoreLogs`; fix the underlying config or content.

## Where things are

- Before editing `publications.bib`, `content/publications/`, `go.mod`, or `.github/workflows/`, read the matching section of `README.md`.

## Running and verifying

- Use Hugo extended at the version in `hugoblox.yaml` `build.hugo_version`; CI reads it there, so bump it there.
- `pnpm lint` is a placeholder that checks nothing. Verify with `hugo 2>&1 | grep -i warn`, which must print nothing at the pinned version; a newer local Hugo can print deprecations CI does not — report those rather than ignoring them.

## Known pitfalls

- After any publication import (local `academic import` or the "Import Publications From Bibtex" PR), run `python3 scripts/migrate_pubs.py --write`; the importer writes legacy frontmatter that causes deprecation WARNs, and the `hugoblox migrate publications` command those warnings name does not exist.
- Leave `public/`, `resources/`, and `.hugo_build.lock` in place after a build — they are gitignored; deleting them is needless.

<!-- /bmad:context -->
