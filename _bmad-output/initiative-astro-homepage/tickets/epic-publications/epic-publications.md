---
type: epic
title: "Visitors find and cite any paper on the Publications page"
parent: initiative-astro-homepage
covers: [R1, R5]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions:
  - _bmad-output/design-direction-academic-homepage/DESIGN.md
  - _bmad-output/website-design-academic-homepage/EXPERIENCE.md
  - _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md
  - _bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html
  - _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md
after: []
refined: true
risk: medium
---

# Visitors find and cite any paper on the Publications page

## Description

The first Astro build on the `astro-rebuild` branch. `/publications/` lists every paper in `publications.bib` inside the Bench page shell (top bar, theme button, skip link, footer, fonts, tab icon, social card) that every later page reuses. Each entry is anchored by its BibTeX key. Epic 4 reuses the bib reader and the publication entry. This epic also saves the frozen map from old per-paper address to BibTeX key that epic 5 redirects from. It cleans up the bib, and it moves the static files into Astro's `public/` folder with their bytes unchanged.

## Outcome

A researcher reaches any paper's DOI, arXiv, or project link and copies its BibTeX from one list, and adding a paper means editing `publications.bib` and nothing else.

## Requirements

- R1 (parent R1; EXPERIENCE Publications, Publication record to entry; page plan Findability): `/publications/` lists every bib record newest first, following the record-to-entry rules, with the year printed once per run. Each entry is anchored by its BibTeX key. The page carries a computed count and year range, abstract toggles, and the page plan's title and description.
- R2 (parent R1; EXPERIENCE Component Patterns, State Patterns, Voice and Tone): type chips that carry computed totals, and a status line announced to assistive technology. There is no search field.
- R3 (parent R1; EXPERIENCE Copy BibTeX, State Patterns): Copy BibTeX on every entry copies that record from `publications.bib` unchanged and then reads "Copied". On a blocked clipboard it reads "Copy failed" and shows the record as selectable text.
- R4 (parent R1; EXPERIENCE State Patterns): with script off, the full list, links, and abstracts work, and chips, count text, and Copy BibTeX are not shown.
- R5 (parent R1, C3, C4, C6; DESIGN.md; EXPERIENCE Component Patterns, Accessibility Floor, Responsive): the Bench page shell every page reuses. It holds the top bar with current-page marking, the theme button, the skip link, the footer, self-hosted Plex fonts, the tab icon, and the social card, plus placeholder pages at `/` and `/courses/`.
- R6 (parent R5; decision record Follow-up 1): a frozen data file maps all 73 old `content/publications/` folder names to their BibTeX keys. It is made before any bib record is deleted, and Lucas checks by hand the names that differ.
- R7 (parent R1, R5; decision record Follow-up 6; initiative Decisions): the `Layman2023` and `Layman2016` duplicate pairs each lose their less complete record, and the map points each deleted record's old address at the kept key. The wrong DOI shared by `Song2020` and `Layman2020` is corrected.
- R8 (parent R5; decision record Follow-up 2; initiative Decisions): the 57 quiz files and `resume.pdf` move into Astro's `public/` folder with equal checksums. The old Hugo output in `public/` is untracked, so it is removed before that commit, which also makes `.gitignore` ignore `dist/` instead of `public/`.
- R9 (initiative Notes, Decision on quiz files): AGENTS.md protects the quiz files' addresses rather than their folder, and it drops the `hugo` warning and leave-`public/` rules. It also says story PRs target `astro-rebuild` until the cutover PR merges it into `main`. The change goes through bmad-project-context or outside the `bmad:context` markers.

## Constraints

- Parent C1 to C7 bind this epic.
- C1 (page plan Findability, Deep links): anchors use BibTeX keys as written. Keys with punctuation (`doi:10.1177/21695067231192573`, `WilliamsL.LaymanandW.Krebs2004`) are escaped wherever a script looks them up.
- C2 (EXPERIENCE Interaction Primitives): no single-key shortcuts, no pagination, no modals, no text input.

## Done when

- Adding a test BibTeX entry on a branch, with no other change, makes it appear on `/publications/`, and the counts and year range update.
- Type chips, Copy BibTeX (including the copy-failed state), and abstract toggles behave as EXPERIENCE.md, Publications and State Patterns describe. With script off, the list, links, and abstracts still work.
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

- Assumption: the source `[ASSUMPTION]` tags this epic builds are: status line wording "Showing N of M."; the "Copy failed" text and fallback box; hiding script-only controls with script off; the theme choice remembered per device; the skip link; the tab icon from the initials mark; one site-wide social card; page title and description wording; order within a year by month, then title; no "et al." shortening; the title, author-order, and bold-author rules; the BibTeX key as anchor; printing in the light theme.
- Assumption: the builder finds the correct DOIs for `Song2020` and `Layman2020` by looking up each title in the ACM Digital Library.
- Assumption: this epic adds Astro beside the existing npm packages. Removing Tailwind, Pagefind, and Preact stays with epic-old-addresses.
- Decision (2026-12-03): no epic PRD. The parent, page plan, EXPERIENCE.md, and DESIGN.md settle behavior at personal stakes, so specialist reviews are skipped.

- Decision (2026-12-03, Lucas): this epic covers only part of R5: the old-address map and the byte-for-byte move of the static files. Epic 5 delivers the rest.
- Decision (2026-12-03, Lucas): no `publications.bib` download. The page has no download link and the site does not serve `/publications.bib`; Copy BibTeX on each entry is the citation path.
- Decision (2026-12-04, Lucas): no search field. Visitors use the browser's own find, and the site has no text input. The type chips are the only filter.
- Decision (2026-12-04, Lucas): with script off, Copy BibTeX is hidden, and the page description still says every entry has BibTeX you can copy. That mismatch is accepted.
