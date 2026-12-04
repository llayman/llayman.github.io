---
name: Bench
description: How Lucas Layman's academic homepage behaves, page by page and state by state. Companion to the Bench DESIGN.md.
status: final
updated: "2026-12-03"
sources:
  - website-design-academic-homepage.md
  - ../design-direction-academic-homepage/DESIGN.md
  - ../design-direction-academic-homepage/design-direction-academic-homepage.md
  - ../design-direction-academic-homepage/mockups/bench-3-home.html
  - ../design-direction-academic-homepage/mockups/bench-3-publications.html
  - ../design-direction-academic-homepage/mockups/bench-3-courses.html
  - ../design-direction-academic-homepage/mockups/shared.js
---

# Bench — Experience Spine

## Foundation

A static public website of three pages, a PDF, and a not-found page, served from GitHub Pages. There are no accounts, no forms, and no server. Every page is complete in its HTML; script adds filtering, copying, and the theme switch on top.

Appearance is in [DESIGN.md](../design-direction-academic-homepage/DESIGN.md), which this file does not repeat. The page inventory, addresses, and metadata are in the [page plan](website-design-academic-homepage.md). This file is the behavior. Where it and a mockup disagree, this file wins.

Items tagged `[ASSUMPTION]` fill a gap the approved mockups leave. Lucas has not confirmed them.

Decision (2026-12-03, Lucas): no `publications.bib` download. The page has no download link and the site does not serve `/publications.bib`; Copy BibTeX on each entry is the citation path.

Decision (2026-12-04, Lucas): no search field on the Publications page. Visitors use the browser's own find, and the site has no text input. The type chips are the only filter.

## Information Architecture

| Surface | Address | Reached from | Purpose |
|---|---|---|---|
| Home | `/` | Brand link in the top bar, breadcrumb, search engines | Identity, contact, and samples |
| Publications | `/publications/` | Top bar, home "All publications" link | Full list with type filters and citations |
| Courses | `/courses/` | Top bar, home "All courses" link | Teaching record |
| CV | `/uploads/resume.pdf` | Not linked from the site (Lucas, 2026-12-04); kept for external links | A PDF file |
| Not found | `/404.html` | Any dead address | Route back to the three pages |
| Old per-paper addresses | `/publications/<slug>/` | Existing links and search results | Redirect to that paper's entry on Publications |
| Projects | `/projects/` | Phase 2; not linked in phase 1 | Not designed |

The top bar and footer are the same on every page. Publications and Courses add a breadcrumb ("Home / Publications") above the page title. Nothing is more than one link from the home page.

→ Composition reference: [home](../design-direction-academic-homepage/mockups/bench-3-home.html), [publications](../design-direction-academic-homepage/mockups/bench-3-publications.html), [courses](../design-direction-academic-homepage/mockups/bench-3-courses.html).

## Page Choreography

### Home

| Order | Block | Contents | Ends with |
|---|---|---|---|
| 1 | Top bar | Brand link (initials mark and name); Publications, Courses; theme button. Projects joins in phase 2. | |
| 2 | Hero, left | Portrait beside the name (the H1, "Lucas Layman, PhD") and the short title line under it; research sentence; contact buttons: Email (primary), Google Scholar, GitHub, ORCID, LinkedIn | |
| 3 | Hero, right: profile panel | Rows for Role, Dept, Office, Email, Also. Role and Dept show one item per line, and a line can link part of its text. Office reads "Congdon Hall 2045", with no mailing address (Lucas, 2026-12-04). Email is the address itself as a text link that opens a message. | |
| 4 | Section 01, Teaching: "Courses this term" | Term label ("Fall 2026"); one row per course with code, title, Canvas link: SENG 401, SENG 458, SENG 459 | "All courses" |
| 5 | Section 02, Research: "Selected publications" | Three entries, newest first: year, title, authors, venue, links, Copy BibTeX. No type tag and no abstract toggle here. | "All N publications", N computed |
| 6 | Section 03, Service: "Recent service" | One row per role, in the order of `src/data/service.yaml` (newest first): years, then role and venue. Professional service only: committees and editor roles; no reviewing (Lucas, 2026-12-04). | Nothing; there is no service page |
| 7 | Phase 2 only. Section 04, Research: "Selected projects" | Three cards: label, title, one sentence | "All projects" |
| 8 | Footer | Copyright line only | |

Decision (2026-12-04, Lucas): the portrait moves out of the profile panel into the hero (120px). Beside it is the heading "Lucas Layman, PhD", with the short title line "Assoc. Prof. of CS, UNCW" under it. When the hero column is narrower than 500px (just above and below the 760px breakpoint, and on phones), the portrait, at 88px, sits above them. The panel holds only the Role, Dept, Office, Email and Also rows. Office hours are not on the site.

Email opens a message to `laymanl@uncw.edu`. The other contact button targets are the `links` in `data/authors/me.yaml`. Canvas targets are the three course addresses in the same file's `bio`.

Decision (2026-12-04, Lucas): no "Source on GitHub" link anywhere on the site; the footer is the copyright line alone.

Decision (2026-12-04, Lucas): a "Recent service" section follows the selected publications, styled like the other two, with no page of its own. It lists professional service from 2023 on, drawn from Lucas's annual reports and activity list.

Block 7 and every Projects link are left out in phase 1. The page ends at block 6 and the footer, with nothing reserved for the missing section.

### Publications

| Order | Block | Contents |
|---|---|---|
| 1 | Top bar | As home; "Publications" marked as the current page |
| 2 | Page head | Breadcrumb; "Publications" (the H1); a short description giving the entry count, the year range, and what each entry offers |
| 3 | Chips | Type chips with counts: All, Conference, Journal, Software & other. A type with no records gets no chip. |
| 4 | Status line | Count shown |
| 5 | List | Every entry, newest first. Year column printed once per run of the same year. |
| 6 | Footer | As home |

One entry, in order: title (an H2); authors, with "Lucas Layman" in bold; venue, with pages where present; a row with the type tag, then the links the record supports (see [Publication record to entry](#publication-record-to-entry)), then Copy BibTeX; an Abstract toggle where the record has an abstract.

Type groups: Conference is every `inproceedings` record; Journal is every `article`; Software & other is everything else.

### Courses

| Order | Block | Contents |
|---|---|---|
| 1 | Top bar | As home; "Courses" marked as the current page |
| 2 | Page head | Breadcrumb; "Courses" (the H1); a short description saying what the list is and that Canvas links appear only for the current term |
| 3 | "Fall 2026 courses" (an H2) | One entry per course running in the current semester. The heading names the semester, from site data. |
| 4 | "Previous courses" (an H2) | One entry per course not running this semester |
| 5 | Footer | As home |

One entry, in order: code and title, which together are the entry's H3 (the code keeps its left column and mono accent style; the title sits beside it as drawn); catalogue description; credit hours and prerequisites; in the current-semester group only, "Open in Canvas"; the student-project screenshot strip when the course has images.

Order within each group: SENG in numeric order, then CSC in numeric order (Lucas, 2026-12-03). A course appears in one group only. A cross-listed course is shown under its SENG code alone. The eleven courses and their order are in the [page plan](website-design-academic-homepage.md#phase-1-content). Past terms are not listed, and no entry carries a term tag: the group heading says which semester is current.

### Not found

Top bar; "Page not found" (the H1); one sentence, "That address is not on this site."; links to Home, Publications, and Courses; footer. It reuses the page head and the text-link style of the other pages and adds nothing new. `[ASSUMPTION: the page and its wording; it was not drawn.]`

## Voice and Tone

Microcopy. The site's posture is in `DESIGN.md`; the job of each content block is in the [page plan](website-design-academic-homepage.md#copy-voice-and-conversion).

| Element | Text |
|---|---|
| Theme button | Names the theme it switches to: "Light theme" while dark, "Dark theme" while light |
| Chips | "All 73", "Conference 43", "Journal 14", "Software & other 16", with counts computed |
| Status line, results | "Showing N of M." `[ASSUMPTION: the mockup's wording mentions sample entries.]` |
| Empty term, home | "No courses this term." |
| Copy button | "Copy BibTeX", then "Copied" for about 1.6 seconds, then back |
| Copy button, failure | "Copy failed" for the same time `[ASSUMPTION]` |
| Course group headings | "Fall 2026 courses", with the semester from site data `[ASSUMPTION: this wording]`; "Previous courses" |
| Section-end links | "All courses", "All N publications", and in phase 2 "All projects", each followed by an arrow drawn in CSS |

Rules: sentence case; no exclamation marks; no emoji; no middle-dot separators; a link says where it goes.

## Component Patterns

Behavior only. Appearance is in `DESIGN.md`, Components.

| Component | Used on | Behavior |
|---|---|---|
| Top bar | All pages | The brand link goes home. The link for the page being viewed carries `aria-current="page"` and the accent underline. When narrow, the links wrap to a second line; nothing collapses into a menu. |
| Theme button | All pages | Switches between light and dark at once, with no transition. Until a visitor uses it, the page follows the system setting, including when that setting changes. After they use it, the choice is remembered on that device. `[ASSUMPTION: remembering the choice; the mockups do not say.]` |
| Contact buttons | Home | Plain links. Email opens the visitor's mail program. All others go to the external profile in the same tab. `[ASSUMPTION: same tab.]` |
| Profile panel | Home | Static. A row is left out when its value is missing. Office hours are left out, with their label, when none are set. `[ASSUMPTION]` |
| Course row | Home | Static. The Canvas link's accessible name includes the course code. |
| Section-end link | Home | Goes to the full page. |
| Type chips | Publications | Exactly one is selected. Selecting one deselects the others and filters the list. Each is a button with `aria-pressed`. Counts on chips are totals for the whole list and do not change. No single-key shortcut moves focus to them. |
| Status line | Publications | Updates on every chip change and is announced to assistive technology (`role="status"`). |
| Publication entry | Home, Publications | Shows a field only when the record has it. The year is printed on the first visible entry of each year; other entries carry the year as hidden text for screen readers. Each entry's anchor is its BibTeX key. `[ASSUMPTION: the anchor.]` |
| Copy BibTeX | Home, Publications | Copies that entry's own record from `publications.bib`, unchanged. The label reads "Copied" briefly. |
| Abstract toggle | Publications | A native disclosure (`details`), closed by default, present only when the record has an abstract. Works without script. |
| Course entry | Courses | Static. The Canvas link appears only on entries in the current-semester group. Each entry's anchor is its course code. `[ASSUMPTION: the anchor.]` |
| Screenshot strip | Courses | Hidden for a course with no images. Every image needs alt text describing the project shown. |
| Project card | Home, phase 2 | Not built in phase 1. Its behavior is decided with the Projects page. |
| Old-address redirect | `/publications/<slug>/` | Sends the visitor to `/publications/#<BibTeX key>` for that paper without a click. If the redirect cannot run, the page shows the paper's title as a link to the same place, set as a page head with one text link. `[ASSUMPTION: the fallback link.]` |
| Footer | All pages | The copyright year comes from site data, not from a typed string. `[ASSUMPTION]` |

### Publication record to entry

How one `publications.bib` record becomes one entry. Lucas agreed to the link-label and venue rules on 2026-12-03. `[ASSUMPTION: the title, author-order, and bold-author rules; the mockups show eight hand-tidied samples and do not settle them.]`

| Part of the entry | Rule |
|---|---|
| Title | The record's `title` with BibTeX braces and escapes removed |
| Authors | Each name printed given name first ("Lucas Layman", "L. Layman"), in the record's order, separated by commas |
| Bold author | Any author whose family name is Layman and whose given name starts with L. The file spells the name five ways. |
| Venue | `booktitle` or `journal`, as the record has it, not shortened. Pages follow as ", pp. 162–170" when present. |
| DOI link | Shown when the record has a `doi`, or a `url` on doi.org or dx.doi.org. Label: "DOI". |
| arXiv link | Shown when the record has an arXiv id in `arxiv`, `arxivId`, or `eprint`, or a `url` on arxiv.org. Label: "arXiv". |
| Other link | A `url` that is not arXiv or a DOI address is shown in two cases only. On a `misc` record it is labelled "Project site". On any other record that has no DOI it is labelled with the site's host, such as "researchgate.net". When the record has a DOI, the `url` is left out, because the DOI already leads to the publisher. |
| Software entries | A `misc` record with a project site (today the Cry Wolf IDS Simulator, the Cry Wolf Dataset and Coastal Eco Explorer) shows only its Project site link: no Google Scholar link and no Copy BibTeX (Lucas, 2026-12-04). |
| Google Scholar link | On every entry except software entries, after the other links (Lucas, 2026-12-04). Label: "Google Scholar". It searches Scholar for the exact title in quotes, because Scholar has no public per-paper address. |
| What that does today | Of the 14 records with a `url`: 4 show "arXiv", 3 show "Project site", 2 show a host name (a thesis and one paper with no DOI), and 5 show nothing beyond their DOI. |
| Type tag | Conference, Journal, or Software & other, by the record's type |
| Missing field | The line or link is left out |

## State Patterns

| State | Where | Treatment |
|---|---|---|
| First load | All pages | All content is in the HTML. Text shows at once in the system fallback font and swaps to Plex when it arrives. The theme is applied before first paint, so a dark-theme visitor never sees a light flash. |
| Script off or failed | Publications | The full list, every link, and the abstract toggles all work. Chips, the count text, and Copy BibTeX are not shown, because they would do nothing. The page description still says every paper has BibTeX you can copy (Decision 2026-12-04, Lucas: accepted). |
| Script off or failed | All pages | The theme follows the system setting. The theme button is not shown. `[ASSUMPTION]` |
| Type with no records | Publications | That type gets no chip, so no chip ever empties the list and there is no empty-list state. |
| No courses this term | Home | The term label and rows are replaced by "No courses this term." in a dashed box. The "All courses" link stays. |
| No courses this semester | Courses | The current-semester heading and group are left out. Every course is listed under "Previous courses", and no Canvas link is shown. `[ASSUMPTION: leaving the group out, with no empty note.]` |
| Record missing venue, pages, DOI, arXiv, project link, or abstract | Home, Publications | That line or link is left out. No placeholder and no "n/a". |
| Long title or many authors | Home, Publications | Text wraps. Nothing is cut short and no author list is shortened to "et al." `[ASSUMPTION: no shortening.]` |
| Copy succeeded | Home, Publications | Label reads "Copied", then returns. The change is announced to assistive technology. |
| Copy blocked by the browser | Home, Publications | Label reads "Copy failed", and the entry's BibTeX opens beneath it as selectable text so it can be copied by hand, set in `mono-data` on a `surface` box with a `rule` border. `[ASSUMPTION]` |
| Canvas link opened by someone not enrolled | Home, Courses | Canvas shows its own sign-in or access message. The site does nothing; the Courses page head already says the links are for the current term. |
| Old per-paper address | `/publications/<slug>/` | Redirects to the paper's entry, which is scrolled into view. Every page load starts with "All" selected, so the entry is never hidden. |
| Old per-paper address whose paper was merged as a duplicate | `/publications/<slug>/` | Redirects to the entry that survived the merge. `[ASSUMPTION]` |
| Dead address | Anywhere else | The not-found page. |
| Photo fails to load | Home | The alt text "Portrait of Lucas Layman" shows in the photo's box; the panel keeps its layout. |
| Course with no screenshots | Courses | The strip and its label are left out. |

Loading, offline, error, and permission states beyond these do not apply: nothing is fetched after the page loads.

## Interaction Primitives

- **Links and buttons only.** Every action is a native link, button, or disclosure. There is no text input.
- **Keyboard.** Tab order follows reading order. Enter follows links and presses buttons; Space presses buttons and opens disclosures. There are no keyboard shortcuts.
- **Hover.** Changes color or border only. Nothing is revealed on hover alone.
- **Banned.** Single-key shortcuts, hover-only content, infinite scroll, pagination of the publication list, modals, carousels, autoplaying anything, and animation beyond hover and focus changes.

## Accessibility Floor

WCAG 2.2 AA on every page. Contrast figures are in `DESIGN.md`, Colors.

- One H1 per page; heading levels in order with none skipped, as listed in the [page plan](website-design-academic-homepage.md#findability-and-page-metadata).
- Landmarks: one `header`, one `nav` labelled "Site", one `main`, one `footer`. The profile panel is an `aside` labelled "Profile summary".
- A skip link to the main content is the first focusable element on every page. It is hidden until focused, then appears at the top left styled as a button. `[ASSUMPTION: not in the mockups; the top bar has up to six stops before the content.]`
- Every link's accessible name says where it goes. Repeated links (DOI, arXiv, Google Scholar, Canvas, Copy BibTeX) include the paper title or course.
- Text links are underlined; nothing is identified by color alone. The current semester is named by its group heading, not by color.
- Focus is always visible: a 2px accent outline offset by 2px.
- Targets are at least 44px tall below 760px and at least 24px above it.
- Pages reflow at 320px wide with no horizontal scrolling and remain usable at 200% text size.
- Filter results and copy feedback are announced without moving focus.
- The portrait has the alt text "Portrait of Lucas Layman". The initials mark is decorative and hidden from assistive technology.
- `prefers-reduced-motion` is honored. Both themes meet the same contrast floor.
- The page language is set to English.

## Responsive & Platform

| Width | Behavior |
|---|---|
| 760px and wider | Content capped at 1100px with 32px margins. Hero in two columns. Each home section has a 200px label column beside its content. Publication and course entries have a fixed mono column (year or code) on the left. Screenshot strip three across. Project cards, in phase 2, three across. |
| Below 760px | 20px margins. Everything in one column: the profile panel drops below the contact buttons; section labels sit above their content; year and code sit above the entry's title. Top-bar links wrap to a second line. Screenshot strip two across. Project cards, in phase 2, stack. Buttons, chips, links, and the abstract toggle are at least 44px tall. |
| 320px | Still no horizontal scrolling. Home course rows keep code, title, and Canvas link on one line, with the title wrapping. |

The site is a responsive website for current browsers, with no app shell and no install prompt. It prints as plain text in the light theme. `[ASSUMPTION: print.]`

## Key Flows

### Flow 1 — A student needs office hours and the course page

1. A student in CSC 450 searches for Lucas's name on a phone between classes and opens the home page.
2. The label line and name confirm the right person. The profile panel, directly below the contact buttons at this width, shows office hours and the room, CG 2045.
3. They scroll once to "Courses this term" and see their course code.
4. **Climax:** they tap "Canvas" on that row and land in the course.

Failure: the term has no courses. The section shows "No courses this term." and the "All courses" link, which leads to the full record.

### Flow 2 — A researcher wants to cite a paper

1. A researcher follows a link to `/publications/`, or to an old per-paper address.
2. They press the Conference or Journal chip, or use the browser's find to look for a co-author's name. The status line reports the count.
3. They find the entry and open its abstract to check it is the right paper.
4. **Climax:** they press "Copy BibTeX", the label reads "Copied", and they paste the record into their bibliography.

Failures: a blocked clipboard shows "Copy failed" and the record as selectable text. An old per-paper address redirects straight to the paper's entry, so the researcher skips step 2.

### Flow 3 — A prospective student or funder sizes up the work

1. A visitor who does not know Lucas arrives at the home page from a search.
2. The research sentence says what he studies; the profile panel says where, and in what roles.
3. They read the three selected publications and follow "All N publications" for the full record, or "All courses" to see what he teaches.
4. **Climax:** they return to the top and press "Email".

Failure: no mail program is set up, so the Email button does nothing visible. The address is printed in the profile panel, so they copy it from there.

## Where the mockups are not the contract

The approved mockups fix composition and appearance. These parts of them are scaffolding and are not to be built:

| In the mockups | In the built site |
|---|---|
| A toolbar for viewport, content state, and theme above each page | Does not exist |
| The publication list is drawn by script from eight sample entries | All entries are in the page's HTML; the chips only hide entries |
| Status text "Showing 8 of 8 sample entries. The full list has 73." | "Showing N of M." |
| A search field above the chips, the empty-search box with "Clear search", and the status "No publications match." | Not built. Visitors use the browser's own find (Lucas, 2026-12-04). |
| Copy BibTeX builds a record from the sample fields | Copies the entry's own record from `publications.bib` |
| Link targets are placeholders such as `#email` and `#canvas-450` | Real targets from site data |
| Every record's `url` is labelled "Project site" | Labelled by where it goes; see [Publication record to entry](#publication-record-to-entry) |
| Venues are shortened by hand ("Proc. 2025 ACM Southeast Conference") | Printed as the record has them |
| One list of courses, each with the terms it was taught after a "Taught" label | Two groups under their own headings, current semester first and "Previous courses" below. No term tags and no per-term listing. |
| The Courses page head says "with the catalogue description and the terms for each" | "with the catalogue description for each" |
| The home link reads "All courses and past terms" | "All courses" |
| Four selected publications on the home page | Three, as listed in the page plan |
| The profile panel has no Email row, and its Office row is the mailing address alone | An Email row with the address; Office leads with the room, CG 2045 |
| "All 73 publications", "All 73", chip counts typed in | Computed when the site builds |
| The theme is held by the toolbar and forgotten on reload | Follows the system; a visitor's choice is remembered |
| The breakpoint is a container query on the mockup frame | A breakpoint on the page at the same width, 760px |
| The year on the copyright line and the term label are typed in | Come from site data |
| The screenshot strip shows three empty slots labelled "Student projects (future)" | Hidden until a course has images |
| A Projects link in the top bar, and a Selected projects section with three stand-in cards on the home page | Left out in phase 1 |
