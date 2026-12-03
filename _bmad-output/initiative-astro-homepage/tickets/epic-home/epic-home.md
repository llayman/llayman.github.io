---
type: epic
title: "Visitors learn who Lucas is and reach him from the home page"
parent: initiative-astro-homepage
covers: [R4]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions: []
after: []
refined: false
risk: low
---

# Visitors learn who Lucas is and reach him from the home page

## Description

`/` replaces epic 1's placeholder with the phase 1 home page: the hero with contact buttons, the profile panel, this term's courses from epic 3's course data, and three selected publications drawn in epic 1's entry style. Profile data moves into a schema-checked collection, and the portrait moves out of the Hugo folders, before epic 5 deletes them.

## Outcome

A current student finds office hours, the room, and their Canvas page in one scroll. Any visitor learns what Lucas studies and can email him.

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
