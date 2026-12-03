---
title: "Design Direction — Lucas Layman academic homepage"
template: design-direction
version: 1.0.0
category: ux-strategy
status: final
created: "2026-12-03"
updated: "2026-12-03"
sources:
  - https://www.gedasbertasius.com/
  - https://svi-bench.github.io/
  - https://clairelegoues.com/
  - https://nsat.ai/
  - data/authors/me.yaml
  - content/_index.md
  - publications.bib
  - AGENTS.md
  - https://catalogue.uncw.edu/ (2026-2027 Undergraduate Catalogue; CSC 450, SENG 458, SENG 495)
  - https://uncw.edu/about/university-administration/administrative-units/university-relations/support/services/marketing-branding.html
---

# Design Direction — Lucas Layman academic homepage

## Table of Contents

- [Context and audience](#context-and-audience) — what is being styled, for whom, hard constraints
- [Comp and inspiration dissection](#comp-and-inspiration-dissection) — the four reference sites, observed facts, take/reject
- [Taste dials and anti-patterns](#taste-dials-and-anti-patterns) — density, layout, motion, surface, do-not-do list
- [Visual explorations](#visual-explorations) — three rounds of mockups, what won or lost, the approved pages
- [Token foundation](#token-foundation) — colors, type, radius; links `DESIGN.md`
- [Open questions](#open-questions) — content and data questions that affect the design

## Context and audience

**What is being styled.** A new personal academic homepage for Lucas Layman (Associate Professor, Dept. of Computer Science, UNCW; Software Engineering Program Coordinator). It is a public profile. It replaces the current Hugo + HugoBlox `academic-cv` site in this repository.

**Hard constraints (from Lucas).**

- No HugoBlox and no CMS of any kind. A custom-built static site.
- Deployed on GitHub Pages.
- `publications.bib`, exported from another tool, stays the single source of truth for publications. The design may only show what that file can supply.
- WCAG 2.2 AA (repository policy in `AGENTS.md`).
- No inherited brand kit or UI library. The accent is UNCW's brand teal, at Lucas's request; nothing else is taken from the university's identity.

**Audiences, in priority order.** Students and other researchers first; the general public and potential funders second.

**Content phases.** Phase 1: general information, publications, courses. Phase 2: projects (Lucas is still gathering the material).

**Intended impression.** Modern, simple, and competent: it should look like a software engineer built it.

**What the data can support** (measured from `publications.bib`, 73 entries, 2003–2025):

| Field | Entries that have it | Design consequence |
|---|---|---|
| title, author, year | 73 | Always shown |
| venue (`booktitle` or `journal`) | 60 | Venue line is optional per entry |
| DOI | 44 | DOI link is optional per entry |
| abstract | 34 | Abstract expand is optional; most 2019+ entries have none |
| keywords | 57 | Topic filter is possible but uneven |
| URL | 14 | Secondary link, optional |
| arXiv | 2 | Too rare to be a column |

There is one profile photo, no per-paper thumbnails, and no news feed. Entry types: 43 conference papers, 14 journal articles, 11 `misc` (software and other), 5 others.

## Comp and inspiration dissection

Lucas offered four references. Observed facts come from each site's HTML and CSS. The last two columns record what the approved design kept and left out.

| Source | Observed | Carried into Bench | Left out | Why |
|---|---|---|---|---|
| [SVI-Bench](https://svi-bench.github.io/) (single React page; read from source, not seen rendered) | Near-black background (`#0a0a0c`), zinc grays, red signal accent (`#c0392b`). IBM Plex Sans, Mono and Serif. Many 9–11px labels with 0.1–0.2em letter-spacing. Radii of 2–4px, hairline borders, no shadows. Content max-width 1100px. Small pulse and fade animations. | Mono uppercase labels, hairline rules, tight corners, one signal color, IBM Plex, the 1100px width. | Text under 12px; red on black as text (about 3.6:1, below AA); animation. | Lucas liked this lineage best. Several of its choices fail AA as they stand, so they were adjusted. |
| [Gedas Bertasius](https://www.gedasbertasius.com/) (Wix) | White background, warm brown accent (`#60371B`), bold Work Sans headings over serif body (Forum, EB Garamond). Ten-item top nav. Home page stacks bio, six research-topic blocks with thumbnails, news cards, selected publications with bracketed text links, sponsor logos, contact form. | Plain text links per paper; "selected" publications on the home page. | Ten nav items, thumbnails, news cards, contact form. | Most of its visual weight needs images and news that this site's data does not have. |
| [Claire Le Goues](https://clairelegoues.com/) (Jekyll) | Warm paper background (`#FBF9F4`), crimson accent (`#B0152E`), Source Serif 4 headings with Inter body. Sticky identity sidebar (photo, address, links) beside a text-first bio. Five-item top nav. Light/dark toggle. Max-width 1280px. | Short nav; light and dark themes. | Identity sidebar, serif type, warm paper. | Lucas said this is similar to his previous site, the look he is leaving. |
| [NSAT Systems](https://nsat.ai/) (Tailwind marketing site) | White with navy (`hsl(210 47% 11%)`), cyan primary (`hsl(189 100% 39%)`), orange accent. Satoshi geometric sans. 8px radii, soft shadows. Hero with headline and two buttons, numbered step cards (01, 02, 03), "who it's for" audience list, partner logos. | Nothing. | Everything. | Lucas did "not like at all" the direction built on it. |

Lucas described his previous site as looking like "the Begel one". `[ASSUMPTION: Andrew Begel's homepage; no link was given.]`

## Taste dials and anti-patterns

Read off Bench. Lucas approved round 3 as a whole; he did not confirm the dials one by one. The `.working/` files for round 3 still show the amber accent and the earlier footer; `mockups/` holds the final version.

| Dial | Position |
|---|---|
| Visual density | 4 of 5. Compact rows and small mono labels, with generous space between sections. |
| Layout variance | Symmetric grid. A fixed label column on the left, content on the right. |
| Motion intensity | Still. Hover and focus changes only. |
| Surface temperature | Cool neutral. Near-black in dark, off-white in light. |
| Border vs. shadow | Hairline borders and 3px corners. No shadows. |

**Do not do.**

- No publication metrics charts or bar strips (Lucas, round 1).
- No marketing patterns: headline slogans, audience-routing cards, stat bands, pill buttons (Lucas rejected Launchpad).
- No full lists on the home page. The home page carries critical information and a sample of publications and projects; details and full lists live on their own pages (Lucas, round 1).
- No identity-sidebar scholar layout; it reads as the previous site.
- No middle-dot separators between items. Use commas, a slash, or separate elements (Lucas, round 2).
- No decorative status indicators. The green dot and "In session" label carried no meaning (Lucas, round 2).
- No text under 12px, and no accent color used as text below 4.5:1.
- No per-paper thumbnails or news cards; the data cannot fill them.
- No "built from publications.bib" line in the footer (Lucas, after round 3).

## Visual explorations

All mockups use real content from `data/authors/me.yaml` and eight real entries from `publications.bib`. Fonts are local files, so nothing loads from the network. Each page has a toolbar for desktop or mobile width, typical or edge-case content, and light or dark theme.

**Approved pages (round 3), kept in `mockups/`** with the stylesheet, scripts, and fonts they load. If a mockup and `DESIGN.md` disagree, `DESIGN.md` wins.

| Page | Holds |
|---|---|
| [Home](mockups/bench-3-home.html) | Name, one-sentence research summary, contact buttons; profile panel with photo, office hours (Tuesday, 8:30 to 11:30), role, department, office, and "Chief Technology Officer, NSAT Systems"; this term's courses with Canvas links; four selected publications; three selected projects. Each sample links to its full page. |
| [Publications](mockups/bench-3-publications.html) | Search, type filters with counts, the full list newest first, Copy BibTeX on every entry, a link to download the `.bib` file. |
| [Courses](mockups/bench-3-courses.html) | One entry per course: catalogue description, credit hours and prerequisites, terms taught, a Canvas link only for the current term, and a reserved slot for student-project screenshots. |

```mermaid
flowchart LR
  R1["Round 1: three directions<br>A Bench, B Folio, C Launchpad"] -->|"Bench chosen; C rejected;<br>B is the old look; bar strip cut"| R2["Round 2: Bench<br>short home + Publications page"]
  R2 -->|"dot separators, status dots,<br>'In session' cut; office hours,<br>NSAT role, system theme added"| R3["Round 3: Bench<br>home + Publications + Courses"]
  R3 -->|"approved; accent changed to UNCW teal;<br>'built from' footer cut"| D["DESIGN.md and mockups/"]
```

| Round | Files in `.working/` | What Lucas decided |
|---|---|---|
| 1 | [comparison page](.working/directions-1.html): [A Bench](.working/direction-bench.html), [B Folio](.working/direction-folio.html), [C Launchpad](.working/direction-launchpad.html) | Bench best overall. Launchpad: "do not like at all". Folio resembles the previous site. Cut the publications-per-year bars. Make the home page short and move full lists to their own pages. |
| 2 | [home](.working/bench-2-home.html), [publications](.working/bench-2-publications.html) | Structure stands. Cut dot separators, the green dots, and "In session". Theme follows the system setting, with a toggle. Add office hours and the NSAT role to the home page. Courses page: past courses and terms, catalogue descriptions, Canvas links only for the current term, possibly student-project screenshots later. |
| 3 | [home](.working/bench-3-home.html), [publications](.working/bench-3-publications.html), [courses](.working/bench-3-courses.html) | "I like the current design." Approved as a whole. |
| After 3 | The approved pages in `mockups/` | Accent: teal, "like UNCW teal". Courses layout: one entry per course, confirmed. Fonts: served from the site, confirmed. Footer: no "built from" line. Supplied his office hours and NSAT title. No HTML summary of this record. |

Ideas from the mockups that survived into the approved pages: Copy BibTeX on every entry, and an abstract toggle only where the record has an abstract. Ideas that were cut: the publications-per-year bars, audience-routing cards, a slogan headline, the footer line "Built from publications.bib, 73 entries, updated <date>", and a "/" key that jumped to search (a single-key shortcut needs an off switch to meet WCAG 2.1.4, and it was not worth one).

**Scripted checks.** Every page in every round was checked at desktop (1280px) and mobile (390px), in typical and edge-case content: no horizontal overflow, and no interactive target under 24px on desktop or 44px on mobile. The three approved pages were also checked at 320px wide, the WCAG reflow width, with no overflow. Color pairs were computed for both themes; the figures for the approved palette are in `DESIGN.md`. The edge-case view shows a term with no courses and a search with no results.

**Real content in the approved pages.** Office hours and the NSAT title are as Lucas gave them. The three course descriptions, credit hours, and prerequisites are from UNCW's 2026-2027 Undergraduate Catalogue.

**Stand-in content in the approved pages.** These are placeholders, not decisions: the past terms on the Courses page, the term label "Spring 2026", the choice of four "selected" publications, and the three project blurbs.

## Token foundation

The approved system is in [DESIGN.md](DESIGN.md), named Bench.

| Area | Summary |
|---|---|
| Color | Eight roles, each with a dark and a light value: `bg`, `surface`, `rule`, `ink`, `ink-mute`, `accent`, `on-accent`, `control`. Accent is UNCW teal: `#007680` in light (the university's current brand value), `#4DCAD6` in dark. |
| Type | IBM Plex Sans for reading; IBM Plex Mono for labels, data, and links. Nothing under 12px. |
| Shape and depth | One radius, 3px. Flat: two tones and 1px borders, no shadows. |
| Layout | 1100px content width; a 200px label column beside each home-page section; one column below 760px. |
| Theme | Follows the visitor's system setting; a button in the top bar switches it. |
| Accessibility | Every text pair is at least 4.97:1 and every control boundary at least 3.6:1 (WCAG 2.2 AA needs 4.5:1 and 3:1). Links are underlined. Focus is a 2px accent outline. |

Amber, red, and blue accents were also offered in rounds 2 and 3. Lucas chose teal, "like UNCW teal", after round 3.

`DESIGN.md` is ready for a `website-design` pass (page-by-page plan, slugs, metadata) or for the build.

## Open questions

Content Lucas still owes (owner: Lucas; needed before the home and Courses pages go live):

- Teaching history: which courses in which terms. Lucas will supply it later. Any course on that list beyond the three already shown needs its catalogue description looked up the same way.
- Which term counts as current. The existing profile lists "Spring 2026" and this record was written on 2026-12-03.
- Which publications are "selected" for the home page. Lucas will identify them later.

Build questions (owner: the architecture pass; revisit when the stack is chosen):

- **Marking selected publications.** `publications.bib` is the only source, so the selection needs a marker the export survives: a keyword in the entry, or a short list of keys kept beside the file.
- **Course data.** The Courses page needs a small hand-kept data file: code, title, catalogue description, terms taught, and the current term's Canvas link.
- **Bibliography clean-up at build time.** The HFES 2023 paper appears twice (`Layman2023` and `doi:10.1177/21695067231192573`), two 2020 papers share one DOI, and 16 entries are not conference or journal papers. The site should merge duplicates and group by type when it builds; `publications.bib` itself is not edited.

Design work not yet done:

- **Projects page.** Not drawn; Lucas is still gathering the material (phase 2). The home page shows three project cards as a sample.
- **CV.** The top bar links to a PDF; no page was designed.
