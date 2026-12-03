---
id: 1
type: story
title: "The Astro build serves every existing file byte for byte and saves the old-address map"
parent: epic-publications
covers: [R6, R7, R8, R9]
after: []
refined: true
hitl: true
risk: high
---

# The Astro build serves every existing file byte for byte and saves the old-address map

## Description

On a new astro-rebuild branch, an Astro project serves the 57 quiz files and resume.pdf at their old addresses with unchanged checksums, after the old-address map is saved and the bib's duplicates and wrong DOI are fixed; story 2 builds on this project and the cleaned bib. Lucas checks the map's mismatched names by hand.

## Requirements

1. **Astro project on its own branch** (R8)
   **Given** `main` as it is today
   **When** the story starts
   **Then** an `astro-rebuild` branch made from `main` holds an Astro project with static output that builds without errors
   **And** nothing is merged into `main`

2. **Old-address map saved first** (R6)
   **Given** the 73 folders under `content/publications/`, each with a `cite.bib`
   **When** the map is generated
   **Then** a data file lists each of the 73 folder names with its BibTeX key, and every key exists in `publications.bib` at that commit
   **And** the commit adding the map comes before any commit that deletes a bib record

3. **Lucas checks mismatched names** (R6)
   **Given** map entries whose folder name does not resemble its key
   **When** the builder lists them in the PR
   **Then** Lucas confirms each pair, and the PR records his confirmation

4. **Duplicates removed** (R7)
   **Given** the pairs `Layman2023` / `doi:10.1177/21695067231192573` and `Layman2016` / `Layman2016a`
   **When** the bib is cleaned
   **Then** each pair keeps only its more complete record
   **And** map entries that named a deleted record name the kept key, and every key in the map still exists in the bib

5. **Wrong DOI fixed** (R7)
   **Given** `Song2020` and `Layman2020` both carrying `10.1145/3374135.3385277`
   **When** the builder looks up both titles in the ACM Digital Library
   **Then** each record carries the DOI listed for its title, and the two DOIs differ

6. **Static files keep their bytes** (R8)
   **Given** SHA-256 checksums of the 57 files in `static/glu-life-quiz/` and `static/uploads/resume.pdf` taken on `main`
   **When** the site builds
   **Then** the same 58 files sit at `glu-life-quiz/<name>` and `uploads/resume.pdf` in the build output with identical checksums
   **And** `git ls-files public` lists exactly those 58 files

7. **Old Hugo output kept out** (R8)
   **Given** the untracked Hugo output in the local `public/` folder
   **When** the static files move
   **Then** that output is removed before the commit, `.gitignore` ignores `dist/` and no longer ignores `public/`, and no Hugo output is tracked

8. **AGENTS.md matches the move** (R9)
   **Given** AGENTS.md's rules about `static/glu-life-quiz/`, `hugo` warnings, leaving `public/` in place, and PR targets
   **When** the rules are reworded
   **Then** AGENTS.md says the quiz-file and `resume.pdf` addresses must not change, no longer tells agents to verify with `hugo` or to leave `public/` in place, and says story PRs target `astro-rebuild` until cutover
   **And** the change is made through bmad-project-context or outside the `bmad:context` markers, so a refresh keeps it

## Boundaries

- Must not change: the addresses of the quiz files and `/uploads/resume.pdf`.
- Must not change: `main`, which stays on Hugo until the cutover PR.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-publications/epic-publications.md
- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Follow-ups 1, 2, 6
- design — _bmad-output/website-design-academic-homepage/website-design-academic-homepage.md#addresses-that-already-exist

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
- High risk: the map cannot be rebuilt once `content/publications/` is deleted. Beyond the criteria, the builder opens three quiz images and `resume.pdf` by address in the local preview.
- Record the 58 checksums in the PR description; story 5.2 compares the live site against them.
