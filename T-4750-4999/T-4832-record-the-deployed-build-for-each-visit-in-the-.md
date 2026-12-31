---
id: T-4832
title: Record the deployed build for each visit in the Windows 32-bit release check
state: done
epic: META
requested_by: steward
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3513
claimed_by: Codex Windows QA
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T00:54:58Z
claimed_run: null
claimed_at: 2026-12-31T00:19:59.948Z
decision: null
decision_answer: null
---

## Evidence from T-4829

The live Windows batch that started 30 December at 18:02 CT showed dev@2f7ecf572 on 1904 runs 1 and 2 and dev@0a2937226 on 1904 run 3 after PR #3507. The URL was identical. The release report records the base URL and browser version, but no deployed revision for any visit. Only the separate phase trace could identify the revision change.

## Acceptance

Capture the build shown by the page on each visit, including early failures whenever observable. Leave missing stamps explicitly unknown. Do not infer the revision from a branch lookup or another visit. Make distinct observed builds visible in the report. Preserve the existing readiness, memory and failure criteria, and test stamped and unstamped pages plus consecutive visits.

## In review

[PR #3513](https://github.com/kevinrhaas/chicago/pull/3513) records the top-level document's stamp for each visit and warns about distinct builds. All 10 checker tests passed locally, including the mixed-build regression.
