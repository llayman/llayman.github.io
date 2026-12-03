---
type: epic
title: "Every old address keeps working when the site switches to Astro"
parent: initiative-astro-homepage
covers: [R5, R6]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions: []
after: []
refined: true
risk: high
---

# Every old address keeps working when the site switches to Astro

## Description

The 73 old `/publications/<slug>/` addresses become static redirect pages, generated from epic 1's old-address map, that forward to `/publications/#<key>`. Dead addresses reach the not-found page, and epic 2's link check proves every old address. The site also gains `sitemap.xml`, `robots.txt`, canonical addresses, and structured data: person labels and scholarly-article labels on the existing pages. Then one cutover PR merges `astro-rebuild` into `main`. It deploys through the official Astro action, removes the Hugo toolchain and the import pipeline, and rewrites AGENTS.md and README.md for Astro.

## Outcome

Every link to the old site, including the external links to the quiz images, still lands on the right content after the switch, and the Astro site is live.

## Requirements

- R1 (parent R5; decision record Decision): each of the 73 old `/publications/<slug>/` addresses is a static page, generated from the old-address map, that forwards to `/publications/#<key>` without a click and shows a fallback link.
- R2 (parent R5; EXPERIENCE Not found): `/404.html` follows EXPERIENCE.md, and the retired listing pages and feed reach it.
- R3 (parent R5; decision record Confirmation): the PR link check proves every old address in the page plan's table, including the 73 redirects landing on an existing anchor, the 57 quiz files, and `resume.pdf`.
- R4 (initiative Boundaries, touch points; initiative Decision on structured data): the site has `sitemap.xml`, `robots.txt`, canonical addresses, and structured data for Lucas as a person and for each publication as a scholarly article.
- R5 (parent R6; decision record Follow-up 5): the official Astro action deploys from `main`, and the Hugo files, workflows, and scripts listed in decision record Follow-up 5, plus `scripts/migrate_pubs.py` and the Tailwind, Pagefind, and Preact packages, are gone.
- R6 (parent R6; decision record Follow-up 4): AGENTS.md and README.md describe how to run, verify, and edit the Astro site.
- R7 (parent R6; C7): one PR merges `astro-rebuild` into `main`, and the live site passes the initiative's Done when checks.

## Done when

- The link check against the page plan's list of old addresses passes in CI: all 73 redirects land on an existing anchor, and the 57 quiz files and `resume.pdf` resolve.
- The retired listing pages and feed reach the not-found page.
- The built pages carry structured data for Lucas as a person and for each publication as a scholarly article, and it passes a structured-data validator with no errors.
- The live GitHub Pages site serves the Astro build from `main`, with the same quiz-file and `resume.pdf` checksums as before the move.
- None of the files listed in decision record Follow-up 5 remain. `scripts/migrate_pubs.py`, `import-publications.yml`, and the Tailwind, Pagefind, and Preact packages are gone.
- AGENTS.md and README.md describe how to run, verify, and edit the Astro site, and the `hugoblox.yaml` pin rule and the publication-import pitfall are gone.

## Boundaries

- Out: per-paper pages; an old address only forwards.
- Out: new pages for structured data or Google Scholar; the labels go on the existing pages.
- Must not change: the addresses of the quiz files and `/uploads/resume.pdf`.

## References

- parent — _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md, Requirements R5 and R6
- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Follow-ups 4, 5 and Confirmation
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#addresses-that-already-exist
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#not-found
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#state-patterns

## Notes

- Decision (2026-12-03, Lucas): this epic covers the rest of R5 (redirects, not-found page, address proof) and all of R6.
- Decision (2026-12-03, Lucas): structured data (person and scholarly-article labels) is in phase 1 and lives here with the other site-wide metadata.
