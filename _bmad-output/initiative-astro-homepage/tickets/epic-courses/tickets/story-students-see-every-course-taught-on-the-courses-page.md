---
id: 1
type: story
title: "Students see every course taught on the Courses page"
parent: epic-courses
covers: [R1, R2, R3, R4]
after: ['1.2', '2.1']
refined: true
hitl: false
risk: low
---

# Students see every course taught on the Courses page

## Description

/courses/ replaces its placeholder with all eleven courses from schema-checked course data, Fall 2026 first with Canvas links; epic-home reuses the course data and current term.

## Requirements

1. **Checked course data** (R1)
   **Given** a YAML entry per course and the current term in site data
   **When** an entry lacks its title or names a term that does not exist
   **Then** `astro check` or the build fails, naming the file and the field

2. **Two groups in order** (R2)
   **Given** the eleven courses in the page plan's Phase 1 content
   **When** `/courses/` builds
   **Then** "Fall 2026 courses" lists SENG 401, 458, 459, and "Previous courses" lists SENG 201, 315, 351, 495, then CSC 231, 242, 450, 550
   **And** the group heading's semester comes from site data, and no course appears twice or carries term tags

3. **Course entry** (R2)
   **Given** any course
   **When** its entry renders
   **Then** its H3 holds code and title, followed by the catalogue description, then credit hours and prerequisites
   **And** its anchor is its code, such as `/courses/#csc-450`

4. **Canvas links** (R2)
   **Given** the current-semester group
   **When** a student follows "Open in Canvas" on SENG 401, 458, or 459
   **Then** it opens https://uncw.instructure.com/courses/109511, 109514, or 109518 respectively, and the link's accessible name includes the course code
   **And** no entry in Previous courses has a Canvas link

5. **No current courses** (R2)
   **Given** site data with no current-semester courses
   **When** the page builds
   **Then** the current-semester heading and group are left out, and every course is under Previous courses

6. **Screenshot strip** (R3)
   **Given** a course with no images and one with an image that has alt text
   **When** the page builds
   **Then** only the second shows the strip, and an image without alt text fails the build

7. **Head, metadata, checks** (R4)
   **Given** the built page
   **When** it is read and CI runs
   **Then** it shows the breadcrumb, the H1 "Courses", and the page plan's description wording, title, and meta description, and it passes every PR check in both themes

## Boundaries

- Must not change: the top bar and shell from story 1.2.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-courses/epic-courses.md
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#courses
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#state-patterns
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#phase-1-content
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#findability-and-page-metadata
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-courses.html

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
- Catalogue text for the eight courses not in the mockup comes from UNCW's catalogue (graduate catalogue for CSC 550).
