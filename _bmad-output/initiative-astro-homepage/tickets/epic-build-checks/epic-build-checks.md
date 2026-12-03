---
type: epic
title: "Broken changes fail the pull request"
parent: initiative-astro-homepage
covers: [R2]
sources:
  - _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md
companions: []
after: []
refined: true
risk: medium
---

# Broken changes fail the pull request

## Description

Every pull request into `astro-rebuild`, and later into `main`, runs `astro check`, the build, a link check of the built site, and an axe accessibility check through Playwright on every page in light and dark themes. A failure blocks the merge. Lucas turns on the required check in GitHub's settings. Epic 5 extends the link check to every old address.

## Outcome

An agent edit that breaks a page, a link, a data file, or accessibility fails its pull request instead of going live.

## Requirements

- R1 (parent R2; decision record Follow-up 3): pull requests into `astro-rebuild` and `main` run `astro check`, the build, a link check of the built site, and axe through Playwright on every built page in light and dark themes. Any failure fails the run.
- R2 (parent R2): GitHub blocks merging a pull request whose checks fail.
- R3 (parent R2): the checks find pages from the build output, so a page added later is checked without editing the workflow.

## Done when

- A PR with a deliberate type error, a dead internal link, or an accessibility failure in either theme fails, and GitHub blocks its merge.
- A clean PR passes all four checks.
- The checks cover every page the build produces, so pages added by later epics are checked without editing the workflow.

## Boundaries

- Out: the list of old addresses the link check proves (epic 5); deploying the site (epic 5).
- Out: checks the decision record does not name, such as visual comparison against the mockups.

## References

- parent — _bmad-output/initiative-astro-homepage/initiative-astro-homepage.md, Requirements R2
- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Follow-up 3 and Confirmation
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#accessibility-floor
