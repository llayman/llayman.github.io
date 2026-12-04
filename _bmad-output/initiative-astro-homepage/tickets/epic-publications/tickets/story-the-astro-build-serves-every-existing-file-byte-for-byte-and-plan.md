---
title: 'The Astro build serves every existing file byte for byte and saves the old-address map'
type: feature
ticket: '1'
created: '2026-12-03'
status: built
baseline_revision: '8e8d1a0e8855be9f7e38d49212e98347e7328972'
route: 'full'
route_source: 'auto'
risk: 'high'
review: 'quick'
review_source: 'pinned'
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** The Astro rebuild needs a base project on `astro-rebuild`. Before `content/publications/` can ever be deleted, the 73 old per-paper addresses must be frozen as a folder→BibTeX-key map. The bib has two duplicate pairs and one DOI shared by two papers. The 58 files that outside pages link to must keep their addresses and bytes once they move into Astro's `public/`.

**Approach:** On branch `story/1.1-astro-base-and-address-map` (PR into `astro-rebuild`), add a minimal static Astro project. Commit the generated map, then clean the bib and update the map. Move `static/` into `public/` with `git mv` in the same commit that swaps `.gitignore` from `public/` to `dist/`, and reword AGENTS.md through bmad-project-context. One commit per step, in that order.

## Boundaries & Constraints

**Always:** The map commit lands before any commit that deletes a bib record. Every key in the map exists in `publications.bib` at every commit. The quiz files and `resume.pdf` keep byte-identical content at `/glu-life-quiz/<name>` and `/uploads/resume.pdf`. Record the 58 SHA-256 checksums (taken at the baseline) in the PR description.

**Never:** Merge anything into `main`, or push to `astro-rebuild` directly. Build the page shell, the placeholder content, styles, or the Publications page (story 1.2), or search and Copy BibTeX (story 1.3). Remove Tailwind, Pagefind, Preact, Hugo files, `content/publications/`, or the workflows (epic 5). Build the redirect pages (epic 5). Edit bib records other than the two duplicate pairs, `Song2020`, and `Layman2020`, except for removing every Mendeley `file = {…}` field (decision, Lucas 2026-12-03; other fields such as `mendeley-tags` stay).

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Punctuated key (at the map commit) | folder `doi-10-1177-21695067231192573`, key `doi:10.1177/21695067231192573` | map stores the key verbatim (JSON string) | — |
| Deleted duplicate | folder whose key is removed from the bib | entry rewritten to the kept key | a check script fails if any map key is missing from the bib |
| Layman2016 pair (decision, Lucas 2026-12-03) | `Layman2016` and `Layman2016a` | keep `Layman2016a`; set its title to the registered `Topic Modeling of NASA Space System Problem Reports: Research in Practice` (Crossref, pp. 303–314); copy pages, address, and full author names from `Layman2016`; fix "sele cting" and drop the "{\textcopyright} 2016 ACM." prefix from the abstract; delete `Layman2016`; `layman-2016` → `Layman2016a` | — |
| Layman2023 pair (decision, Lucas 2026-12-03) | `Layman2023` and `doi:10.1177/21695067231192573` | the complete record (`@article`, `journal`, volume/number/pages/doi/arXiv/URL) is kept unchanged except its key becomes `Layman2023`; delete the doi-keyed record; `doi-10-1177-21695067231192573` → `Layman2023` | — |
| Untracked Hugo output | local `public/` holds `404.html`, `_headers`, `_redirects`, … | deleted before the move commit | `git ls-files public` shows only the 58 files |

</frozen-after-approval>

## Code Map

- `content/publications/<slug>/cite.bib` -- 73 folders (plus `_index.md`); the key is the first `@type{KEY,` line. All 73 keys exist in `publications.bib`, and all 73 names match their keys after lowercasing and stripping punctuation. Unusual ones to flag in the PR: `roden`→`Roden`, `williams-l-laymanand-w-krebs-2004`→`WilliamsL.LaymanandW.Krebs2004`, `doi-10-1177-…`→`doi:10.1177/…`.
- `publications.bib` -- 73 records. Duplicates: `doi:10.1177/21695067231192573` has volume, number, pages, doi, and arXiv, while `Layman2023` says "pages = {to appear}". `Layman2016a` has doi, abstract, and isbn, but its title lost the subtitle colon (registered: "…Problem Reports: Research in Practice"). `Layman2016` has pages, address, and full author names but no doi. `Song2020` and `Layman2020` both carry `10.1145/3374135.3385277`.
- Crossref (the DOI registry ACM publishes to): `10.1145/3374135.3385277` = "Toward Predicting Success and Failure in CS2", pp. 218–225 (keeps it: `Layman2020`). `10.1145/3374135.3385321` = "Suitability of SCS1 as a Pre-CS2 Assessment Instrument", pp. 313–314 (`Song2020`). Confirm both on `dl.acm.org/doi/<doi>` if the page loads.
- `static/glu-life-quiz/` (57 files), `static/uploads/resume.pdf` -- the 58 tracked files under `static/`.
- `.gitignore` -- line `public/` under "Hugo Build Artifacts"; there is no `dist/` or `.astro/` rule.
- `package.json` -- pnpm 10.14.0. Its scripts are Hugo's (`build` = `hugo --minify && pnpm run pagefind`). The CI workflows call `hugo` directly and only run on PRs to `main`, so changing the scripts does not affect CI.
- `AGENTS.md` -- all content sits inside `<!-- bmad:context -->` markers. Lines 6, 11, 12, 21, 22, and 27 mention Hugo, PRs into `main`, `static/glu-life-quiz/`, the hugo version pin, the `hugo` warn check, and leaving `public/` in place.
- Astro 7.4.14 is current and needs node ≥22.23.4; the local node is 24.13.1.

## Tasks & Acceptance

**Execution:**
- [x] (pre) From inside `static/`, write `shasum -a 256 glu-life-quiz/* uploads/resume.pdf` to the scratchpad, so the paths match `dist/`, for comparison and the PR description. Stage every commit by path, so `.claude/` and `skills-lock.json` stay out.
- [x] `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro` -- add `astro@7.4.14`, set `site: 'https://llayman.github.io'` (static output is the default), and add scripts `dev`/`build`/`preview` = `astro …`, keeping `pagefind`. The placeholder index is a bare valid HTML page (`lang="en"`, `<title>`, one `<h1>`) so the build has a page; story 1.2 replaces it. Allow pnpm build scripts (`onlyBuiltDependencies`) only if install warns. Commit.
- [x] `src/data/legacy-publication-slugs.json` -- generate `{ "<folder>": "<key>" }` for all 73 folders, sorted, from `cite.bib` with a scratchpad script. Commit alone.
- [x] `publications.bib` + map -- resolve both duplicate pairs as the I/O matrix decisions say (the doi-keyed record leaves the bib, which satisfies "map before deletion"), point the dropped folders at the kept key, and verify that every map value exists in the bib. Commit.
- [x] `publications.bib` -- set `Song2020` doi to `10.1145/3374135.3385321`. Commit.
- [x] `publications.bib` -- delete all 21 single-line `file = {…}` fields (local Mendeley PDF paths); the record count and every other field are unchanged. Commit.
- [x] `public/`, `.gitignore` -- `rm -rf public` (untracked Hugo output), `git mv static/glu-life-quiz public/glu-life-quiz`, `git mv static/uploads public/uploads`. In `.gitignore`, replace `public/` with `dist/` and add `.astro/`. Commit together.
- [x] `AGENTS.md` -- through the bmad-project-context skill. The quiz-file and `/uploads/resume.pdf` addresses must not change (files now in `public/`). Drop the `hugo` warn check and the leave-`public/` pitfall, and say story PRs target `astro-rebuild` until the cutover PR merges it into `main`. Keep other rules. Commit.
- [x] Draft the PR body to `_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-1-1-pr-body.md` (uncommitted; the orchestrator opens the PR after review — no push or remote operations during implementation), with the checksums, the full map table with the renamed/unusual entries called out for Lucas to confirm, and the DOI source (Crossref if `dl.acm.org` blocks automated reads).

**Acceptance Criteria:**
- Given the story branch, when `pnpm build` runs, then it exits 0 with no errors and writes `dist/`.
- Given the commit history, when listed, then the map commit precedes the commit that deletes a bib record, and every map value exists in `publications.bib` at each commit.
- Given `dist/`, when the 58 files are checksummed, then all match the baseline, and `git ls-files public` lists exactly those 58.
- Given `publications.bib`, when searched for `^\s*file\s*=`, then nothing matches, and the bib holds 71 records.
- Given `Song2020` and `Layman2020`, when read, then their DOIs differ and match Crossref/ACM.
- Given AGENTS.md, when read, then it protects the addresses, has no `hugo`-verify or keep-`public/` rule, and names `astro-rebuild` as the story PR target.
- Given the PR, when Lucas confirms the flagged map pairs, then the confirmation is recorded in the PR.

## Implementation Notes

- Commits: 6ef3afd (Astro base), 1feb38c (map), a07430d (dedupe + map repoint), f030f08 (Song2020 DOI), fc570fd (file fields), 6b827ea (move + .gitignore), 6afd4e3 (AGENTS.md).
- 20 `file =` fields were deleted, not 21: the 21st belonged to `Layman2016` and left with that record in the dedupe commit.
- `pnpm install` warns "Ignored build scripts: @parcel/watcher". It comes from `@tailwindcss/cli`, not Astro, so no `onlyBuiltDependencies` entry was added.
- `dl.acm.org` returned 403, so the DOIs were checked against Crossref.
- AGENTS.md: the leave-`public/` pitfall was dropped whole, including its `resources/` and `.hugo_build.lock` clauses. The `pnpm lint` line now names `pnpm build` as the check.

- Lucas's map review (2026-12-03): he confirmed entries 1 and 2. For `Roden`, the author is corrected to "Roden, William" and the year to 2023; the key stays the same. `WilliamsL.LaymanandW.Krebs2004` is renamed `Williams2004b`, and `williams-l-laymanand-w-krebs-2004` now maps to it.

## Plan Change Log

## Review Triage Log

Pass 1 (quick lens). Verdicts: 0 high, 1 medium, 2 low, 2 false (one of them pre-existing), 0 maybe-false.

| Finding | Verdict | Route | Evidence / action |
|---|---|---|---|
| Lucas's map confirmation pending in the PR body | false | rejected | This is the story's human-in-the-loop step. It happens on the PR after it opens and is not a code defect. The PR stays open until Lucas confirms. |
| `hugo` on this branch writes into the now-tracked `public/`, and there is no AGENTS.md warning | medium | defer | Confirmed: there is no `publishDir`, so Hugo defaults to `public/`. The fix edits AGENTS.md, so it is deferred to `deferred-work.md` (epic 5 removes Hugo). |
| `pagefind --site public` indexes the source folder | low | patch | Confirmed in `package.json`. Direct correction to `--site dist`. |
| The I/O-matrix "check script" is not committed | false | rejected | The matrix's error handling is a verification check. It was run at every commit (`mapcheck.py` in the scratchpad: 73 entries, none missing). A committed check belongs to the epic-2 PR checks. |
| `.gitignore` banners still say Hugo only | low | patch | Confirmed. Direct retitle. |
| `Song2020`/`Layman2020` `pages` are counts, not ranges | false (pre-existing) | defer | Not caused by this change. Logged in `deferred-work.md`. |

## Design Notes

The map is JSON so later scripts and the epic-5 redirect generator read it without a parser. The generator script is not committed. It cannot be rerun once `content/publications/` is gone, and the commit is the record. Moving with `git mv` keeps bytes and history. The checksum comparison is the proof.

## Verification

**Commands:**
- `pnpm install && pnpm build` -- expected: exit 0, `dist/index.html` exists.
- `cd dist && shasum -a 256 glu-life-quiz/* uploads/resume.pdf | diff - <scratchpad baseline>` -- expected: no output.
- `git ls-files public | wc -l` -- expected: 58.
- `python3 -c` check: every value in `src/data/legacy-publication-slugs.json` is a key in `publications.bib`, and there are 73 entries -- expected: pass.
- `git log --oneline astro-rebuild..HEAD` -- expected: map commit before the dedupe commit.

**Manual checks:**
- In `pnpm preview`, open three quiz images and `/uploads/resume.pdf` by address; each loads.
