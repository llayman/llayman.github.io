# llayman.github.io

Personal academic website of Lucas Layman, built with [Astro](https://astro.build/)
as a static site and deployed to GitHub Pages by GitHub Actions. Three pages
(Home, Publications, Courses) and a not-found page, in the Bench design.

This README covers how to **run, check, edit, and deploy** the site.

---

## Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| **Node.js** | 24 | CI uses Node 24. |
| **pnpm** | 10+ | Package manager (`packageManager` in [`package.json`](package.json)). |

---

## Local development

```bash
pnpm install                              # dependencies
pnpm dev                                  # live-reload server at http://localhost:4321
pnpm build                                # static site into ./dist
pnpm preview                              # serve ./dist locally
```

## Checking a change

```bash
pnpm exec playwright install chromium     # once, for the accessibility check
pnpm check
```

`pnpm check` runs the five PR checks in order and must pass before a PR is opened.
CI's `site-checks` job runs the same command on every PR to `main`.

| Step | Command | Fails when |
| --- | --- | --- |
| Types and content | `pnpm check:types` (`astro check`) | a TypeScript error, or a course, term, profile, service, or selected-publication file breaks its schema |
| Build | `pnpm build` | a page throws, such as a bad `publications.bib` record or a selected key that isn't in the bib |
| Links | `pnpm check:links` | any internal link or `#anchor` in `dist/` is dead |
| Old addresses | `pnpm check:addresses` | one of the 73 old `/publications/<slug>/` addresses doesn't forward to an existing entry, a quiz file changes bytes, `resume.pdf` goes missing, or a retired HugoBlox listing gets built |
| Accessibility | `pnpm check:a11y` | axe finds a WCAG 2.2 AA violation on any page in the light, dark, or chosen-dark theme. It skips the 73 old-address pages, which redirect to `/publications/` at once |

The library code has unit tests too:
`node --test --experimental-strip-types src/lib/*.test.ts`.

---

## Project structure

```
.
├── publications.bib              # The only source of publications
├── selected-publications.yaml    # BibTeX keys of the three papers shown on the home page
├── public/                       # Served as-is: favicon, robots.txt, glu-life-quiz/, uploads/resume.pdf
├── src/
│   ├── content.config.ts         # Zod schemas for courses, term, profile, service, selected publications
│   ├── content/courses/          # One YAML file per course
│   ├── data/
│   │   ├── term.yaml             # Current term label and its course codes
│   │   ├── profile.yaml          # Home page hero and profile panel
│   │   ├── service.yaml          # Home page "Recent service" list
│   │   ├── site.json             # Name, top-bar links, copyright year
│   │   ├── legacy-publication-slugs.json   # Old per-paper address -> BibTeX key (never regenerate)
│   │   └── legacy-static-files.json        # SHA-256 of the 57 quiz files external pages link to
│   ├── lib/                      # bib parser, course grouping, selected list, structured data (+ tests)
│   ├── components/               # PublicationEntry, CourseEntry
│   ├── layouts/Base.astro        # Shared shell: head metadata, top bar, theme, footer
│   ├── pages/                    # index, publications/, publications/[slug] redirects, courses/, 404, sitemap.xml
│   ├── assets/portrait.jpg       # Portrait and social card
│   └── styles/global.css         # Bench tokens and every page's CSS
├── scripts/                      # check-links.mjs, check-old-addresses.mjs
├── tests/a11y.spec.ts            # axe through Playwright
└── .github/workflows/            # checks.yml (PR checks), deploy.yml (Pages)
```

The design contract is in `_bmad-output/design-direction-academic-homepage/DESIGN.md`
(appearance) and `_bmad-output/website-design-academic-homepage/EXPERIENCE.md`
(behavior).

---

## Common edits

### Add or fix a paper

Edit [`publications.bib`](publications.bib) and nothing else. The Publications
page, its counts and year range, the home page's "All N publications", and the
structured data are all built from it. The record's BibTeX key becomes the
entry's anchor (`/publications/#<key>`), so don't rename a key that has an old
address in `src/data/legacy-publication-slugs.json`. `pnpm check:addresses`
fails if one goes missing.

### Update the home page's service list

Edit [`src/data/service.yaml`](src/data/service.yaml): one item per role, with
`years` ("2026", "2024–2026", or "2024–now" for a role that continues), `role`,
and `venue`. The page shows them in the file's order, so keep the newest first.
Part of a venue can be a link, written as `[text](https://…)`.

### Change the home page's selected publications

Edit [`selected-publications.yaml`](selected-publications.yaml): one
`- id: <BibTeX key>` line per paper. The page sorts them newest first, and a
key that isn't in the bib fails the build.

### Start a new term

1. Set `label` and `courses` in [`src/data/term.yaml`](src/data/term.yaml).
   With no courses, leave `courses:` empty. The home page then says "No courses
   this term." and the Courses page leaves out the term's group.
2. Set `canvas` to this term's Canvas address in each current course's file
   under [`src/content/courses/`](src/content/courses/). The build fails if a
   current course has no Canvas address.

### Add a course

Add `src/content/courses/<prefix>-<number>.yaml` with `code` ("SENG 401") and
`title`. `description`, `credits`, `prerequisites`, `canvas` and `screenshots`
are optional, and the page shows only what a course has. Every screenshot needs
`alt` text describing the project shown.

### Profile, contact links, CV

The hero and profile panel are in [`src/data/profile.yaml`](src/data/profile.yaml).
The name and copyright year are in [`src/data/site.json`](src/data/site.json).
The site doesn't link to the CV, but external pages do, so it stays at
`public/uploads/resume.pdf`. Only Lucas replaces it: overwrite the file, keeping
its address. The checks only require that the file exists there.

---

## Building & deploying

| Workflow | Trigger | What it does |
| --- | --- | --- |
| `checks.yml` | pull requests to `main` and `astro-rebuild`, or manual | Job `site-checks` runs `pnpm check` |
| `deploy.yml` | push to `main`, or manual | Builds with the official [Astro action](https://github.com/withastro/action) and deploys to GitHub Pages |

**To publish:** merge a PR into `main`. GitHub Pages must be set to deploy from
GitHub Actions (Settings → Pages → Source).

---

## Addresses that must keep working

External pages link to these, so they are fixed:

- `/glu-life-quiz/<name>` (57 files): never rename, move, or edit them.
  `pnpm check:addresses` compares their checksums.
- `/uploads/resume.pdf`: never rename, move, or delete it. Its contents change
  when Lucas replaces the CV.
- `/publications/<slug>/` (73 old per-paper addresses): each is generated from
  `src/data/legacy-publication-slugs.json` and forwards to `/publications/#<key>`.
- Anything else that isn't a page reaches `/404.html`.
