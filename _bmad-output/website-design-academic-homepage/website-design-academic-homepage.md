---
title: "Website Design — Lucas Layman academic homepage"
template: website-design
version: 1.0.0
category: ux-website
status: final
created: "2026-12-03"
updated: "2026-12-03"
# Paths that start with ../ are relative to this file; the others are from the repository root.
sources:
  - ../design-direction-academic-homepage/design-direction-academic-homepage.md
  - ../design-direction-academic-homepage/DESIGN.md
  - ../design-direction-academic-homepage/mockups/bench-3-home.html
  - ../design-direction-academic-homepage/mockups/bench-3-publications.html
  - ../design-direction-academic-homepage/mockups/bench-3-courses.html
  - ../design-direction-academic-homepage/mockups/bench-3.css
  - ../design-direction-academic-homepage/mockups/bench-3.js
  - ../design-direction-academic-homepage/mockups/shared.js
  - ../design-direction-academic-homepage/mockups/fonts/fonts.css
  - data/authors/me.yaml
  - config/_default/params.yaml
  - config/_default/menus.yaml
  - content/publications/
  - publications.bib
  - static/uploads/resume.pdf
  - static/glu-life-quiz/
  - AGENTS.md
---

# Website Design — Lucas Layman academic homepage

This is the page plan for the new site: which pages exist, what each one is for, the order of its sections, its address, and its headings and metadata. The look is already decided in [DESIGN.md](../design-direction-academic-homepage/DESIGN.md) (the Bench system) and is not repeated here. How each page behaves, including its empty and failure states, is in [EXPERIENCE.md](EXPERIENCE.md).

The plan does not choose a build stack. The [design direction](../design-direction-academic-homepage/design-direction-academic-homepage.md#context-and-audience) rules out HugoBlox and any CMS and leaves the rest to the architecture pass.

## Table of Contents

- [Site goal and audience awareness](#site-goal-and-audience-awareness) — who arrives, what they already know, what they came to do
- [Narrative and Golden Circle](#narrative-and-golden-circle) — the order the home page tells its story in, proof, primary action
- [Sitemap and page choreography](#sitemap-and-page-choreography) — page inventory, phases, existing addresses that must survive, top-bar links
- [Copy voice and conversion](#copy-voice-and-conversion) — the job of each block, wording rules, what the site never asks for
- [Findability and page metadata](#findability-and-page-metadata) — slugs, headings, titles, descriptions, deep links, what goes to the architecture pass
- [Visual system and responsive rules](#visual-system-and-responsive-rules) — inherits Bench; breakpoint, fonts, theme, accessibility standard
- [Mockups and visual references](#mockups-and-visual-references) — the three approved pages, what in them is not the contract, what is not drawn
- [Open questions](#open-questions) — decisions and content still owed, with owners

## Site goal and audience awareness

The site is a public profile. It sells nothing and collects nothing. It succeeds when a visitor finds what they came for on the page they landed on, or one link away, and can reach Lucas.

Audiences are in the priority order set in the [design direction](../design-direction-academic-homepage/design-direction-academic-homepage.md#context-and-audience). The "already knows" and "arrives from" columns are inferred. `[ASSUMPTION: the awareness reading and entry points below, and putting students ahead of researchers within the first tier; Lucas has not confirmed them.]`

| Visitor | Already knows | Arrives from | Came to | Answered by |
|---|---|---|---|---|
| Current student | Lucas and the course | Canvas, the syllabus, a search for his name | Find office hours, the office, the course's Canvas page, or his email | Home: profile panel, Courses this term, Email button |
| Prospective student (capstone, research, advising) | The department, not the person | UNCW department pages, a search | See what he teaches and studies, then write to him | Home: research sentence, selected publications; Courses page |
| Researcher | The paper or the name | Google Scholar, a citation, a search for a paper title | Get the paper's DOI or preprint, or cite it | Publications page: type chips, links, Copy BibTeX |
| General public, potential funders | Little or nothing | A search, LinkedIn, NSAT Systems | Learn who he is and whether the record is credible | Home: research sentence, profile panel, selected publications |

**Primary action.** Email, the one filled button on the home page, opening a message to `laymanl@uncw.edu` (address from Lucas, 2026-12-03). Every other link is a secondary route to a profile elsewhere or to a full list. `[ASSUMPTION: Email is the single primary action for every visitor, as the approved home mockup draws it; Lucas gave the address but did not say so in words.]`

**Inherited constraints.** WCAG 2.2 AA (repository policy), no brand kit beyond the UNCW teal accent, and only what `publications.bib` can supply. There is no trigger map.

## Narrative and Golden Circle

The template's why, how, what arc is built for persuasion, and the approved direction bans persuasion patterns (slogans, audience cards, stat bands). The arc is kept as an ordering rule only, and every string comes from the approved mockups.

| Step | Question it answers | Home-page block | Content |
|---|---|---|---|
| Why | Who is this and what does he work on? | Hero, left | Label line (title and university), the name, the one-sentence research summary |
| What | How do I reach him? | Hero, left and right | Contact buttons; profile panel with photo, office hours, role, department, office, email address, other affiliation |
| How | What is the evidence? | Sections 01 and 02 | Courses this term and three selected publications, each ending in a link to its full list. Selected projects joins as section 03 in phase 2. |

"What" sits beside "why" above the fold, not at the end, because the first-priority visitor is a student who already knows Lucas and needs logistics.

**Above the fold.** Label line, name, research sentence, contact buttons, profile panel. Nothing else.

**Proof.** No testimonials, logos, or counts presented as achievements. Credibility comes from four plain facts: the role and university, the publication record with working DOI links, the courses taught, and the NSAT Systems role.

**Questions a visitor might stall on, and where the page answers them.**

| Question | Answer on the page |
|---|---|
| Is this current? | The term label above the course rows |
| Can I get the paper? | DOI, arXiv, and project links, shown only where the record has them |
| Can I cite it? | Copy BibTeX on every entry |
| Can I meet him? | Office hours and the office, CG 2045, in the profile panel |

**Primary and secondary actions.** Primary: Email. Secondary, in mockup order: Google Scholar, GitHub, ORCID, LinkedIn, CV (PDF). Each home section ends with one "more" link to its full page.

## Sitemap and page choreography

### Page inventory

| Page | Address | Phase | Purpose | Reached from | Next step it offers |
|---|---|---|---|---|---|
| Home | `/` | 1 | Identity, contact, and a short sample of courses and publications; projects join in phase 2 | Search, UNCW pages, Canvas, the brand link on every page | Email; the full Publications and Courses pages |
| Publications | `/publications/` | 1 | The full list, filterable by type, with a citation for every entry | Top bar; home "All publications" link; Google Scholar; old per-paper addresses | DOI, arXiv, project site, Copy BibTeX |
| Courses | `/courses/` | 1 | Every course taught, with its catalogue description; this semester's courses in their own group at the top | Top bar; home "All courses" link | Canvas, for the current term only |
| Projects | `/projects/` | 2 | Full project list | Nothing in phase 1. In phase 2: top bar and the home "All projects" link | Not designed yet |
| CV | `/uploads/resume.pdf` | 1 | The CV as a PDF; a file, not a page | Top bar "CV"; home "CV (PDF)" button | None |
| Not found | `/404.html` | 1 | Catch a dead address and route to the three pages | Any broken link | Home, Publications, Courses |

The CV links use the existing `/uploads/resume.pdf` for now (Lucas, 2026-12-03).
`[ASSUMPTION: a not-found page is in scope; it was not drawn.]`
Decision (2026-12-03, Lucas): no `publications.bib` download. The page has no download link and the site does not serve `/publications.bib`; Copy BibTeX on each entry is the citation path.
Decision (2026-12-04, Lucas): no search field on the Publications page. Visitors use the browser's own find, and the site has no text input. The type chips are the only filter.

### Addresses that already exist

| Address | Today | Plan |
|---|---|---|
| `/` | Home | Kept |
| `/publications/` | Publication list | Kept, same address |
| `/publications/<slug>/` (73 pages, such as `/publications/layman-2025/`) | One page per paper | Each redirects to its own entry on `/publications/` (Lucas, 2026-12-03). No per-paper pages are built. |
| `/uploads/resume.pdf` | CV file | Kept, same address |
| `/glu-life-quiz/*` (57 image files) | Images that pages outside this site link to | Kept byte-for-byte at the same addresses (repository policy) |
| `/authors/…`, `/tags/…`, `/publication_types/…`, `/index.xml` | Listing pages and a feed that HugoBlox generates | Retired; they fall to the not-found page (Lucas, 2026-12-03). The list comes from the local build output, not from checking the live site. |

### Phase 1 content

From Lucas, 2026-12-03.

**Current term.** Fall 2026. Courses this term: SENG 401, SENG 458, SENG 459.

**Courses taught.** Eleven courses in two groups (Lucas, 2026-12-03). The current semester's courses come first, under their own heading. The rest follow under "Previous courses", SENG in numeric order and then CSC in numeric order. A course appears in one group only. Past terms are not listed for any course. The two cross-listed courses are shown as SENG only: SENG 315 and SENG 351.

| Group | Order | Course |
|---|---|---|
| Fall 2026 | 1 | SENG 401 |
| Fall 2026 | 2 | SENG 458, Software Practicum I |
| Fall 2026 | 3 | SENG 459 |
| Previous courses | 4 | SENG 201 |
| Previous courses | 5 | SENG 315 |
| Previous courses | 6 | SENG 351 |
| Previous courses | 7 | SENG 495, Seminar in Software Engineering |
| Previous courses | 8 | CSC 231 |
| Previous courses | 9 | CSC 242 |
| Previous courses | 10 | CSC 450, Software Engineering |
| Previous courses | 11 | CSC 550 |

Titles are shown only where an approved mockup already carries one; the rest come from the catalogue with the descriptions.

`[ASSUMPTION: the first group's heading reads "Fall 2026 courses", and courses within it follow the same SENG-then-CSC order.]`

**Selected publications.** Three, newest first on the home page:

| Year | Title | Record in `publications.bib` |
|---|---|---|
| 2023 | A Controlled Experiment on the Impact of Intrusion Detection False Alarm Rate on Analyst Performance | `Layman2023`, duplicated as `doi:10.1177/21695067231192573` |
| 2020 | Toward Predicting Success and Failure in CS2: A Mixed-Method Analysis | `Layman2020` |
| 2016 | Topic Modeling of NASA Space System Problem Reports: Research in Practice | `Layman2016a`, duplicated as `Layman2016` |

### Top bar

Phase 1 shows Publications, Courses, CV, and the theme button. The approved mockups also show Projects; that link is hidden until the Projects page exists (Lucas, 2026-12-03).

The home page's Selected projects section and its "All projects" link are held for phase 2 as well. `[ASSUMPTION: "hide for now" covers the section and its stand-in blurbs, not only the links.]`

### Choreography

Section-by-section order for each page is in [EXPERIENCE.md, Page Choreography](EXPERIENCE.md#page-choreography). Summary:

```mermaid
flowchart LR
  H["Home /<br>hero, courses this term,<br>selected publications"]
  P["Publications /publications/<br>type filters,<br>full list"]
  C["Courses /courses/<br>one entry per course,<br>Canvas for current term"]
  V["CV<br>/uploads/resume.pdf"]
  H -->|"All publications"| P
  H -->|"All courses"| C
  O["Old per-paper addresses<br>/publications/slug/"] -->|"redirect to the entry"| P
  H -->|"CV (PDF)"| V
  P -->|"Home crumb"| H
  C -->|"Home crumb"| H
```

The top bar links every page to every other page; the diagram shows only the in-page links and the redirect. Projects joins in phase 2.

## Copy voice and conversion

### The job of each block

`[ASSUMPTION: these purpose statements are written from the approved mockups; Lucas has not reviewed them one by one.]`

| Page | Block | Job |
|---|---|---|
| Home | Label line, name, research sentence | Tell a first-time visitor who this is and what he studies, so they know in one sentence whether they are in the right place |
| Home | Contact buttons | Let any visitor write to Lucas or open his profile elsewhere without scrolling |
| Home | Profile panel | Give a current student office hours, the room, and the email address at a glance |
| Home | Courses this term | Send an enrolled student to the right Canvas page in one step |
| Home | Selected publications | Show a prospective student or funder recent work, and give a researcher a citation on the spot |
| Home | Selected projects (phase 2) | Show a non-specialist what the research produces |
| Publications | Page head | Tell a researcher how much is here and what each entry offers before they look through the list |
| Publications | Type chips | Let a researcher narrow the list to one kind of work; the browser's own find covers titles, co-authors, venues, and years |
| Publications | Entry | Give a researcher everything needed to read and cite the paper without leaving the list |
| Courses | Page head | Tell a student this is every course Lucas has taught and that Canvas links exist only for the current term |
| Courses | Course entry | Tell a prospective student what the course covers and what it requires |

### Wording rules

The site states facts in Lucas's first person where a sentence is needed, and in labels everywhere else. Strings below are from the approved mockups.

| Do | Don't |
|---|---|
| "I research human factors in software engineering and computer security, with forays into machine learning and analytics." | A slogan or tagline above the name |
| "All 73 publications", "All courses" | "View more", "Learn more", "Click here" |
| "Open in Canvas", with the course and term in the link's accessible name | A bare "Link" or a raw address |
| "Tuesday, 8:30 to 11:30" | "In session", a colored dot, or any status with no fact behind it |
| "No courses this term." | "Nothing to see here yet!" |
| Commas, a slash, or separate elements between items | Middle-dot separators |

- Sentence case for headings and buttons. Uppercase appears only where the `label` style applies it.
- No exclamation marks and no emoji.
- A link names its destination. Links that repeat in a list ("DOI", "Canvas", "Copy BibTeX") carry the paper title or course in their accessible name, as the mockups do.
- Counts and years in copy ("73 entries from 2003 to 2025") are computed from the data when the site builds, never typed by hand.

### Forms and conversion

The site has no forms, signup, newsletter, or contact form. There is no text input at all: the Publications page filters by type chip and has no search field (Lucas, 2026-12-04). Contact is a `mailto:` link. The template's lead-capture and submission-feedback items do not apply. Filter and copy feedback are in [EXPERIENCE.md, State Patterns](EXPERIENCE.md#state-patterns).

## Findability and page metadata

Titles and descriptions are proposals for Lucas to edit. `[ASSUMPTION: all title and description wording below.]` The home description reuses the sentence the live site already publishes.

| Page | Address | Visitor is looking for | H1 | H2s | H3s |
|---|---|---|---|---|---|
| Home | `/` | "Lucas Layman", "Layman UNCW", his office hours or email | Lucas Layman | Courses this term; Selected publications. Phase 2 adds Selected projects. | Each selected publication's title. Phase 2 adds each project's title. |
| Publications | `/publications/` | A paper by title, a co-author, "Layman publications" | Publications | Each entry's title | None |
| Courses | `/courses/` | "CSC 450 UNCW", "Layman courses" | Courses | Fall 2026 courses; Previous courses | Each course, code and title together |
| Not found | `/404.html` | A retired or mistyped address | Page not found | None | None |

| Page | Title | Meta description |
|---|---|---|
| Home | Lucas Layman, Associate Professor of Computer Science, UNC Wilmington | Lucas Layman is an Associate Professor in the Department of Computer Science at the University of North Carolina Wilmington. He researches human factors in software engineering and computer security. |
| Publications | Publications, Lucas Layman | Papers, articles, and software by Lucas Layman, with a link to each paper where one exists and BibTeX for every entry. |
| Courses | Courses, Lucas Layman | Courses Lucas Layman teaches and has taught at UNC Wilmington, with the catalogue description for each. |
| Not found | Page not found, Lucas Layman | None; the page is not indexed |

**Deep links.**

- Every publication entry carries its BibTeX key as its anchor, so `/publications/#Layman2023` opens the list at that entry. The 73 old per-paper addresses redirect to these anchors. Keys are used as written; two contain punctuation (`doi:10.1177/21695067231192573`, `WilliamsL.LaymanandW.Krebs2004`), so any script that looks an entry up by its key must escape it. `[ASSUMPTION: the BibTeX key as the anchor's form; the redirect itself is decided.]`
- Every course entry carries its code as its anchor, such as `/courses/#csc-450`. `[ASSUMPTION]`

**One change from the mockup.** On the Courses page the mockup's heading is the title alone ("Software Engineering") with the code beside it. The plan puts code and title in the same heading ("CSC 450 Software Engineering"), one level down now that the two group headings sit above the courses, so that a screen-reader heading list and a search result both name the course. The page looks the same: the code keeps its left column and its mono accent style, as [EXPERIENCE.md](EXPERIENCE.md#courses) describes. `[ASSUMPTION]`

**Social preview.** One card for the whole site: the page title, the page description, and the portrait. No per-page images exist. `[ASSUMPTION]`

**Browser-tab icon.** The initials mark from the top bar. `[ASSUMPTION]`

**Handed to the architecture pass or the build.** Canonical addresses, `sitemap.xml`, `robots.txt`, structured data for a person and for scholarly articles, the mechanism for redirecting the 73 old addresses on GitHub Pages (which has no server-side redirects), and whether Google Scholar's crawler needs anything the single list page does not give it.

## Visual system and responsive rules

The site inherits [DESIGN.md](../design-direction-academic-homepage/DESIGN.md) (Bench, status final) by link. It is the only token source; this run adds no tokens and keeps no copy. Behavior at each width is in [EXPERIENCE.md, Responsive & Platform](EXPERIENCE.md#responsive--platform).

| Area | Rule | Source |
|---|---|---|
| Breakpoint | One, at `{spacing.narrow-below}` (760px). Below it every grid becomes one column. | `DESIGN.md`, Layout & Spacing |
| Hero scale | The name runs from `{typography.display-mobile}` (40px) to `{typography.display}` (76px); page titles from 34px to 52px. | `DESIGN.md`, Typography |
| Top bar when narrow | The links wrap onto a second line. There is no menu button and no drawer. | Approved mockups |
| Target size | At least 44px tall below 760px; at least 24px above. | `DESIGN.md`; mockup checks |
| Reflow | No horizontal scrolling at 320px wide. | Design direction, scripted checks |
| Motion | Hover and focus changes only; `prefers-reduced-motion` honored. | `DESIGN.md`, Do's and Don'ts |
| Theme | Follows the system setting; a top-bar button switches it. | `DESIGN.md`, Brand & Style |
| Accessibility standard | WCAG 2.2 AA. | `AGENTS.md` |
| Fonts | Served from the site. IBM Plex Sans is one variable file covering weights 400 to 600; IBM Plex Mono needs the 400 and 500 files. | `mockups/fonts/` |

The mockup `fonts/` folder also holds Manrope, Source Sans 3, and Source Serif 4 from the rejected directions. The site ships only the two Plex families.

## Mockups and visual references

The approved mockups stay where they are and are linked, not copied. If a mockup and `DESIGN.md` disagree on appearance, `DESIGN.md` wins. If a mockup and `EXPERIENCE.md` disagree on behavior, `EXPERIENCE.md` wins.

| Mockup | Shows | Stand-in content, not decisions |
|---|---|---|
| [Home](../design-direction-academic-homepage/mockups/bench-3-home.html) | Hero with profile panel, courses this term, four selected publications, three project cards; "Edge cases" shows a term with no courses. Phase 1 leaves out the project cards and the top bar's Projects link. | The four selected publications, the three project blurbs, the term label "Spring 2026". The built page shows the three publications and the Fall 2026 courses listed under [Phase 1 content](#phase-1-content). |
| [Publications](../design-direction-academic-homepage/mockups/bench-3-publications.html) | Search, type chips with counts, the list, Copy BibTeX, abstract toggle; "Edge cases" shows a search with no results | Eight entries standing in for 73; the search field and its no-results state, which the built page leaves out |
| [Courses](../design-direction-academic-homepage/mockups/bench-3-courses.html) | One entry per course with description, requirements, term tags, Canvas link, and the screenshot strip; "Edge cases" shows no current term | The past terms, which the built page does not list; the three courses shown, of the eleven. The mockup is one list; the built page has two groups. |

All three load `bench-3.css`, `bench-3.js`, `shared.css`, `shared.js`, and `fonts/` from the same folder; the home page also loads `me.jpg`.

Parts of the mockups that are scaffolding and must not be built are listed in [EXPERIENCE.md, Where the mockups are not the contract](EXPERIENCE.md#where-the-mockups-are-not-the-contract): the toolbar, the script-rendered list, the "sample entries" status text, the placeholder link targets, the generated BibTeX, the rule that labels every record's link "Project site", and the search field with its no-results box.

**Not drawn.** The Projects page (phase 2), the not-found page, and any page for the CV.

## Open questions

**Decided on 2026-12-03 and recorded in the sections above.** Old per-paper addresses redirect; Projects links are hidden in phase 1; the Email button uses `laymanl@uncw.edu`, and the address is also printed on the home page; the office is CG 2045; the existing CV file is used for now; the old listing pages retire; publication links are labelled by destination and venues print as the record has them.

**Small and non-blocking. Owner: Lucas. Revisit when the home page is built.**

- The CV is the current file "for now". Replace `/uploads/resume.pdf` at the same address when a newer one exists.

**Carried forward from the [design direction](../design-direction-academic-homepage/design-direction-academic-homepage.md#open-questions). Needed before the home and Courses pages go live.**

The three items carried from the design direction are answered under [Phase 1 content](#phase-1-content). What they leave owed:

- Canvas addresses for SENG 401, SENG 458, and SENG 459 in Fall 2026. The three addresses in `data/authors/me.yaml` are for Spring 2026 courses.
- Titles, catalogue descriptions, credit hours, and prerequisites for the eight courses not in the mockup: SENG 201, SENG 315, SENG 351, SENG 401, SENG 459, CSC 231, CSC 242, and CSC 550 (a graduate course, so the graduate catalogue). Owner: whoever builds the Courses page, from UNCW's catalogue, as the design direction did for the first three.
- The term label comes from data Lucas keeps, never from the build date. The copyright year follows the same rule. `[ASSUMPTION: the copyright-year rule.]`

**For the architecture pass. Revisit when the stack is chosen.**

- Where profile data lives. Today the contact links, office address, and Canvas addresses are in `data/authors/me.yaml`, a HugoBlox file that will not survive the rebuild. Office hours, the NSAT Systems title, the label line, and the catalogue text exist only in the mockup HTML; the room, CG 2045, exists only in this plan. The portrait is `assets/media/authors/me.jpg`.
- How the 73 old per-paper addresses redirect on GitHub Pages. The map from old slug to BibTeX key exists today: each `content/publications/<slug>/cite.bib` holds its key, and the 73 keys match `publications.bib` one to one. Save that map as a data file before the HugoBlox content is removed.
- Order of entries within one year. `[ASSUMPTION: by month where the record has one, then by title.]`
- The three build questions already recorded in the design direction: marking selected publications, the course data file, and merging duplicate bibliography entries. Merging changes the counts, so no count is fixed in this plan. A third duplicate pair, not in the design direction's list, is the 2016 NASA topic-modeling paper: `Layman2016a` and `Layman2016`.

**Content not yet available. Owner: Lucas. Phase 2.**

- Projects page content and design, the home page's Selected projects section, and the Projects links.
- Student-project screenshots for the Courses page. The strip is hidden for a course until it has at least one image.
