---
id: 2
type: story
title: "The Astro site goes live on main with Hugo removed"
parent: epic-old-addresses
covers: [R5, R6, R7]
after: [1, '3.1', '4.1']
refined: true
hitl: true
risk: high
---

# The Astro site goes live on main with Hugo removed

## Description

One cutover PR merges astro-rebuild into main, deploying through the official Astro action with the Hugo toolchain gone and AGENTS.md and README.md rewritten. Lucas merges it and checks the live site.

## Requirements

1. **Astro deploys from main** (R5)
   **Given** the cutover PR
   **When** it merges into `main`
   **Then** the official Astro GitHub Action builds and deploys the site to GitHub Pages

2. **Hugo removed** (R5)
   **Given** `main` after the merge
   **When** its files are listed
   **Then** none of the files, folders, and workflows in decision record Follow-up 5 remain, nor `scripts/migrate_pubs.py`, and `package.json` has no Tailwind, Pagefind, or Preact

3. **Guides rewritten** (R6)
   **Given** AGENTS.md and README.md
   **When** an agent reads them
   **Then** they say how to run, verify, and edit the Astro site, including adding a paper by editing `publications.bib` alone, and the `hugoblox.yaml` pin rule and the publication-import pitfall are gone
   **And** the managed AGENTS.md block is refreshed through bmad-project-context

4. **Live site checked** (R7)
   **Given** the deployed site and the checksums story 1.1 recorded
   **When** Lucas checks it
   **Then** the new home page shows, the 58 static files match their checksums, three old per-paper addresses forward, and the checks pass on `main`

## Boundaries

- Must not change: any address in the page plan's table.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-old-addresses/epic-old-addresses.md
- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Follow-ups 4, 5 and Confirmation
- parent — _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md, Done when

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
- Lucas's step: review and merge the cutover PR, then check the live site.
- High risk: if the live check fails, revert the merge on `main` to restore the Hugo site.
- AGENTS.md and README.md must say pnpm check runs five steps, including check:addresses (story 5.1), and that axe skips the 73 redirect pages.
