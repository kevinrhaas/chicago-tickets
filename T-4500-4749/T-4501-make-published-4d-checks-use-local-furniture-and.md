---
id: T-4501
title: Make published 4D checks use local furniture and wait for texture and scene readiness
state: done
epic: PIPELINE
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-20
closed: 2026-12-21
pr: 3133
claimed_by: run 12/20/2026, 9:47:01 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-21T14:50:13Z
claimed_run: null
claimed_at: 2026-12-21T03:47:02.873Z
decision: null
decision_answer: null
---

Make published 4D checks use local furniture and wait for texture and scene readiness.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The published desktop and asset checks for T-4490, T-4489 and T-4469 are red on a cross-origin furniture load, images changing between captures and an unfinished texture read.

**Acceptance**

The published localhost smoke must load the same committed furniture GLBs named by the content-addressed kit. Unknown or missing files still fail. Do not change production URLs, content, browser security or the zero-page-error check.

Wait for the real encoded texture read in T-1727, including a delayed read and a deliberately failed read. The fence captures must compare the same settled view before and after hiding the enclosure with the existing 96 × 96 grid and thresholds. Keep the Inspect focus return and visible style cue checks. Verify the affected desktop stages and both viewport sizes without dropping any assertion.
