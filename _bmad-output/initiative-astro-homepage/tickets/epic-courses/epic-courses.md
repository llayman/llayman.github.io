---
type: epic
title: "Students see every course taught on the Courses page"
parent: initiative-astro-homepage
covers: [R3]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions: []
after: []
refined: true
risk: low
---

# Students see every course taught on the Courses page

## Description

`/courses/` replaces epic 1's placeholder with all eleven courses from YAML course data checked by Zod. The current semester's courses come first, with Canvas links, and the rest follow under "Previous courses". The current term lives in site data, and the home page (epic 4) reuses it with the course data.

## Outcome

A student sees what each course covers and requires, and finds this term's Canvas page in one step.

## Requirements

- R1 (parent R3; decision record Decision): course data is a YAML content collection checked by Zod (code, title, catalogue description, credit hours, prerequisites, optional Canvas address, optional screenshots with alt text), and the current term is in site data. A missing field or mistyped term fails `astro check` or the build, naming the file and field.
- R2 (parent R3; EXPERIENCE Courses; page plan Phase 1 content): `/courses/` shows the current semester's courses under "Fall 2026 courses" and the rest under "Previous courses", SENG then CSC in numeric order, each heading holding code and title, each anchored by its code. Only current-semester entries carry "Open in Canvas". With no current-semester courses, that group is left out.
- R3 (parent R3; EXPERIENCE State Patterns): a course's screenshot strip shows only when it has images.
- R4 (parent R3; page plan Findability): the page carries the page plan's title and description and passes the PR checks.

## Done when

- The page shows the eleven courses in the two groups and the order the page plan's Phase 1 content lists, each with its catalogue description, credit hours, and prerequisites.
- Only the Fall 2026 courses carry "Open in Canvas", pointing at the addresses Lucas gave. With no current-term courses, the group is left out.
- A course entry with a missing field or a mistyped term fails `astro check` or the build in CI, naming the file and the field.
- The page passes epic 2's checks in both themes.

## Boundaries

- Out: student-project screenshot images. The strip is hidden until a course has one.
- Out: past terms and term tags; no course lists the terms it was taught.

## References

- parent — _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md, Requirements R3
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#courses
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#phase-1-content
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-courses.html

## Notes

- Decision (2026-12-03, Lucas): Fall 2026 Canvas addresses are SENG 401 https://uncw.instructure.com/courses/109511, SENG 458 https://uncw.instructure.com/courses/109514, and SENG 459 https://uncw.instructure.com/courses/109518.
- Open question: titles, catalogue descriptions, credit hours, and prerequisites for SENG 201, 315, 351, 401, 459 and CSC 231, 242, 550 come from UNCW's catalogue (graduate catalogue for CSC 550). Owner: whoever builds the page, per the page plan.
