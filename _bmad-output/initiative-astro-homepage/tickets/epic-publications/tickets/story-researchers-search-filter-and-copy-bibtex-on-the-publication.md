---
id: 3
type: story
title: "Researchers filter and copy BibTeX on the Publications page"
parent: epic-publications
covers: [R2, R3, R4]
after: [2]
refined: true
hitl: false
risk: low
---

# Researchers filter and copy BibTeX on the Publications page

## Description

Type chips, the status line, and Copy BibTeX work on the full list from story 2, and disappear cleanly when script is off. There is no search field.

## Requirements

1. **Live search**: dropped (2026-12-04, Lucas). There is no search field; see Notes.

2. **Type chips** (R2)
   **Given** chips All, Conference, Journal, and Software & other with totals computed from the bib
   **When** a visitor selects Journal
   **Then** only journal articles remain, exactly one chip has `aria-pressed="true"`, and the chip totals do not change
   **And** the status line reads "Showing N of M." and is announced through `role="status"`

3. **No matches**: dropped (2026-12-04, Lucas). With no search field the list can't empty: a type with no records gets no chip.

4. **Arriving at an anchor** (R2)
   **Given** a visitor opening `/publications/#<key>`
   **When** the page loads
   **Then** All is selected, so the entry is visible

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
   **Then** chips, the status line's count text, and Copy BibTeX are not shown, and the list is complete

8. **No shortcuts, big enough targets** (R2, C2)
   **Given** the page at 390px wide
   **When** a visitor uses keyboard and touch
   **Then** no single key moves focus, and chips and buttons are at least 44px tall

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
- Decision (2026-12-04, Lucas): no search field. Visitors use the browser's own find, and the site has no text input. The type chips are the only filter. Requirements 1 and 3 are dropped, and 2, 4, 7 and 8 lose their search parts. The numbers are kept so the plan and PR #24 still line up.
- Decision (2026-12-04, Lucas): with script off, Copy BibTeX is hidden, and the page description still says every entry has BibTeX you can copy. That mismatch is accepted.
