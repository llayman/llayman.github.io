---
title: "Rebuild the academic homepage in Astro"
template: decision-record
version: 1.3.0
category: decisions
status: final
created: "2026-12-03"
updated: "2026-12-03"
sources:
  - AGENTS.md
  - README.md
  - package.json
  - .gitignore
  - .github/workflows/
  - publications.bib
  - content/publications/
  - _bmad-output/design-direction-academic-homepage/DESIGN.md
  - _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md
  - _bmad-output/website-design-academic-homepage/EXPERIENCE.md
---

# Rebuild the academic homepage in Astro

## Status

Accepted. Decided by Lucas on 2026-12-03.

## Context

- The site runs on Hugo, using the HugoBlox `academic-cv` theme as a Hugo Module, with Tailwind v4 and Pagefind. GitHub Actions deploys it to GitHub Pages from `main`.
- The approved Bench design ([DESIGN.md](../design-direction-academic-homepage/DESIGN.md), [page plan](../website-design-academic-homepage/website-design-academic-homepage.md)) replaces the theme's look and page structure entirely. Lucas has decided to drop the theme, so the templates will be rewritten whatever generator is used.
- From now on, agents will make edits, not a person editing by hand. Lucas is open to replacing Hugo.
- Hard constraint: the site must keep running on GitHub Pages. That means static files only, no server-side redirects and no server code.
- Publications come from `publications.bib` (73 entries). Hugo can't read BibTeX. Getting the bib into the site takes the `import-publications.yml` workflow, which opens a PR with one Markdown folder per paper (73 folders under `content/publications/`), and then `scripts/migrate_pubs.py` to fix the legacy frontmatter the importer writes.
- The new design has no per-paper pages. Each of the 73 old `/publications/<slug>/` addresses must forward to its entry on `/publications/`. The folder names don't match the bib keys (for example `doi-10-1177-21695067231192573` and `williams-l-laymanand-w-krebs-2004`).
- `static/glu-life-quiz/` (57 files) and `static/uploads/resume.pdf` must stay byte-for-byte at the same addresses. External pages link to the quiz images.
- The current verification step, `hugo 2>&1 | grep -i warn`, is the only check besides policy text in AGENTS.md. `pnpm lint` checks nothing.

## Decision drivers

1. Stay hosted on GitHub Pages (hard constraint).
2. Agent edits that go wrong fail the build loudly, instead of quietly producing a broken page.
3. `publications.bib` is the single source for publications, with no import and migration steps.
4. Meets WCAG 2.2 AA, checked by machine, not only by policy.
5. Small surface: few dependencies and little custom build code.
6. Cost of the move, given that the templates are being rewritten anyway.

## Options considered

| Option | GitHub Pages | Agent edits fail loudly | Bib as sole source | Small surface | Cost of move |
|---|---|---|---|---|---|
| **Hugo, own templates, no theme** | Yes, already wired | No data schemas; a bad edit renders wrong instead of failing | No; import workflow and `migrate_pubs.py` stay, or a pre-build step is written | Small; one binary, no Node needed for templates | Lowest; workflows, toolchain and dev habits carry over |
| **Astro, static output** | Yes, official deploy action | Schema-checked content collections and TypeScript checks fail the build | Yes; a JS BibTeX parser runs at build time | Medium; Node toolchain, already in the repo | Moderate; new framework, new workflows |
| **Eleventy 3.1.8** | Yes | Only with custom validation code | Yes; JS data file reads the bib | Small; few dependencies | Moderate |
| **Hand-written build script** | Yes | Only what we write | Yes | Smallest dependency list, most custom code: templating, escaping, dev server | Highest to build and maintain |
| **Do nothing (keep HugoBlox)** | Yes | No | No | Theme module plus scheduled upgrade workflow | None now; Bench can't be built without overriding most of the theme |

The best case for each option not chosen:

- **Hugo:** builds fast, the repo already knows it, and agents write Go templates competently. If the bib is read by a small pre-build script, most of Hugo's disadvantage goes away.
- **Eleventy:** the closest to plain files of any framework, with fewer moving parts than Astro.
- **Hand-written script:** nothing upstream can break it.

## Decision

We will rebuild the site in Astro (current release 7.4.14) with static output, deployed to GitHub Pages by the official Astro GitHub Action. It won on drivers 2 and 3. Schema-checked content and a build-time BibTeX reader turn agent mistakes into build failures, and they remove the import and migration pipeline. Because the templates are being rewritten anyway, the cost of the move (driver 6) is small.

What the decision includes:

- **Publications:** the build reads `publications.bib` directly. The same file is served for download at `/publications.bib`.
- **Courses and the current term:** YAML data in content collections, checked against Zod schemas.
- **Search and filters on Publications:** a small vanilla JavaScript filter over the rendered list. Pagefind and Preact are removed.
- **Styling:** plain CSS, with the Bench tokens from [DESIGN.md](../design-direction-academic-homepage/DESIGN.md) as CSS custom properties for light and dark. Tailwind (`tailwindcss`, `@tailwindcss/cli`, `@tailwindcss/typography`) is removed.
- **Old per-paper addresses:** 73 static redirect pages, one per old `/publications/<slug>/` address, each forwarding to `/publications/#<entry-id>`. They're generated from a frozen data file that maps each old slug to its bib key.

## Consequences

Easier:

- Adding a paper means editing `publications.bib` and nothing else. `import-publications.yml`, the 73 `content/publications/` folders and `scripts/migrate_pubs.py` are retired, along with the matching AGENTS.md pitfall.
- A missing course field or a mistyped term fails `astro check` or the build, with the file and field named.
- No HugoBlox upgrade workflow, Go module or pinned Hugo version to maintain.
- No Tailwind. The styles are one plain stylesheet that maps directly to the Bench tokens, with no utility-class build step.

Harder or costlier:

- More npm dependencies to keep current. Astro ships major versions roughly yearly, and an upgrade can mean migration work. Dependabot covers routine updates.
- Agents and maintainers now need to know Astro, not Hugo. README.md and AGENTS.md have to be rewritten.
- Redirect pages use meta refresh, not a real HTTP 301, because GitHub Pages can't send one. Search engines handle meta refresh more slowly.
- Pagefind's full-text search is gone. Searching covers titles, authors, venues and years, not paper text. With 73 entries this matches what the design asks for.

Follow-up work that comes with the decision:

1. **Save the slug mapping first.** Before deleting `content/publications/`, generate a data file (`src/data/legacy-publication-slugs.*`) mapping each of the 73 folder names to its bib key, and check it by hand where the names differ. This can't be rebuilt afterwards.
2. **Move the static files and fix `.gitignore` in one commit.** `.gitignore` ignores `public/` (Hugo's output folder), but Astro serves static files from `public/`. Change the ignore rule to Astro's `dist/` in the same commit that moves `static/glu-life-quiz/` and `static/uploads/` to `public/`. Compare checksums before and after.
3. **Replace the checks.** CI runs `astro check`, the build, a link check of the built site (including all 73 redirects and the 57 quiz files), and an automated accessibility check (axe or pa11y) on every page in light and dark themes. Any failure blocks the PR. `[ASSUMPTION: axe through Playwright; pa11y-ci is the simpler alternative. Pick one in the first build story.]`
4. **Rewrite the guides.** AGENTS.md (running and verifying, pitfalls, where things are) and README.md describe the Astro project. Drop the `hugoblox.yaml` version pin rule.
5. **Cut over in one step.** Build on a branch, check against the mockups and the address table, then merge one PR to `main`. That PR deletes `go.mod`, `go.sum`, `hugoblox.yaml`, `config/`, `layouts/`, `assets/`, `data/authors/`, `content/`, `netlify.toml`, `hugo_stats.json`, and the `build.yml`, `import-publications.yml` and `upgrade.yml` workflows, and it replaces `deploy.yml`. The site isn't deployed to Netlify (Lucas, 2026-12-03).
6. **Clean up the bib.** The page plan notes duplicate records (`Layman2023` duplicated as `doi:10.1177/21695067231192573`, and `Layman2016` with `Layman2016a`). For each pair, keep the record with the cleaner, more complete metadata and delete the other (Lucas, 2026-12-03). The deleted record's old address redirects to the kept entry.

## Confirmation

The decision held if, at cutover:

- Every address in the page plan's [Addresses that already exist](../website-design-academic-homepage/website-design-academic-homepage.md#addresses-that-already-exist) table behaves as planned. A link check of the built site against a list of the old addresses passes, including all 73 redirects landing on an existing anchor.
- The 57 `glu-life-quiz` files and `resume.pdf` have the same checksums as before the move.
- The accessibility check passes on every page in both themes.
- Adding a test BibTeX entry on a branch, with no other change, makes it appear on `/publications/`. A deliberately broken course entry fails CI.

Revisit six months after cutover `[ASSUMPTION: about 2027-06]`. Count how many agent PRs a check caught and how much time Astro upgrades took. If upgrades cost more than the checks save, Eleventy is the fallback.

## Links

- Bench visual system: [design-direction-academic-homepage/DESIGN.md](../design-direction-academic-homepage/DESIGN.md)
- Page plan and address table: [website-design-academic-homepage.md](../website-design-academic-homepage/website-design-academic-homepage.md)
- Page behavior: [EXPERIENCE.md](../website-design-academic-homepage/EXPERIENCE.md)
- Repository rules this record changes: [AGENTS.md](../../AGENTS.md), [README.md](../../README.md)
