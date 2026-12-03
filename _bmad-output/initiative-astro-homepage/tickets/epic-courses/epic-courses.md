---
type: epic
title: "Students see every course taught on the Courses page"
parent: initiative-astro-homepage
covers: [R3]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions: []
after: []
refined: false
risk: low
---

# Students see every course taught on the Courses page

## Description

`/courses/` replaces epic 1's placeholder with all eleven courses from YAML course data checked by Zod. The current semester's courses come first, with Canvas links, and the rest follow under "Previous courses". The current term lives in site data, and the home page (epic 4) reuses it with the course data.

## Outcome

A student sees what each course covers and requires, and finds this term's Canvas page in one step.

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
