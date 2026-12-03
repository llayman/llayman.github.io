---
type: epic
title: "Visitors learn who Lucas is and reach him from the home page"
parent: initiative-astro-homepage
covers: [R4]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions: []
after: []
refined: true
risk: low
---

# Visitors learn who Lucas is and reach him from the home page

## Description

`/` replaces epic 1's placeholder with the phase 1 home page: the hero with contact buttons, the profile panel, this term's courses from epic 3's course data, and three selected publications drawn in epic 1's entry style. Profile data moves into a schema-checked collection, and the portrait moves out of the Hugo folders, before epic 5 deletes them.

## Outcome

A current student finds office hours, the room, and their Canvas page in one scroll. Any visitor learns what Lucas studies and can email him.

## Requirements

- R1 (parent R4; EXPERIENCE Home): the hero holds the label line, the name as H1, the research sentence, and contact buttons: Email (primary, opening a message to `laymanl@uncw.edu`), Google Scholar, GitHub, ORCID, LinkedIn, CV (PDF).
- R2 (parent R4; EXPERIENCE Home, Component Patterns): the profile panel shows the portrait, office hours, and rows for Role, Dept, Office (CG 2045, then the mailing address), Email, and Also, from a schema-checked profile collection. A row with no value is left out.
- R3 (parent R4; EXPERIENCE Home, State Patterns): "Courses this term" shows the term label and each current course with its Canvas link from epic-courses' data, or "No courses this term." when there are none, and ends with "All courses".
- R4 (parent R4; EXPERIENCE Home): "Selected publications" shows the three entries named by a key list in site data, newest first, in epic-publications' entry style without type tag or abstract, ending with a computed "All N publications". A key missing from the bib fails the build.
- R5 (parent R4; page plan Findability): the page carries the page plan's title and description, reads nothing from `data/authors/` or `assets/media/`, and passes the PR checks.

## Done when

- The page matches the approved home mockup's composition, minus the phase 2 projects, with the changes listed in EXPERIENCE.md under "Where the mockups are not the contract".
- Email opens a message to `laymanl@uncw.edu`, the address is printed in the profile panel, and the panel shows office hours and CG 2045.
- The three selected publications come from a key list in site data, newest first, with working links and Copy BibTeX. "All N publications" is computed.
- With no current-term courses, the section shows "No courses this term." and keeps the "All courses" link.
- No page reads from `data/authors/` or `assets/media/`, and the page passes epic 2's checks in both themes.

## Boundaries

- Out: the Selected projects section and every Projects link (phase 2), with no space held for them.
- Out: a new CV; the CV button points at the existing `/uploads/resume.pdf`.

## References

- parent — _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md, Requirements R4
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#home
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#narrative-and-golden-circle
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-home.html
