---
id: 1
type: story
title: "Old addresses forward to their papers and dead ones reach the not-found page"
parent: epic-old-addresses
covers: [R1, R2, R3, R4]
after: ['1.1', '1.2', '2.1']
refined: true
hitl: false
risk: high
---

# Old addresses forward to their papers and dead ones reach the not-found page

## Description

The 73 old per-paper addresses forward to their entries, dead addresses reach the not-found page, the link check proves every old address, and the site gains its sitemap, robots file, canonical addresses, and structured data.

## Requirements

1. **Old addresses forward** (R1)
   **Given** the old-address map from story 1.1
   **When** a visitor opens any of the 73 old `/publications/<slug>/` addresses
   **Then** they land on `/publications/#<key>` for that paper without a click
   **And** an address whose record was deleted as a duplicate lands on the kept entry, and with the redirect blocked the page shows the paper title as a link to the same place

2. **Not-found page** (R2)
   **Given** an address the site does not have, such as `/tags/` or `/index.xml`
   **When** a visitor opens it
   **Then** the not-found page shows "Page not found", "That address is not on this site.", and links to Home, Publications, and Courses, and it is not indexed

3. **Every old address proven** (R3)
   **Given** the list of old addresses from the page plan's table
   **When** CI's link check runs
   **Then** all 73 redirects reach an existing anchor and the 57 quiz files and `resume.pdf` resolve, or the run fails naming the address

4. **Search-engine files** (R4)
   **Given** the built site
   **When** a crawler reads it
   **Then** `sitemap.xml` lists Home, Publications, and Courses, `robots.txt` points to it, and every page carries its canonical address

5. **Structured data** (R4)
   **Given** `/` and `/publications/`
   **When** a structured-data validator reads them
   **Then** the home page describes Lucas as a person and each publication entry as a scholarly article, with no errors

## Boundaries

- Out: per-paper pages; old addresses only forward.
- Must not change: the quiz-file and `resume.pdf` addresses.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-old-addresses/epic-old-addresses.md
- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Decision and Confirmation
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#addresses-that-already-exist
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#findability-and-page-metadata
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#not-found
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#component-patterns
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#state-patterns
- design — _bmad-output/design-direction-academic-homepage/DESIGN.md

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
- High risk: external pages link to old addresses. Beyond the criteria, the builder opens ten old addresses picked at random in the local preview.
