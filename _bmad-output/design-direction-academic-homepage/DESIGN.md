---
name: Bench
description: Visual system for Lucas Layman's academic homepage. An instrument-panel look with mono labels, hairline rules, and one teal accent, in light and dark.
status: final
updated: "2026-12-03"
colors:
  bg-dark: '#0B0C0E'
  surface-dark: '#131518'
  rule-dark: '#2A2D33'
  ink-dark: '#F2F3F5'
  ink-mute-dark: '#A4A9B3'
  accent-dark: '#4DCAD6'
  on-accent-dark: '#0B0C0E'
  control-dark: '#6B7079'
  bg-light: '#F6F6F3'
  surface-light: '#FFFFFF'
  rule-light: '#D5D6D1'
  ink-light: '#15171A'
  ink-mute-light: '#555A63'
  accent-light: '#007680'
  on-accent-light: '#FFFFFF'
  control-light: '#7C828D'
typography:
  display:
    fontFamily: IBM Plex Sans
    fontSize: 76px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 40px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: -0.03em
  page-title:
    fontFamily: IBM Plex Sans
    fontSize: 52px
    fontWeight: '600'
    lineHeight: '1.05'
    letterSpacing: -0.025em
  page-title-mobile:
    fontFamily: IBM Plex Sans
    fontSize: 34px
    fontWeight: '600'
    lineHeight: '1.05'
    letterSpacing: -0.025em
  section-title:
    fontFamily: IBM Plex Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  lead:
    fontFamily: IBM Plex Sans
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.5'
  body:
    fontFamily: IBM Plex Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.55'
  entry-title:
    fontFamily: IBM Plex Sans
    fontSize: 17px
    fontWeight: '500'
    lineHeight: '1.4'
  meta:
    fontFamily: IBM Plex Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: '1.55'
  label:
    fontFamily: IBM Plex Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.12em
  mono-link:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: '1'
  mono-data:
    fontFamily: IBM Plex Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.7'
rounded:
  DEFAULT: 3px
spacing:
  page-max: 1100px
  margin: 32px
  margin-mobile: 20px
  section: 44px
  section-mobile: 32px
  label-column: 200px
  column-gap: 40px
  hero-gap: 56px
  row: 12px
  entry: 18px
  narrow-below: 760px
components:
  button:
    font: '{typography.mono-link}'
    border: '1px solid {colors.control-dark}'
    radius: '{rounded.DEFAULT}'
    min-height: 36px
    min-height-mobile: 44px
  button-primary:
    background: '{colors.accent-dark}'
    color: '{colors.on-accent-dark}'
  link:
    font: '{typography.mono-link}'
    color: '{colors.accent-dark}'
    decoration: underline
  label:
    font: '{typography.label}'
    color: '{colors.ink-mute-dark}'
    transform: uppercase
  profile-panel:
    background: '{colors.surface-dark}'
    border: '1px solid {colors.rule-dark}'
    radius: '{rounded.DEFAULT}'
    photo: 104px
  section:
    border-top: '1px solid {colors.rule-dark}'
    padding: '{spacing.section}'
    label-column: '{spacing.label-column}'
  entry:
    title: '{typography.entry-title}'
    year: '{typography.mono-data}'
    border-top: '1px solid {colors.rule-dark}'
    padding: '{spacing.entry}'
  tag:
    font: '{typography.label}'
    border: '1px solid {colors.rule-dark}'
  chip:
    font: '{typography.label}'
    border: '1px solid {colors.control-dark}'
    selected-background: '{colors.ink-dark}'
    selected-color: '{colors.bg-dark}'
    min-height: 40px
  search:
    background: '{colors.surface-dark}'
    border: '1px solid {colors.control-dark}'
    min-height: 40px
  card:
    background: '{colors.surface-dark}'
    border: '1px solid {colors.rule-dark}'
    radius: '{rounded.DEFAULT}'
---

# Bench

Component tokens above are written with the dark values. In light theme, swap each `-dark` reference for its `-light` twin.

## Brand & Style

The site should look like a software engineer built it: precise, quiet, and legible. The model is an instrument panel or a well-kept README. Small uppercase mono labels name things, hairline rules separate them, and a single teal accent picks out links, course codes, and section numbers. Links are identified by their underline, not by color. There are no marketing gestures and no decoration that does not carry information.

The theme follows the visitor's system setting. A text button in the top bar switches it.

## Colors

| Role | Dark | Light | Use |
|---|---|---|---|
| `bg` | `#0B0C0E` | `#F6F6F3` | Page background |
| `surface` | `#131518` | `#FFFFFF` | Profile panel, project cards, search field |
| `rule` | `#2A2D33` | `#D5D6D1` | Hairlines between rows and sections; panel and card borders |
| `ink` | `#F2F3F5` | `#15171A` | Body text and headings |
| `ink-mute` | `#A4A9B3` | `#555A63` | Labels, venues, descriptions, footer |
| `accent` | `#4DCAD6` | `#007680` | Links, course codes, section numbers, primary button fill, focus ring |
| `on-accent` | `#0B0C0E` | `#FFFFFF` | Text on the primary button |
| `control` | `#6B7079` | `#7C828D` | Borders of buttons, chips, and inputs |

The accent is UNCW teal, at Lucas's request. Light theme uses the university's current brand teal, `#007680`. Dark theme uses a lighter tint of the same hue, `#4DCAD6`, because the brand value is only about 3.6:1 on the near-black background. It is never used for body text or large fills other than the one primary button.

Measured contrast (WCAG 2.2 AA needs 4.5:1 for text, 3:1 for control boundaries):

| Pair | Dark | Light |
|---|---|---|
| `ink` on `bg` | 17.6:1 | 16.6:1 |
| `ink-mute` on `bg` | 8.3:1 | 6.4:1 |
| `ink-mute` on `surface` | 7.8:1 | 6.9:1 |
| `accent` on `bg` | 10.0:1 | 4.97:1 |
| `accent` on `surface` | 9.3:1 | 5.4:1 |
| `on-accent` on `accent` | 10.0:1 | 5.4:1 |
| `control` on `bg` (boundary) | 3.9:1 | 3.6:1 |

## Typography

Two families, both open-licensed: IBM Plex Sans for reading and IBM Plex Mono for labels, data, and links. Serve the font files from the site itself, so pages make no third-party requests.

- **`display`** is the name on the home page. It scales from 40px on a phone to 76px on a desktop.
- **`page-title`** heads the Publications and Courses pages.
- **`label`** is uppercase mono at 12px with wide tracking. It names sections, panel rows, entry types, and terms. Nothing on the site is set smaller than 12px.
- **`mono-data`** sets years and course codes. **`mono-link`** sets every action link and button.
- **`entry-title`** is medium weight, not bold; the author's own name in an author list is the only bold run.

## Layout & Spacing

- Content is capped at 1100px with 32px side margins (20px when narrow).
- Every home-page section is a two-column grid: a 200px column holding a numbered label and the section title, and the content beside it. Sections are separated by a hairline and 44px of padding.
- The home-page hero is two columns: name, one-sentence research summary, and contact buttons on the left; the profile panel on the right.
- List rows (courses, publications) are grids with a fixed mono column on the left (course code or year) and the text on the right. A publication's year is printed once per run of entries from the same year.
- Below 760px everything becomes one column, and every button, chip, link, and input is at least 44px tall.

## Elevation & Depth

Flat. Depth comes from two tones (`bg` and `surface`) and 1px borders. No shadows, gradients, or blur.

## Shapes

One radius, 3px, on panels, cards, buttons, chips, tags, inputs, and the photo. No pills and no circles.

## Components

- **Top bar.** Initials mark and name on the left; Publications, Courses, Projects, CV, and the theme button on the right, set in `label`. The current page has a 2px accent underline.
- **Buttons.** Mono text in a 1px `control` border. One primary button per page, filled with `accent`. Hover changes border and text to `accent`.
- **Links.** Mono, `accent`, always underlined, so they never depend on color alone.
- **Profile panel.** A `surface` box: the photo (104px square) beside office hours, then label and value rows for role, department, office address, and other affiliations.
- **Course row (home).** Course code in `accent` mono, title, and a Canvas link, for the current term only.
- **Course entry (Courses page).** Code, title (19px, otherwise as `entry-title`), catalogue description in `ink-mute`, and a mono line with credit hours and prerequisites. The page has two groups, each under a `section-title` heading: the current semester's courses, then "Previous courses". An entry in the current-semester group ends with a Canvas link. There are no term tags, and past terms are not listed. An optional strip of student-project screenshots (16:10, three across, two when narrow) can sit below.
- **Publication entry.** Year, title, authors, venue, then a row holding a type tag and only the links the record has (DOI, arXiv, project site), ending with Copy BibTeX, whose label reads "Copied" for a moment after use. An Abstract toggle appears only when the record has an abstract.
- **Filters (Publications page).** A search field and type chips with counts. There is no single-key shortcut to the search field. The selected chip inverts to `ink` on `bg`. A status line reports the number shown, and a link downloads the `.bib` file. The full list is in the page's HTML; search and filters only hide entries, so the page still reads in full without JavaScript.
- **Empty states.** A dashed `control` border around one sentence and, for search, a Clear button. Two are designed: a search with no matches, and a term with no courses (the home page says "No courses this term" and the Courses page leaves out the current-semester group and shows no Canvas link).
- **Project card.** A `surface` box with a label, a title, and one sentence.
- **Footer.** One mono line: a copyright notice on the left and a link to the site's source on the right.
- **Focus.** A 2px `accent` outline, offset 2px, on every interactive element.

## Do's and Don'ts

**Do**

- Put critical information and short samples on the home page; put full lists on their own pages.
- Show a field only when the record has it.
- Separate inline items with commas, a slash, or spacing.
- Honor `prefers-reduced-motion`; motion is limited to hover and focus changes.

**Don't**

- No middle-dot separators.
- No decorative status indicators, such as colored dots or "In session" labels.
- No publication metrics charts.
- No "built from publications.bib" line in the footer.
- No marketing patterns: slogans, audience cards, stat bands, pill buttons.
- No identity-sidebar layout.
- No thumbnails or news cards that the data cannot fill.
- No text under 12px.
- No shadows or gradients.
