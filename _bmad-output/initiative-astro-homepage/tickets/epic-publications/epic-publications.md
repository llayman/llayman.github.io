---
type: epic
title: "Visitors find and cite any paper on the Publications page"
parent: initiative-astro-homepage
covers: [R1, R5]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions: []
after: []
refined: false
risk: medium
---

# Visitors find and cite any paper on the Publications page

## Description

The first Astro build on the `astro-rebuild` branch. `/publications/` lists every paper in `publications.bib` inside the Bench page shell (top bar, theme button, skip link, footer, fonts, tab icon, social card) that every later page reuses. Each entry is anchored by its BibTeX key. Epic 4 reuses the bib reader and the publication entry. This epic also saves the frozen map from old per-paper address to BibTeX key that epic 5 redirects from. It cleans up the bib, and it moves the static files into Astro's `public/` folder with their bytes unchanged.

## Outcome

A researcher reaches any paper's DOI, arXiv, or project link and copies its BibTeX from one list, and adding a paper means editing `publications.bib` and nothing else.

## Done when

- Adding a test BibTeX entry on a branch, with no other change, makes it appear on `/publications/`, and the counts and year range update.
- Search, type chips, Copy BibTeX (including the copy-failed state), abstract toggles, and the `.bib` download behave as EXPERIENCE.md, Publications and State Patterns describe. With script off, the list, links, abstracts, and download still work.
- The old-address map lists all 73 old `/publications/<slug>/` folders with their BibTeX keys, and Lucas has checked by hand the entries whose names differ.
- The `Layman2023` and `Layman2016` duplicate pairs and the shared 2020 DOI are fixed in `publications.bib`, and the map points each deleted record's old address at the kept entry.
- The 57 quiz files and `resume.pdf` are served from Astro's `public/` folder, with the same checksums as before. The old Hugo output is cleared from `public/` in that commit, and `.gitignore` ignores `dist/` instead.
- AGENTS.md protects the quiz files' addresses rather than their folder, and it no longer tells agents to verify with `hugo` or to leave `public/` in place.

## Boundaries

- Out: the redirect pages, the not-found page, and the address link check (epic 5); the PR checks (epic 2).
- Out: the Courses and home page content. This epic ships placeholder pages at `/` and `/courses/` only, so the top bar's links resolve.
- Must not change: the addresses of the quiz files and `/uploads/resume.pdf`.

## References

- parent — _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md, Requirements R1 and R5
- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Decision and Follow-ups 1, 2, 6
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#publications
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#publication-record-to-entry
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#findability-and-page-metadata
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html

## Notes

- Decision (2026-12-03, Lucas): this epic covers only part of R5: the old-address map and the byte-for-byte move of the static files. Epic 5 delivers the rest.
