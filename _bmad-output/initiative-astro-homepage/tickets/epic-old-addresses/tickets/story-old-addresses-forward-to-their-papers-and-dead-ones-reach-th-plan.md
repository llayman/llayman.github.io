---
title: 'Old addresses forward to their papers and dead ones reach the not-found page'
type: feature
ticket: 1
created: '2026-12-04'
status: built
baseline_revision: '384d8901e379479268c988d49c18b45e23519b8e'
route: oneshot
route_source: auto
risk: high
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/website-design-academic-homepage/EXPERIENCE.md'
  - '{project-root}/_bmad-output/website-design-academic-homepage/website-design-academic-homepage.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** External links point at the 73 old per-paper addresses `/publications/<slug>/`, the quiz files, and `resume.pdf`. The Astro site has no pages at the old addresses, no not-found page, no proof in CI that every old address still works, and no sitemap, robots file, or structured data.

**Approach:** Generate one static redirect page per entry in `src/data/legacy-publication-slugs.json`. Each forwards to `/publications/#<key>` (meta refresh plus `location.replace`), is not indexed, and shows the paper title as a fallback link. Add `/404.html` per EXPERIENCE.md. Add a `check:addresses` step to `pnpm check` that proves every redirect lands on an existing entry, that the 58 static files match the checksums recorded from `main` before the move, and that the retired HugoBlox listings and feed are not built. Add `sitemap.xml` and `robots.txt`, and JSON-LD: a Person on `/` and a ScholarlyArticle per entry on `/publications/`. Canonical links already exist in `Base.astro`. Redirect pages point theirs at `/publications/`.

Decision (2026-12-04, Lucas): keep the process light and implement without approval checkpoints.

</frozen-after-approval>

## Implementation Notes

Oneshot: one generated page type, one page, one check script, two small endpoints and a JSON-LD helper. Risk stays high because external links depend on the redirects. The proof is the new check, plus ten old addresses opened at random in a real browser.

- `src/data/legacy-static-files.json` holds the SHA-256 of each of the 58 files, computed from `origin/main:static/` (the Hugo originals). Every one matches `public/` today.

## Verification

**Commands:**
- `node --test --experimental-strip-types src/lib/*.test.ts` -- expected: all pass
- `pnpm check` -- expected: exit 0, including `check:addresses` reporting 73 redirects, 58 files, 0 failing
- Ten random old addresses in Playwright against `astro preview` -- expected: each lands on `/publications/#<key>` with the entry in view

**Manual checks:**
- Delete one redirect page or change a quiz file's bytes in `dist/` → `check:addresses` fails, naming the address.
- The redirect pages and the not-found page are `noindex` and carry no canonical or `og:url`. A canonical would contradict `noindex`, and `Astro.url` gives the not-found page `/404/`, an address that doesn't exist. The three indexed pages carry their canonical address.
- The axe spec skips the 73 redirect pages, listed from the old-address map. Each of those pages redirects at once, so axe would only re-check `/publications/`, 219 times.
- Ten random old addresses, with and without JavaScript, all landed on the right entry, in view. `layman-2016` (a merged duplicate) lands on `Layman2016a`.
- Structured data uses only schema.org properties: Person (name, url, image, email, jobTitle, worksFor, affiliation, sameAs) and ScholarlyArticle (headline, name, url, datePublished, author, isPartOf, pagination, abstract, sameAs). An online validator can only read it once the site is live.

## Review Triage Log

Quick review, one pass: 6 findings. 4 patched, 1 deferred to story 5.2, 1 rejected.

- medium, patched: the frozen Intent says redirect pages are not indexed, but they carried a canonical link instead. They are now `noindex` with no canonical.
- medium, patched: nothing checked that the old-address map still has 73 entries. `check:addresses` now fails when the count changes.
- false, rejected: "the not-found page has no canonical". The page plan says it is not indexed, so it has none. AC4's canonical addresses apply to the indexed pages in the sitemap, and all three carry one.
- low, patched: `personLd` had no test (now added). An online validator can only read the structured data once the site is live, so story 5.2's live check covers that.
- low, patched: the axe exclusion was a broad glob. It now lists exactly the 73 redirect pages from the map, and the spec's header comment says so. Their fallback view (a page head with one link) is not axe-checked, because the redirect fires first.
- low, deferred to 5.2: AGENTS.md says `pnpm check` runs four steps; it now runs five. The text sits in the managed block, which 5.2 refreshes.
