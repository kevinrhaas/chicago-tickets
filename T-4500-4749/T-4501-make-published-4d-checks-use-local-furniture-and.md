---
id: T-4501
title: Make published 4D checks use local furniture and wait for texture and scene readiness
state: claimed
epic: PIPELINE
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-20
closed: null
pr: null
claimed_by: run 12/20/2026, 9:47:01 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:47:02.873Z
decision: null
decision_answer: null
---

Make published 4D checks use local furniture and wait for texture and scene readiness.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The published desktop and asset checks for T-4490, T-4489 and T-4469 are red on a cross-origin furniture load, images changing between captures and an unfinished texture read.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
