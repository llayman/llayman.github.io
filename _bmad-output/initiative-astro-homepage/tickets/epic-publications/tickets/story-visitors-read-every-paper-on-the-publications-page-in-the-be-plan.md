---
title: 'Visitors read every paper on the Publications page in the Bench shell'
type: feature
ticket: '2'
created: '2026-12-03'
status: built
baseline_revision: '3ad74bdbc5e268831a5d16137206200680001bfd'
route: 'full'
route_source: 'auto'
risk: 'medium'
review: 'quick'
review_source: 'pinned'
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-visitors-read-every-paper-on-the-publications-page-in-the-be.md'
  - '{project-root}/_bmad-output/design-direction-academic-homepage/DESIGN.md'
  - '{project-root}/_bmad-output/website-design-academic-homepage/EXPERIENCE.md'
  - '{project-root}/_bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html'
  - '{project-root}/_bmad-output/design-direction-academic-homepage/mockups/bench-3.css'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The Astro project on `astro-rebuild` serves one bare placeholder page. `/publications/` doesn't exist yet, and neither does the Bench shell that every later page reuses.

**Approach:** On branch `story/1.2-publications-page` (PR into `astro-rebuild`), add a small typed BibTeX reader, a reusable publication entry, and a shared layout with the top bar, theme, skip link, footer, fonts, tab icon and social card. Build `/publications/` from `publications.bib` at build time, serve the bib's own bytes at `/publications.bib`, and add placeholder pages at `/` and `/courses/`. The story's 11 requirements are the acceptance criteria.

## Boundaries & Constraints

**Always:** Everything renders in HTML with script off; the only script is the theme script. Counts, the year range, the type of each record and the copyright year are computed, never typed. Self-hosted fonts and no third-party requests. Stage commits by path, so `.claude/` and `skills-lock.json` stay out.

**Never:** Search, chips, the status count or Copy BibTeX (story 1.3). Committed axe, link or type checks (2.1). Redirect or not-found pages (5.1). Home or Courses content (3.1, 4.1). Changing or adding files under `public/glu-life-quiz/` or `public/uploads/`. Removing Hugo, Tailwind, Pagefind or Preact. A copy of `publications.bib` in `public/`.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Name forms | `Layman, Lucas`, `Layman, L.`, `Lucas Layman`, `{Corporate Name}` | given name first, in record order, comma-separated; family `Layman` with a given name starting `L` is bold | — |
| LaTeX in text | `Computers {\&} Security`, `M{\"{u}}nch`, `{\textcopyright}`, `\%`, `162--170` | `Computers & Security`, `Münch`, `©`, `%`, `162–170`; braces removed | an unknown `\cmd` keeps its argument text and drops the command |
| Link rules | the 14 records with a `url` | 4 show arXiv, 3 show Project site, 2 show a host name, 5 show only their DOI (EXPERIENCE.md) | — |
| Missing fields | no venue, pages, DOI, arXiv, url or abstract | no line, link, `details` or placeholder | — |
| Unreadable record | unbalanced braces or no key | — | the build fails, naming the record's line |

</frozen-after-approval>

## Code Map

- `publications.bib` -- 71 records (39 `@inproceedings` and 2 `@INPROCEEDINGS` count as Conference, 14 `@article` as Journal, 16 others), 2003–2025. The field-name case varies (`URL`, `arxivId`), and so does the formatting (`year={2024}`, tab indents). Only 17 records have a `month`, all numeric. No keys repeat or contain punctuation now that story 1.1 renamed them.
- `src/data/legacy-publication-slugs.json` -- story 1.1's map of 73 folders to keys. Read-only here: every value must become an `id` on the page.
- `src/pages/index.astro` -- story 1.1's bare placeholder. Replace it.
- `assets/media/authors/me.jpg` -- the 1 MB portrait (Hugo still uses it). Copy it to `src/assets/portrait.jpg`; epic-home reuses it.
- `data/authors/me.yaml` -- Hugo's author data. Don't edit it.
- Mockups -- `bench-3.css` is the style source; adapt it from the `#frame[data-theme]` tokens and the `@container` query to `:root` and an `@media (max-width: 760px)` query. The `.vh` class is in `shared.css`. The mockup font folder lacks Plex Sans 500 and 600, so don't copy it.
- `package.json` -- `astro@7.4.14`, pnpm 10.14.0. Add `@fontsource/ibm-plex-sans@5.3.0` and `@fontsource/ibm-plex-mono@5.3.0`. Vite bundles both into `dist/_astro/`, so they're served from the site itself.
- Not usable: `@retorquere/bibtex-parser` needs WASM init and doesn't expose each record's raw text, which story 1.3 needs to copy records unchanged.

## Tasks & Acceptance

**Execution:**
- [x] `src/lib/bib.ts` + `src/lib/bib.test.ts` -- read the bib with a brace-depth scanner into typed `Publication` records (key, type group, year, month, title, authors `{given, family, bold}`, venue, pages, doi, arxiv, other link `{label, href}`, abstract, `raw` source text), then sort them. Implement every row of the I/O matrix. The test runs under `node --test --experimental-strip-types` (node 24) and covers the matrix rows, using the real bib for the link-rule counts.
- [x] `src/data/site.json` -- name, copyright year, the CV address `/uploads/resume.pdf`, the source address `https://github.com/llayman/llayman.github.io`, and the nav items.
- [x] `src/styles/global.css` -- tokens for light, dark, system-following and print, the shell, the entry, the reflow rules, and the 44px targets below 760px, ported from `bench-3.css`. Leave out anything for home, courses, search or chips.
- [x] `src/layouts/Base.astro` -- props `title`, `description` and `current`. The head holds the meta description, OG and Twitter tags (absolute `og:image` from `getImage` at 1200px wide, `Astro.site`), `/favicon.svg`, the font imports, and a blocking inline theme script. The body holds the skip link, the header with the brand and the `nav` labelled "Site", `main#main`, and the footer.
- [x] `public/favicon.svg` -- the "LL" initials mark in the accent color.
- [x] `src/components/PublicationEntry.astro` -- props `pub` and `showYear`. Renders the year column (visible, or `.vh` text), the H2 title, authors, venue, the type tag and links (accessible names include the title), and `details` for the abstract. The `id` is the key.
- [x] `src/pages/publications/index.astro` -- the breadcrumb `<p>`, the H1, the computed description, a line with the download link, and the entry list.
- [x] `src/pages/publications.bib.ts` -- a static endpoint that returns the repository file's bytes.
- [x] `src/pages/index.astro`, `src/pages/courses/index.astro` -- placeholder pages in the shell, each with an H1 and the page plan's title and description.
- [x] Commit in this order: reader and tests; shell; Publications page and download; placeholders. Draft the PR body at `.../tickets/story-1-2-pr-body.md` (uncommitted).

**Acceptance Criteria:**
- Given the story's Requirements 1–11, when the Verification below runs, then each one passes.
- Given `pnpm build`, when it runs, then it exits 0, and story 1.1's 58 checksums under `dist/` are unchanged.

## Implementation Notes

- Commits: 12055b6 (reader and tests), 166850f (shell), 6f3d2e7 (Publications page and download), 3ff3b40 (placeholders), 6738e84 (review patches).
- `package.json` gained `"type": "module"` so `node --test` runs the TypeScript test without a module-type warning. No tracked CommonJS file is affected.
- `git ls-files public` now lists 59 files: the new `favicon.svg` and story 1.1's 58, whose checksums still match.
- The reader skips `@string` macros rather than expanding them; the bib uses none.
- Data the page shows as the bib has it (left for Lucas, see the deferred entry): duplicated co-authors in `Williams2004a`, `Layman2005b` and `Layman2010`, `{L. Williams}, L` rendered as "L L. Williams", and page values that aren't ranges ("to appear", "Article 1261", page counts).
- Story 1.3's ticket got a `tickets.py note`: add the Copy BibTeX clause to the computed description.

## Plan Change Log

## Review Triage Log

Pass 1 (quick lens). Verdicts: 0 high, 1 medium, 3 low, 1 false, plus 1 pre-existing (data) folded into the medium entry's deferral.

| Finding | Verdict | Route | Evidence / action |
|---|---|---|---|
| "pp." is prefixed to page values that aren't ranges ("pp. to appear", "pp. Article 1261", "pp. 2") | medium | defer | Confirmed at bib lines 85, 158, 168, 258, 439, 453, 636, 651, 842. The code follows the approved EXPERIENCE.md rule (", pp. …" when present); the wrong text comes from the records, which predate this change. Which fix (clean the bib, or a rule for non-range values) is Lucas's call, so it's logged in `deferred-work.md` together with the duplicate-author records. |
| Download link sits on the left of the status line | low | patch | Confirmed: it's the only child of a `space-between` flex row. Direct CSS fix. |
| Name-forms test asserts index 0 (Williams), not "Layman, Laurie" | low | patch | Confirmed; the assertion tests nothing it claims to. Under the EXPERIENCE.md rule "Layman, Laurie" would be bold. Delete or correct the assertion. |
| Theme button label may paint as "Dark theme" in dark before the end-of-body script runs | low | patch | Confirmed: the label script runs after 71 entries, and browsers may paint progressively. Move the script to directly after the button. After the patch, the scratchpad top-bar check counted the new `<script>` (no box, top 0) as a nav item; the check now skips scripts, and 50/50 pass. |
| `/publications.bib` endpoint reads from `process.cwd()` while the page reads a `?raw` import | low | patch | Confirmed: a build run with `--root` or from another directory would read different paths. Use the same `?raw` import; `cmp` still gates the bytes. |
| Plan's "Always" says the copyright year is computed, but the code types it in `site.json` | false | rejected | Requirement 7 and EXPERIENCE.md ask for the year "from site data, not from a typed string" in the template, and `site.json` is that data. The Checkpoint 1 summary offered exactly this default, and Lucas approved it. |
| `Williams2004a` lists Krebs and Layman twice | low (pre-existing) | defer | Data unchanged since before this branch; the reader keeps record order as EXPERIENCE.md says. Folded into the deferred bib-data entry. |

## Design Notes

Defaults for Lucas to change at the checkpoint:
- **Sort order:** year descending, then month descending (records with no month come after dated ones), then title A–Z.
- **Description:** "71 entries from 2003 to 2025. DOI, arXiv and abstract links appear where the record has them." Story 1.3 adds the Copy BibTeX clause when it adds the button; record a `tickets.py note` for it.
- **Copyright year:** `copyrightYear` in `src/data/site.json`, which Lucas bumps each year.

**Theme.**
- An inline `<head>` script sets `html.js`. It sets `data-theme` only from a stored choice (`localStorage.theme`).
- The CSS holds the light tokens on `:root`. The dark tokens apply under `@media (prefers-color-scheme: dark) :root:not([data-theme=light])` and on `[data-theme=dark]`.
- `html:not(.js) .themebtn { display: none }`. Story 1.3 hides its controls the same way.
- A script at the end of the body labels the button with the theme it switches to. It re-labels on a `matchMedia` change while no choice is stored.

**Reader.** Records split at a top-level `@type{`. `raw` is the exact text from `@` to the closing brace. Fields are case-insensitive. Values can be `{…}`, `"…"` or bare.

**Entry.**
```astro
<li class="pub" id={pub.key}>
  <div class="pub__yr">{showYear ? pub.year : <span class="vh">{pub.year}</span>}</div>
  <div><h2 class="pub__t">{pub.title}</h2> …</div>
</li>
```
Add `scroll-margin-top` and `overflow-wrap: anywhere` so the page reflows at 320px.

## Verification

**Commands:**
- `node --test --experimental-strip-types src/lib/bib.test.ts` -- expected: all pass.
- `pnpm build` -- expected: exit 0; `dist/publications/index.html`, `dist/courses/index.html` and `dist/index.html` exist.
- `cmp publications.bib dist/publications.bib` -- expected: no output.
- A scratchpad script over `dist/publications/index.html` checks:
  - 71 `li.pub` elements, each with an H2, in the sort order;
  - one visible year per year;
  - every value in `legacy-publication-slugs.json` is an `id` on the page;
  - the H1, `<title>` and meta description match the page plan;
  - `og:image` is absolute;
  - 34 `details` elements, all closed.
  
  Expected: all pass.
- `grep -rEo '(src|href)="https?://[^"]*"|url\(https?:' dist --include=*.html --include=*.css` -- expected: only content links (DOI, arXiv, source, OG and canonical URLs), no font, script or style host.
- Requirement 6: add a temporary 2026 `@misc` test record to the bib, then build. Expected: its entry is first and the description reads "72 entries from 2003 to 2026". Then `git checkout publications.bib`.
- Playwright and `@axe-core/playwright` from the scratchpad against `pnpm preview`:
  - axe on `/publications/` (abstracts open), `/` and `/courses/`, in both color schemes, at 1280 and 320px: no violations;
  - no horizontal scroll at 320px, and every target at least 44px tall below 760px (the `shared.js` audit, ported);
  - the skip link is the first thing focused;
  - theme: no stored choice follows `emulateMedia`; a button press toggles it and survives a reload; with JS disabled the button is hidden and the abstract still opens;
  - `/publications/#Layman2023` scrolls to that entry;
  - no requests to another origin.
  
  Expected: all pass.
