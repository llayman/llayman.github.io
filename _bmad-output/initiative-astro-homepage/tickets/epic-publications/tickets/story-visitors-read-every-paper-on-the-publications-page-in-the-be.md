---
id: 2
type: story
title: "Visitors read every paper on the Publications page in the Bench shell"
parent: epic-publications
covers: [R1, R4, R5]
after: [1]
refined: true
hitl: false
risk: medium
---

# Visitors read every paper on the Publications page in the Bench shell

## Description

/publications/ lists every record from story 1's cleaned publications.bib in the Bench page shell, with links, abstracts, and the .bib download, all working without script; story 3 adds its tools to this list. Placeholder pages at / and /courses/ make the top bar's links resolve.

## Requirements

1. **Every record listed** (R1)
   **Given** `publications.bib`
   **When** the site builds
   **Then** `/publications/` shows one entry per record, newest first and within a year by month then title
   **And** the year shows on the first entry of each year and is hidden text on the others

2. **Record-to-entry rules** (R1)
   **Given** records with and without venue, pages, DOI, arXiv id, `url`, and abstract
   **When** their entries render
   **Then** title, authors, bold Layman, venue, pages, and the DOI, arXiv, and other-link labels follow EXPERIENCE.md, Publication record to entry
   **And** a missing field leaves no line, link, or placeholder, and each repeated link's accessible name includes the paper title

3. **Entry anchors** (R1, C1)
   **Given** an entry's BibTeX key, including `doi:10.1177/21695067231192573` if it survived clean-up
   **When** a visitor opens `/publications/#<key>`
   **Then** the page opens at that entry

4. **Page head and metadata** (R1)
   **Given** the built page
   **When** a visitor or a search engine reads it
   **Then** it shows the breadcrumb, the H1 "Publications", and a description with the entry count and year range computed from the bib
   **And** each entry title is an H2, and the page title and meta description match the page plan

5. **Abstracts and download** (R1, R4)
   **Given** a record with an abstract and one without
   **When** the page loads with script off
   **Then** only the first has an Abstract disclosure, closed by default, that opens without script
   **And** "Download publications.bib" serves `/publications.bib` with the same bytes as the repository file

6. **Adding a paper** (R1)
   **Given** a new test record added to `publications.bib` on a branch with no other change
   **When** the site builds
   **Then** the entry appears in its year, and the count and year range update

7. **Page shell** (R5)
   **Given** any page
   **When** it loads
   **Then** the top bar shows the brand link, Publications, Courses, CV, and the theme button, with no Projects link, the current page marked with `aria-current="page"`, wrapping to a second line when narrow
   **And** a skip link is the first focusable element, the footer shows a copyright year from site data and "Source on GitHub", and the landmarks match EXPERIENCE.md, Accessibility Floor

8. **Theme** (R5)
   **Given** a visitor who has not used the theme button
   **When** they load the page, change their system theme, then press the button and reload
   **Then** the page follows the system with no light flash on load, the button switches instantly and names the theme it switches to, and the choice survives the reload
   **And** with script off the page follows the system and the button is not shown

9. **Fonts, icon, social card** (R5)
   **Given** the built site
   **When** a page loads
   **Then** IBM Plex Sans and Mono load from the site with no third-party request, the tab icon is the initials mark, and the social card carries the page title, description, and portrait

10. **Reflow and accessibility** (R5)
   **Given** `/publications/` in light and dark themes
   **When** it is viewed at 1280px and 320px wide
   **Then** nothing scrolls sideways at 320px, controls are at least 44px tall below 760px, focus shows a 2px accent outline, and an axe scan reports no violations in either theme

11. **Placeholders** (R5)
   **Given** the top bar's Home and Courses links
   **When** a visitor follows them
   **Then** `/` and `/courses/` exist with the shell and an H1, so no top-bar link is dead

## Boundaries

- Out: search, chips, status line, and Copy BibTeX (story 3).
- Must not change: the files story 1 moved into `public/`.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-publications/epic-publications.md
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#publications
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#publication-record-to-entry
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#component-patterns
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#accessibility-floor
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#responsive--platform
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#state-patterns
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#voice-and-tone
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#findability-and-page-metadata
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
- The portrait for the social card moves into the Astro project here; epic-home reuses it.
