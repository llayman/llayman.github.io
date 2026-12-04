---
title: 'The Astro site goes live on main with Hugo removed'
type: chore
ticket: 2
created: '2026-12-04'
status: built
baseline_revision: '38f55295029dc4cd9aa0202cb035f30c84c29cbc'
route: oneshot
route_source: auto
risk: high
review: quick
review_source: pinned
lenses_ran: [quick]
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** `astro-rebuild` holds the whole Astro site but still carries the Hugo toolchain, a Hugo deploy workflow, the publication-import pipeline, and guides that describe Hugo. `main` still serves Hugo.

**Approach:** On a story branch into `astro-rebuild`, delete everything decision record Follow-up 5 lists, plus `scripts/migrate_pubs.py`, the Tailwind, Pagefind and Preact packages, and the HugoBlox devcontainer and template leftovers. Replace `deploy.yml` with checkout, `withastro/action@v6` and `actions/deploy-pages`. Rewrite README.md for Astro, and refresh the AGENTS.md managed block through bmad-project-context. Then open the one cutover PR, `astro-rebuild` → `main`, for Lucas to merge and check live. The ruleset change that requires site-checks on `main` is Lucas's GitHub setting.

Decision (2026-12-04, Lucas): keep the process light. Claude merges story PRs into `astro-rebuild`, and Lucas merges only the cutover to `main`.

</frozen-after-approval>

## Implementation Notes

Oneshot: deletions, one workflow, package cleanup and two guides.

## Verification

**Commands:**
- `pnpm install --frozen-lockfile && pnpm check` -- expected: exit 0
- `git ls-files` -- expected: none of the Follow-up 5 paths, `scripts/migrate_pubs.py`, `.devcontainer/`
- `git grep -n -i -E "hugo|pagefind|tailwind|preact|migrate_pubs|1313" -- ':!_bmad-output' ':!_bmad'` -- expected: no stale references

**Manual checks (Lucas, after merging the cutover PR):**
- The live home page is the Astro one, the 58 static files match `src/data/legacy-static-files.json`, three old addresses forward, and checks pass on `main`.

- Also removed, outside the Follow-up 5 list: `.devcontainer/` (pins a Hugo image), `.vscode/extensions.json` (recommends a HugoBlox extension), and `.github/FUNDING.yml` and `.github/preview.webp`, the HugoBlox template's sponsor link and theme preview. The unused `postcss-selector-parser` override went with Tailwind.
- The Hugo ignore lines stay in `.gitignore` under a "left over from Hugo" heading, so old local artifacts are never committed.
- `checks.yml` keeps `astro-rebuild` in its branch list: this story's PR targets it, and the ruleset requires site-checks there.
- The AGENTS.md managed block was refreshed through bmad-project-context. Lucas reviews the result in the cutover PR, as he asked for no pauses. Ledger: Orientation rewritten for Astro. The WCAG rule is retained, with the dead `layouts/_partials/hooks/head-end/` path replaced by `src/styles/global.css`. The branch rule is rewritten to "PR to `main`", because the `astro-rebuild` arrangement ends at cutover. The quiz and `resume.pdf` rule is retained. These were deleted on ground 1, their referent being gone: the Hugo `ignoreLogs` rule, the `hugoblox.yaml` pin, the `pnpm lint` placeholder (script removed), the "Verify with `pnpm build`" line (superseded by `pnpm check`), and the `migrate_pubs.py` pitfall. "Where things are" now points at `src/content/` and `src/data/` instead of `content/publications/` and `go.mod`. Added: five-step `pnpm check`, and the unit-test command, since nothing else runs it.
- The deferred `hugo`-into-`public/` and "`pnpm build` vs `pnpm check`" items are resolved: Hugo is gone, and `pnpm check` is the one verification command.

## Review Triage Log

Quick review, one pass: 3 findings. 2 patched, 1 left to Lucas.

- medium, patched: README said a red `site-checks` blocks merges to `main`, which holds only after Lucas adds `main` to the ruleset. The claim is dropped, and the cutover PR checklist carries the ruleset step.
- low, patched: the AGENTS.md provenance named the commit before this change. A follow-up commit stamps the commit that holds the refreshed block.
- maybe-false, left to Lucas: `LICENSE.md` is the HugoBlox template's MIT license (copyright Lore Labs). Keeping, replacing, or relicensing it is Lucas's decision, raised in the cutover PR.
