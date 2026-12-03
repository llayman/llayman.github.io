---
id: 1
type: story
title: "Pull requests fail when a type, link, or accessibility check breaks"
parent: epic-build-checks
covers: [R1, R2, R3]
after: ['1.2']
refined: true
hitl: true
risk: medium
---

# Pull requests fail when a type, link, or accessibility check breaks

## Description

Every pull request into astro-rebuild or main runs astro check, the build, a link check, and axe in both themes on every built page, and GitHub blocks a failing one. Lucas makes the check required in GitHub's settings.

## Requirements

1. **Checks run on every PR** (R1)
   **Given** a pull request into `astro-rebuild` or `main`
   **When** it is opened or updated
   **Then** CI runs `astro check`, the build, a link check of the built site, and axe through Playwright on every built page in light and dark themes

2. **Type and schema errors fail** (R1)
   **Given** a PR with a type error or a data file that breaks its schema
   **When** CI runs
   **Then** the run fails and its log names the file

3. **Dead links fail** (R1)
   **Given** a PR adding a link to a page that does not exist
   **When** CI runs
   **Then** the link check fails and names the broken link

4. **Accessibility failures fail** (R1)
   **Given** a PR with low-contrast text in the dark theme only
   **When** CI runs
   **Then** the accessibility check fails and names the page and theme

5. **New pages are covered** (R3)
   **Given** a PR adding a page and no workflow change
   **When** CI runs
   **Then** the link and accessibility checks include the new page

6. **Failing PRs cannot merge** (R2)
   **Given** Lucas makes the check required on `astro-rebuild` and `main` in GitHub's settings
   **When** a PR fails
   **Then** GitHub blocks its merge, and a clean PR passes and can merge

7. **Same checks locally** (R1)
   **Given** a clone of the repository
   **When** a developer runs one package script
   **Then** the same four checks run locally

## Boundaries

- Out: the list of old addresses the link check proves (story 5.1).
- Must not change: the deploy workflow, which still serves Hugo from `main`.

## References

- parent — _bmad-output/initiative-astro-homepage/tickets/epic-build-checks/epic-build-checks.md
- architecture — _bmad-output/decision-record-astro-rebuild/decision-record-astro-rebuild.md, Follow-up 3 and Confirmation
- design — _bmad-output/website-design-academic-homepage/EXPERIENCE.md#accessibility-floor

## Notes

- Decision (2026-12-03, Lucas): criteria drafted without a per-story review; Lucas iterates on them as the work goes.
- Lucas's step: turn on the required status check for both branches.
