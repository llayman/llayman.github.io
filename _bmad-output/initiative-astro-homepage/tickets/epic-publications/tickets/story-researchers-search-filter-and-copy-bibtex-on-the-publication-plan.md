---
title: 'Researchers search, filter, and copy BibTeX on the Publications page'
type: feature
ticket: '3'
created: '2026-12-04'
status: built
baseline_revision: 'b9fe10f38725b3382db3a89559515342943b57cd'
route: 'full'
route_source: 'auto'
risk: 'low'
review: 'quick'
review_source: 'pinned'
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-researchers-search-filter-and-copy-bibtex-on-the-publication.md'
  - '{project-root}/_bmad-output/website-design-academic-homepage/EXPERIENCE.md'
  - '{project-root}/_bmad-output/design-direction-academic-homepage/mockups/bench-3-publications.html'
  - '{project-root}/_bmad-output/design-direction-academic-homepage/mockups/bench-3.css'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `/publications/` lists all 71 papers, but a researcher can't narrow the list by type or copy a citation; they scroll and retype.

**Approach:** On branch `story/1.3-publications-filter-and-copy` (PR into `astro-rebuild`), add the type chips and status line to the page, and Copy BibTeX with its copy-failed box to the publication entry. The full list stays in the HTML; script only hides entries. The story's Requirements 2 and 4–8 are the acceptance criteria, without their search parts.

**Decision (2026-12-04, Lucas):** no search field. Visitors use the browser's own find, and the site has no text input. Requirement 1, the search half of Requirement 2, Requirement 3's empty-search box and "Clear search", and the search field in Requirement 8 are dropped. The design docs record the decision so later stories don't rebuild it.

## Boundaries & Constraints

**Always:** Chip totals, the status count and the description are computed from the bib. With script off, the page shows what story 1.2 shows, apart from the description. Copy BibTeX copies the record's `raw` text from `parseBib`. Nothing is fetched after load. Stage commits by path, so `.claude/` and `skills-lock.json` stay out.

**Never:** A search field or any text input. A `publications.bib` download or endpoint. Committed axe, link or type checks (2.1). Redirect or not-found pages (5.1). Home page entries (4.1). Changing the reader's output, the anchors, or files under `public/`. Keyboard shortcuts, modals.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Chip | Journal pressed | Only the 14 journal entries show; one chip has `aria-pressed="true"`; totals unchanged; status "Showing 14 of 71." | — |
| Year column | A chip hides an entry that printed its year | The first visible entry of that year prints it; the others keep it as hidden text | — |
| Copy | Clipboard allowed | Clipboard holds `raw` exactly; label "Copied" for 1.6 s; announced | — |
| Copy blocked | `writeText` rejects or is missing | Label "Copy failed" for 1.6 s, announced; the record shows beneath as selectable `mono-data` text | — |
| Script off | — | No chips, status line or Copy buttons; all 71 entries, links and abstracts | — |

</frozen-after-approval>

## Code Map

- `src/pages/publications/index.astro` -- computes `description` and renders `.pagehead` and `ul.publist`. Add the chips and status line between them, the chip totals, and the filter script. Change the description (see Defaults; the story 1.2 note asks for the clause).
- `src/components/PublicationEntry.astro` -- add Copy BibTeX after the links in `.pub__a`, a `<pre class="bibbox" hidden>{pub.raw}</pre>` after that row, and `data-type={pub.type}`. Wrap the year in a span in both cases so script can toggle `.vh`. Epic 4's home page reuses this component, so the copy script lives here (Astro bundles a component's `<script>` once per page).
- `src/lib/bib.ts` -- `Publication.raw`, `type`, `TYPE_LABEL`. Read-only. The bib has no `\r`, so a `pre`'s `textContent` equals `raw`.
- `src/styles/global.css` -- port `.chips`, `.chip`, `.statusline` and `#pub-status` from `bench-3.css` lines 101–106. Add `.bibbox`, `[hidden]` rules, the 44px rules, script-off hiding and print hiding.
- `src/layouts/Base.astro` -- the head script sets `html.js` before paint. No change.
- Design docs that describe search: `EXPERIENCE.md` lines 20, 33, 68, 102–103, 107, 128–130, 164, 173, 186, 201, 211, 230, 252; `DESIGN.md` lines 145–148, 170, 227–228; the page plan `website-design-academic-homepage.md` lines 98, 166, 210, 220, 278. Story 1.2's commit b9fe10f is the pattern for recording a dropped feature.

## Tasks & Acceptance

**Execution:**
- [x] `src/components/PublicationEntry.astro` -- add Copy BibTeX (label in its own span), the hidden `pre.bibbox`, `data-type` and the year span. Add a `<script>` that, when it loads, appends one visually hidden `role="status"` region to `body`, then handles clicks on `[data-copy]`.
- [x] `src/pages/publications/index.astro` -- add the new description, the chips (`role="group"` labelled "Filter by type", computed totals; a type with no records gets no chip), the status line `p#pub-status role="status"` holding "Showing 71 of 71." at build, and the filter `<script>`.
- [x] `src/styles/global.css` -- the styles listed in the Code Map; `.bibbox` gets `white-space: pre-wrap; overflow-wrap: anywhere` so it reflows at 320px.
- [x] `EXPERIENCE.md`, `DESIGN.md`, `website-design-academic-homepage.md` -- remove the search field, its microcopy and the empty-search state; record the decision as b9fe10f did; add a "Where the mockups are not the contract" row for the mockup's search field.
- [x] Commit in this order: copy; chips and status line; design docs. Draft the PR body at `.../tickets/story-1-3-pr-body.md` (uncommitted).

**Acceptance Criteria:**
- Given the story's Requirements 2 and 4–8 without their search parts, when the Verification below runs, then each one passes.
- Given script off, when `/publications/` loads at 1280px, then it looks the same as on `astro-rebuild` before this change, apart from the description.

## Implementation Notes

- Commits: c82c1d6 (Copy BibTeX), 842f355 (chips and status line), 9ed9618 (design docs).
- Astro emits each component `<script>` once, inlined as a module script where the component first renders. The copy script therefore sits between the first and second `li` of `ul.publist`, which the HTML content model allows (`ul` takes script-supporting elements) and axe accepts.
- The copy script restores the literal label "Copy BibTeX" and clears a pending timer per button, so a quick second press does not leave the label on "Copied". A missing `navigator.clipboard` throws inside the promise chain and reaches the failure path.
- The status region is cleared and refilled in one task, as the Design Notes say. Some screen readers may not repeat an identical message on a second press of the same button.
- Script-off comparison: the new description wraps one line longer at 1280px, so the check swaps the old description text into the new page and compares full-page screenshots pixel for pixel, in both themes.
- CDP `Browser.setPermission` needs the Playwright context's `browserContextId`. Without it the denial lands on the default context and the test passes only because headless Chromium refuses an ungranted write. The run grants first, then denies, and confirms `permissions.query` reports `denied`.
- Design docs: beyond the listed lines, the docs also mentioned search or inputs in the colour table (`control` "inputs"), the 44px rule, the radius line, the page plan's audience row, its "before they search" and "Search and filters" rows, and the scaffolding sentence. All were updated. The page plan row also still offered a `.bib` download from before b9fe10f; removed.
- Left alone (outside the three named docs): the epic's R2, R4 and "Done when", and the story's Requirements 1, 3 and 7 and its description, still describe search.

## Plan Change Log

## Review Triage Log

Pass 1 (quick lens). Verdicts: 0 high, 0 medium, 2 low, 0 false, 0 maybe-false.

| Finding | Verdict | Route | Evidence / action |
|---|---|---|---|
| The filter `<script>` after `</Base>` is written after `</html>` | low | patch | Confirmed: `dist/publications/index.html` ends `</html><script type="module">`. Browsers move it into `body`, so the chips work, but it is a parse error. Move the script inside the `Base` slot. |
| Changing only the `#key` in the same tab while a chip hides that entry leaves it hidden | low | rejected | Confirmed in code (no `hashchange` handling), but the page has no in-page links to entries and epic 5's redirects arrive by full page load, so a visitor meets it only by editing the address by hand. The fix adds a new listener and branch. |

## Design Notes

Defaults for Lucas to change at the checkpoint:
- **Description:** "71 entries from 2003 to 2025. Every entry has BibTeX you can copy; DOI, arXiv and abstract links appear where the record has them." (the mockup's wording).
- **Copy-failed box:** stays open after the label returns, until the page reloads.
- **Empty state:** none. Every chip has entries, and a type with no records gets no chip.

**Script-off.** CSS `html:not(.js) :is(.chips, .statusline, .copy) { display: none }`, the pattern story 1.2 used for the theme button. The head script sets `.js` before paint, so the chips never shift the list. `.pub` and `.publist` set `display`, which overrides the `hidden` attribute, so add `[hidden] { display: none !important }`. Move the bottom rule from `.pub:last-child` to `.publist`, so the last visible entry keeps it.

**Filter.** On a chip press, set `li.hidden` from `data-type`, re-mark the first visible entry of each year, and set the status text. The page loads with All pressed and every entry visible, so an anchored entry is never hidden (Requirement 4).

**Copy.**
```ts
navigator.clipboard.writeText(raw).then(ok, fail) // missing API → fail
// ok:   label "Copied";      fail: label "Copy failed", box.hidden = false
// both: status text "" then the label; restore "Copy BibTeX" after 1600 ms
```
The label is a span inside the button; the `.vh` " for <title>" stays. Focus doesn't move.

## Verification

**Commands:**
- `node --test --experimental-strip-types src/lib/bib.test.ts` -- expected: all pass.
- `pnpm build` -- expected: exit 0; story 1.1's 58 checksums under `dist/` unchanged; no `<input>` in `dist/publications/index.html`.
- Playwright and `@axe-core/playwright` from the scratchpad against `pnpm preview`:
  - every `pre.bibbox` `textContent` equals that key's `raw` from `parseBib`;
  - Requirement 2: each chip shows its type's entries, the status reads "Showing N of 71.", the totals match `parseBib`, and the year column re-marks;
  - Requirement 4: `/publications/#Layman2023` scrolls to a visible entry with All pressed;
  - Requirement 5: clipboard granted, and the clipboard text equals `raw`;
  - Requirement 6: `clipboard-write` denied through CDP `Browser.setPermission`, then `navigator.clipboard` deleted by an init script, in two runs; each shows "Copy failed" and the box;
  - Requirement 7: JS disabled, so the controls are hidden and 71 entries show;
  - Requirement 8: pressing letter keys moves no focus, and chips and buttons are at least 44px at 390px;
  - axe and a no-horizontal-scroll check in both themes at 1280 and 320px, in three states: default, an open `.bibbox`, and Journal pressed.

  Expected: all pass.
