# Deferred work

- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-the-astro-build-serves-every-existing-file-byte-for-byte-and-plan.md`
  summary: On `astro-rebuild`, running `hugo` writes its output into `public/`, which is now tracked Astro source, and AGENTS.md no longer warns against it.
  evidence: No `publishDir` is set in `config/` or `hugoblox.yaml`, so Hugo defaults to `public/`. Story 1.1 removed the `public/` ignore rule and the leave-`public/` pitfall, and AGENTS.md still gives the Hugo version-pin rule. The fix edits AGENTS.md (a "don't run `hugo` on `astro-rebuild`" rule), or it lands when epic 5 removes Hugo.
- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-the-astro-build-serves-every-existing-file-byte-for-byte-and-plan.md`
  summary: `Song2020` has `pages = {2}` and `Layman2020` has `pages = {8}`, which are page counts rather than the page ranges Crossref gives (313–314 and 218–225).
  evidence: The values are unchanged from before story 1.1, which corrected only the DOIs. Crossref metadata for 10.1145/3374135.3385321 and 10.1145/3374135.3385277.
- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-visitors-read-every-paper-on-the-publications-page-in-the-be-plan.md`
  summary: Some `publications.bib` records show oddly on `/publications/`: page values that aren't ranges get "pp." ("pp. to appear" on the 2004 `Layman2004b`, "pp. Article 1261", page counts), and `Williams2004a`, `Layman2005b` and `Layman2010` repeat co-authors (one as `{L. Williams}, L`, shown "L L. Williams").
  evidence: Bib lines 85, 158, 168, 258, 439, 453, 636, 651 and 842 hold the page values; line 282 (`Williams2004a`) and line 251 (`Layman2005b`) hold repeated authors. The page follows EXPERIENCE.md's rules (", pp. …" when present; authors in record order), so the fix is either cleaning those records or adding a rule for non-range page values. That choice is Lucas's.
- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-build-checks/tickets/story-pull-requests-fail-when-a-type-link-or-accessibility-check-b-plan.md`
  summary: AGENTS.md "Running and verifying" still says "Verify with `pnpm build`" right above the new `pnpm check` bullet; reword it so `pnpm check` is the one verification command.
  evidence: AGENTS.md:22-23 after story 2.1 give two verification commands; an agent following the first skips the type, link and axe checks. Natural home is Follow-up 4 (rewrite the guides) or the cutover story 5.2.
- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-courses/tickets/story-students-see-every-course-taught-on-the-courses-page-plan.md`
  summary: Eight courses (SENG 201, 315, 351, 401, 459 and CSC 231, 242, 550) have no catalogue description or prerequisites, and SENG 315 and 351 have no credit hours; paste them from the UNCW catalogue into `src/content/courses/<code>.yaml`.
  evidence: catalogue.uncw.edu returns HTTP 403 to automated fetches. Titles and credits came from UNCW's program pages and the CSC 550 course page. The page shows only the fields a course has, so the entries render with code and title alone until filled. CSC 242's title follows the program page's wording and may differ from the catalogue's.
- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-old-addresses/tickets/story-the-astro-site-goes-live-on-main-with-hugo-removed-plan.md`
  summary: `LICENSE.md` is the HugoBlox template's MIT license (copyright Lore Labs), though no template code remains; Lucas decides whether to replace or drop it.
  evidence: Every other HugoBlox file was removed in story 5.2. Licensing is the owner's choice, so it was not changed.
