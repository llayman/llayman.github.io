---
id: 3
type: story
title: "Researchers search, filter, and copy BibTeX on the Publications page"
parent: epic-publications
covers: [R2, R3, R4]
after: [2]
refined: true
hitl: false
risk: low
---

# Researchers search, filter, and copy BibTeX on the Publications page

## Description

Live search, type chips, the status line, the empty-search box, and Copy BibTeX work on the full list from story 2, and disappear cleanly when script is off.

## Requirements

1. **Live search** (R2)
   **Given** the full list
   **When** a visitor types a co-author's name, a venue word, or a year
   **Then** the list narrows as they type, matching title, authors, venue, and year without regard to case, with no submit button
   **And** the status line reads "Showing N of M." and is announced through `role="status"`

2. **Type chips** (R2)
   **Given** chips All, Conference, Journal, and Software & other with totals computed from the bib
   **When** a visitor selects Journal, then types a search
   **Then** only journal articles matching the search remain, exactly one chip has `aria-pressed="true"`, and the chip totals do not change

3. **No matches** (R2)
   **Given** a search or chip with no matching entries
   **When** the list empties
   **Then** a dashed box shows "No publications match that search. Try an author name, a venue, or a year." with a "Clear search" button, and the status line reads "No publications match."
   **And** Clear search empties the field, selects All, and returns focus to the field

4. **Arriving at an anchor** (R2)
   **Given** a visitor opening `/publications/#<key>`
   **When** the page loads
   **Then** All is selected and the search is empty, so the entry is visible

5. **Copy BibTeX** (R3)
   **Given** any entry
   **When** a visitor presses Copy BibTeX
   **Then** the clipboard holds that entry's record exactly as it appears in `publications.bib`, the label reads "Copied" for about 1.6 seconds and is announced, and the button's accessible name includes the paper title

6. **Copy blocked** (R3)
   **Given** clipboard permission denied in the browser's site settings
   **When** a visitor presses Copy BibTeX
   **Then** the label reads "Copy failed", and the record appears beneath as selectable text in a `mono-data` box

7. **Script off** (R4)
   **Given** script disabled
   **When** the page loads
   **Then** search, chips, the status line's count text, and Copy BibTeX are not shown, and the list is complete

8. **No shortcuts, big enough targets** (R2, C2)
   **Given** the page at 390px wide
   **When** a visitor uses keyboard and touch
   **Then** no single key moves focus, and the search field, chips, and buttons are at least 44px tall

## Boundaries

- Must not change: story 2's list, anchors, and abstracts with script off.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-publications/epic-publications.md
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#component-patterns
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#state-patterns
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#voice-and-tone
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#publications
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#interaction-primitives
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#accessibility-floor
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#copy-voice-and-conversion
- design — _bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
- When Copy BibTeX lands, add its clause to the /publications/ description that story 2 computes in src/pages/publications/index.astro (now: "N entries from Y1 to Y2. DOI, arXiv and abstract links appear where the record has them.").
- Decision (2026-12-03, Lucas): no `publications.bib` download. The page has no download link and the site does not serve `/publications.bib`; Copy BibTeX on each entry is the citation path. Story 1.3 builds the status line with the count only.
