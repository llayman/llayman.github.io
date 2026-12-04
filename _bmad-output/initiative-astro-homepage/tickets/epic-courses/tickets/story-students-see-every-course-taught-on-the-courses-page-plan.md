---
title: 'Students see every course taught on the Courses page'
type: feature
ticket: 1
created: '2026-12-04'
status: built
baseline_revision: '0f711a05912619f2e22635c69317057a7a9fa9a7'
route: oneshot
route_source: auto
risk: low
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/website-design-academic-homepage/EXPERIENCE.md'
  - '{project-root}/_bmad-output/design-direction-academic-homepage/DESIGN.md'
  - '{project-root}/_bmad-output/design-direction-academic-homepage/mockups/bench-3-courses.html'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `/courses/` is a placeholder. Students can't see what Lucas teaches or reach this term's Canvas pages, and epic-home needs course data and a current term to reuse.

**Approach:** Add a `courses` content collection (one YAML file per course, checked by Zod) and a `term` collection holding the current term's label and course codes. A small `src/lib/courses.ts` checks the term's codes against the courses, then sorts and groups them (SENG then CSC, numeric). `/courses/` renders "<term> courses" with Canvas links, then "Previous courses". Each course entry gets an H3 that holds both code and title, uses the code as its anchor, and shows a screenshot strip only when the course has images. Every image must carry alt text.

Decision (2026-12-04, Lucas): keep the process light and implement without approval checkpoints.

</frozen-after-approval>

## Implementation Notes

Oneshot: the logic is small (one collection config, one lib with a test, one page, CSS), and the rest is course data.

- Catalogue text: catalogue.uncw.edu refuses automated fetches (HTTP 403), so only the three mockup courses (CSC 450, SENG 458, SENG 495) carry catalogue descriptions and prerequisites. The other eight titles and credit hours come from UNCW's program pages (software-engineering-bs and computer-science-bs details) and the CSC 550 course page. SENG 315 and SENG 351 have no credit hours there. `description`, `credits` and `prerequisites` are therefore optional in the schema, and the page shows only the fields an entry has (DESIGN.md "Show a field only when the record has it"). Lucas fills the gaps by pasting catalogue text into the YAML files.
- A wrong course code in `src/data/term.yaml` fails the build with an error that names the file and the `courses` field. A course file missing `title` fails the content sync with Zod's error, which names the file and the field.

## Verification

**Commands:**
- `node --test --experimental-strip-types src/lib/courses.test.ts` -- expected: all pass
- `pnpm check` -- expected: exit 0 (types, build, links, axe in three theme states)

**Manual checks:**
- Empty `courses` in `src/data/term.yaml` → build leaves out the current group; restore afterwards.
- A temporary screenshot with alt text shows the strip; without alt it fails the build; remove afterwards.

## Review Triage Log

Quick review, one pass: 4 medium/low patched, 1 low patched, 0 false.

- medium, patched: the duplicate-code error named the folder, not the files. `groupCourses` now takes each course's file and names both.
- medium, patched: a current-term course without `canvas` silently showed no Canvas link. The build now fails, naming the file and `canvas`. A stale Canvas address left on a course from an earlier term can't be detected from the data; the `term.yaml` comment covers it (low, rejected).
- low, patched: "Previous courses" rendered empty when every course is current; it is now left out like the current group.
- medium, patched: a bare `courses:` line in `term.yaml` failed the build; the schema now reads null as an empty list.
- low, patched: the stylesheet header comment now names the courses page.
