# Deferred work

- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-the-astro-build-serves-every-existing-file-byte-for-byte-and-plan.md`
  summary: On `astro-rebuild`, running `hugo` writes its output into `public/`, which is now tracked Astro source, and AGENTS.md no longer warns against it.
  evidence: No `publishDir` is set in `config/` or `hugoblox.yaml`, so Hugo defaults to `public/`. Story 1.1 removed the `public/` ignore rule and the leave-`public/` pitfall, and AGENTS.md still gives the Hugo version-pin rule. The fix edits AGENTS.md (a "don't run `hugo` on `astro-rebuild`" rule), or it lands when epic 5 removes Hugo.
- source_plan: `_bmad-output/initiative-astro-homepage/tickets/epic-publications/tickets/story-the-astro-build-serves-every-existing-file-byte-for-byte-and-plan.md`
  summary: `Song2020` has `pages = {2}` and `Layman2020` has `pages = {8}`, which are page counts rather than the page ranges Crossref gives (313–314 and 218–225).
  evidence: The values are unchanged from before story 1.1, which corrected only the DOIs. Crossref metadata for 10.1145/3374135.3385321 and 10.1145/3374135.3385277.
