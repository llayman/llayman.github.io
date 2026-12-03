---
type: initiative
title: "The Bench homepage, rebuilt in Astro, replaces the Hugo site"
sources:
  - _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md
  - _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md
  - _bmad-output/website-design-academic-homepage/EXPERIENCE.md
  - _bmad-output/design-direction-academic-homepage/design-direction-academic-homepage.md
  - _bmad-output/design-direction-academic-homepage/DESIGN.md
  - AGENTS.md
companions:
  - _bmad-output/design-direction-academic-homepage/DESIGN.md
  - _bmad-output/website-design-academic-homepage/EXPERIENCE.md
  - _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md
  - _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md
  - _bmad-output/design-direction-academic-homepage/mockups/bench-3-home.html
  - _bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html
  - _bmad-output/design-direction-academic-homepage/mockups/bench-3-courses.html
risk: medium
---

# The Bench homepage, rebuilt in Astro, replaces the Hugo site

## Description

Phase 1 of the new academic homepage: Home, Publications, Courses, and a not-found page in the approved Bench design, built with Astro and deployed to GitHub Pages from `main`. It replaces the Hugo and HugoBlox site in one cutover. Publications come straight from `publications.bib`, and build checks turn bad agent edits into failed pull requests. The design is settled in the page plan, EXPERIENCE.md, and DESIGN.md. The stack and the cutover steps are settled in the decision record.

## Outcome

Students, researchers, and other visitors find what they came for on the page they land on, or one link away. Every existing address keeps working, and an agent edit that breaks the site fails its pull request instead of going live.

## Requirements

- R1 (decision record, Decision and Follow-up 6; page plan, Page inventory; EXPERIENCE Publications): a visitor finds, reads, and cites any paper on `/publications/`, built from `publications.bib` alone. Shown when a test BibTeX entry added on a branch, with no other change, appears there.
- R2 (decision record, Follow-up 3 and Confirmation): every pull request runs `astro check`, the build, a link check of the built site, and an accessibility check of every page in light and dark themes. Any failure blocks the PR. Shown when a deliberately broken change fails the PR.
- R3 (decision record, Decision; page plan, Phase 1 content; EXPERIENCE Courses): a student sees every course taught on `/courses/`, with the current semester's courses first and carrying Canvas links, all from schema-checked course data. Shown when a broken course entry fails the build.
- R4 (page plan, Narrative and Page inventory; EXPERIENCE Home): a visitor on `/` learns who Lucas is and can email him. They also see office hours, the room, this term's courses with Canvas links, and three selected publications. Shown by the phase 1 home page matching the approved mockup's composition.
- R5 (page plan, Addresses that already exist; decision record, Follow-ups 1, 2, 6): every existing address behaves as the page plan's table says. The 73 old per-paper addresses forward to their entries, the quiz files and `resume.pdf` keep their bytes, and the retired listing pages reach the not-found page.
- R6 (decision record, Follow-ups 4 and 5): the Astro site deploys from `main` through the official Astro action. One cutover PR removes the Hugo toolchain, and AGENTS.md and README.md describe the Astro project.

## Constraints

- C1 (decision record, Context): GitHub Pages only. Static files, no server code, no server-side redirects.
- C2 (decision record, Decision drivers 3; design direction, Context): `publications.bib` is the only source for publications. The site shows only what it supplies.
- C3 (AGENTS.md Policy; EXPERIENCE Accessibility Floor): WCAG 2.2 AA on every page in both themes, checked by machine.
- C4 (page plan, Mockups and visual references): the Bench DESIGN.md is the only token source. Where a mockup disagrees, DESIGN.md wins on appearance and EXPERIENCE.md wins on behavior. The mockup scaffolding listed in EXPERIENCE.md is not built.
- C5 (decision record, Decision): Astro with static output, plain CSS with the Bench tokens as custom properties, a vanilla JavaScript publication filter, and YAML content collections checked by Zod. Tailwind, Pagefind, and Preact are removed.
- C6 (page plan, Copy voice; DESIGN.md Typography): counts, years, the term label, and the copyright year come from data, never typed in or taken from the build date. Fonts are served from the site, Plex families only, with no third-party requests.
- C7 (decision record, Follow-up 5): build on a branch and cut over to `main` in one PR.

## Done when

- Every address in the page plan's "Addresses that already exist" table behaves as planned. A link check of the built site against the list of old addresses passes, including all 73 redirects landing on an existing anchor.
- The 57 `glu-life-quiz` files and `resume.pdf` have the same checksums as before the move.
- The accessibility check passes on every page in both themes.
- Adding a test BibTeX entry on a branch, with no other change, makes it appear on `/publications/`. A deliberately broken course entry fails CI.
- The live GitHub Pages site serves the Astro build from `main`, and none of the Hugo files listed in decision record Follow-up 5 remain in the repository.

## Boundaries

- Out: the Projects page, the home page's Selected projects section, and every Projects link (phase 2).
- Out: per-paper pages, and full-text search of paper contents.
- Out: a new CV. The existing `/uploads/resume.pdf` is kept as it is.
- Out: Netlify. The retired HugoBlox listing pages and feed (`/authors/`, `/tags/`, `/publication_types/`, `/index.xml`) are not rebuilt.
- Out: student-project screenshot images. Courses supports the strip, but no course has images yet.
- Touch point: `publications.bib`, where only duplicate records are deleted; owner: epic-publications.
- Touch point: browser-tab icon and social preview card, in the page shell; owner: epic-publications.
- Touch point: `sitemap.xml`, `robots.txt`, canonical addresses, and structured data for the person and the scholarly articles; owner: epic-old-addresses.
- Touch point: removing `scripts/migrate_pubs.py`, `import-publications.yml`, and the Tailwind, Pagefind, and Preact packages; owner: epic-old-addresses.
- Tracer path: `publications.bib` feeds the Publications page in the Bench shell, PR checks guard every later change, course data feeds Courses and then Home, and the old addresses are preserved in the cutover PR to `main`.

## References

- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Decision and Follow-up work
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md, Sitemap and page choreography
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-home.html
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-courses.html
- source — _bmad-output/design-direction-academic-homepage/design-direction-academic-homepage.md, Open questions
- source — AGENTS.md, Policy

## Notes

- Assumption: the AGENTS.md policy lines sit inside the `bmad:context` block. The rewording that epic-publications needs (the quiz-folder, `hugo` warning, and leave-`public/` rules) therefore goes through bmad-project-context or outside the markers, or a refresh reverts it.
- Source conflict: quiz files. AGENTS.md (Policy) forbids moving files in `static/glu-life-quiz/`, but decision record Follow-up 2 moves them to `public/` with their addresses unchanged.
- Decision (2026-12-03, Lucas): the quiz files' addresses are what must be kept, not their folder name or place. Epic-publications rewords the AGENTS.md rule to protect the addresses.
- Source conflict: editing the bib. The design direction (Context, Open questions) says `publications.bib` is exported from another tool and never edited, but decision record Follow-up 6 deletes duplicate records from it.
- Decision (2026-12-03, Lucas, decision record Follow-up 6): duplicate records are deleted from `publications.bib`, keeping the cleaner record of each pair.
- Decision (2026-12-03, Lucas): `publications.bib` is edited by hand in this repository from now on and is not re-exported.
- Decision (2026-12-03, Lucas): the DOI shared by two 2020 papers is an error. Epic-publications corrects the wrong record in `publications.bib`.
- Decision (2026-12-03, Lucas): the old Hugo output in the local `public/` folder is cleared in the commit that stops ignoring `public/`.
- Decision (2026-12-03, Lucas): Fall 2026 is the current term at cutover. Lucas wants to publish within a few days of 2026-12-03.
- Decision (2026-12-03, Lucas): Fall 2026 Canvas addresses are SENG 401 https://uncw.instructure.com/courses/109511, SENG 458 https://uncw.instructure.com/courses/109514, and SENG 459 https://uncw.instructure.com/courses/109518.
- Decision (2026-12-03, Lucas): profile data (contact links, office hours, label line, NSAT title, room CG 2045) moves into a schema-checked data collection, and the portrait moves out of `assets/media/authors/`, before the cutover deletes `data/` and `assets/`. Owner: epic-home.
- Decision (2026-12-03, Lucas): selected publications are marked by a short list of BibTeX keys kept in site data beside `publications.bib`.
- Decision (2026-12-03, Lucas): the accessibility check is axe through Playwright.
- Decision (2026-12-03, Lucas): the `[ASSUMPTION]` tags in the page plan and EXPERIENCE.md stay as they are. Each epic lists the ones it builds when it is refined.
- Decision (2026-12-03, Lucas): five epics in this order: publications, build checks, courses, home, old addresses. Checks come second so later epics are built under them, and Courses comes before Home because Home shows the course data.
- Decision (2026-12-03, Lucas): stories merge into an `astro-rebuild` branch made from `main`, and epic-old-addresses merges that branch into `main` in the one cutover PR.
- Decision (2026-12-03, Lucas): epic-publications ships placeholder pages at `/` and `/courses/` so the link check passes from the start. Epics courses and home replace them.
- Decision (2026-12-03, Lucas): structured data is in phase 1. The existing pages carry labels that tell search engines this is a person and these are scholarly articles. No new pages are added. Owner: epic-old-addresses.
- Decision (2026-12-03, Lucas): keep the process light. All eight stories and their criteria were drafted in one pass without per-story review, and Lucas iterates on them as the work goes.
- Parked: the six-month review (about 2027-06, decision record Confirmation) measures after cutover and sits outside this initiative.
