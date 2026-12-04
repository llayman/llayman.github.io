---
title: 'Visitors learn who Lucas is and reach him from the home page'
type: feature
ticket: 1
created: '2026-12-04'
status: built
baseline_revision: '1385c1f088fbbeb941958d1fa2928762fff0b499'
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
  - '{project-root}/_bmad-output/design-direction-academic-homepage/mockups/bench-3-home.html'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `/` is a placeholder. Visitors can't learn who Lucas is, email him, or reach this term's Canvas pages, and the profile facts still live in Hugo's `data/authors/me.yaml`, which the cutover deletes.

**Approach:** Add a `profile` collection (`src/data/profile.yaml`) and a `selected` collection (`selected-publications.yaml` beside `publications.bib`), both checked by Zod. Build the home page from them: the hero and contact buttons, then the profile panel, then "Courses this term" from story 3.1's course and term data, then three selected publications. The publications render through `PublicationEntry` with a new `compact` option that drops the type tag and the abstract and uses H3 titles, and the section ends with a computed "All N publications". A selected key that isn't in the bib fails the build.

Decision (2026-12-04, Lucas): keep the process light and implement without approval checkpoints.

</frozen-after-approval>

## Implementation Notes

Oneshot: two small collections, one optional prop on an existing component, one page, and CSS ported from the mockup.

- Office hours ("Tuesday, 8:30 to 11:30"), the role line, and the NSAT title come from the approved mockup, the only place they exist. Lucas checks that they hold for Fall 2026.
- The compact entry has no `id`, so the home page doesn't claim the publication anchors that `/publications/` owns.

## Verification

**Commands:**
- `node --test --experimental-strip-types src/lib/*.test.ts` -- expected: all pass
- `pnpm check` -- expected: exit 0
- `grep -rn "data/authors\|assets/media" src` -- expected: no output

**Manual checks:**
- Screenshots at 1280px light and 390px dark match the mockup's composition, with no projects section.
- Empty term courses → "No courses this term." in a dashed box, with "All courses" kept; a bogus key in `selected-publications.yaml` fails the build.

## Review Triage Log

Quick review, one pass: 7 findings, all patched.

- medium, patched: a bare or empty optional profile field failed the build. Blank values now read as missing, so the row is left out.
- medium, patched: the portrait was centre-cropped to a square at build time, which made the mockup's `object-position: 50% 18%` useless. The image now keeps its ratio and the CSS crops it.
- medium, patched: the Email row link was under the 24px target floor above 760px. It now has a 24px minimum.
- low, patched: every selected entry printed its year. The year now shows on the first entry of each year, as on `/publications/`.
- low, patched: the section-end arrow was read as part of the link name. It is now drawn with an empty alternative text.
- low, patched: `name` and `cv` were duplicated in `site.json` and `profile.yaml`. The page now reads them from `site.json` alone.
- low, patched: `pickSelected` had no unit test. Added `src/lib/selected.test.ts`.
