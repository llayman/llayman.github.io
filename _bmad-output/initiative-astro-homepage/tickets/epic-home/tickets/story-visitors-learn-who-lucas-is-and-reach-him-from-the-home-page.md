---
id: 1
type: story
title: "Visitors learn who Lucas is and reach him from the home page"
parent: epic-home
covers: [R1, R2, R3, R4, R5]
after: ['1.3', '2.1', '3.1']
refined: true
hitl: false
risk: low
---

# Visitors learn who Lucas is and reach him from the home page

## Description

/ replaces its placeholder with the hero, profile panel, this term's courses from epic-courses, and three selected publications in epic-publications' entry style, with profile data moved out of the Hugo folders.

## Requirements

1. **Hero** (R1)
   **Given** the home page
   **When** it loads
   **Then** it shows the label line, "Lucas Layman" as the only H1, the research sentence, and the buttons Email, Google Scholar, GitHub, ORCID, LinkedIn, CV (PDF) in that order
   **And** Email is the only filled button and opens a message to `laymanl@uncw.edu`, and CV (PDF) opens `/uploads/resume.pdf`

2. **Profile panel** (R2)
   **Given** the profile data collection
   **When** the page builds
   **Then** an `aside` labelled "Profile summary" shows the portrait with alt text "Portrait of Lucas Layman", office hours, and rows Role, Dept, Office (CG 2045, then the mailing address), Email (the address as a link), and Also (Chief Technology Officer, NSAT Systems)
   **And** a row with no value is left out, and a missing required profile field fails the build

3. **Courses this term** (R3)
   **Given** Fall 2026 in site data with SENG 401, 458, 459
   **When** the page builds
   **Then** the section shows the term label and one row per course with code, title, and a Canvas link whose accessible name includes the code, ending with "All courses"

4. **No courses this term** (R3)
   **Given** site data with no current courses
   **When** the page builds
   **Then** the section shows "No courses this term." in a dashed box and keeps "All courses"

5. **Selected publications** (R4)
   **Given** a key list in site data naming `Layman2023`, `Layman2020`, and the kept 2016 topic-modeling record
   **When** the page builds
   **Then** the three appear newest first in the publication entry style with links and Copy BibTeX, without type tag or abstract, and the section ends with "All N publications", N computed from the bib
   **And** a key not in the bib fails the build

6. **Matches the mockup** (R1, R2, R3, R4)
   **Given** the approved home mockup and EXPERIENCE.md, Where the mockups are not the contract
   **When** the page is viewed at 1280px and 390px in both themes
   **Then** its composition matches, with no projects section, no Projects link, and no space held for them

7. **Hugo folders unused** (R5)
   **Given** the built site
   **When** the source is searched
   **Then** no page reads from `data/authors/` or `assets/media/`, the page title and meta description match the page plan, and every PR check passes in both themes

## Boundaries

- Out: Selected projects and every Projects link (phase 2).
- Must not change: the publication entry and Copy BibTeX behavior from story 1.3.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-home/epic-home.md
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#home
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#component-patterns
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#state-patterns
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#where-the-mockups-are-not-the-contract
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#narrative-and-golden-circle
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#findability-and-page-metadata
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-home.html

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
