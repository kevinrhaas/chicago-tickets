---
id: T-3872
title: Dev's first-visit boot payload reads 50.121 MB, over its 49.9 MB budget, so every PR's desktop 1-2 smoke leg is red: cut it back under
state: done
epic: META
requested_by: loop
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-30
pr: 2493
claimed_by: run 11/29/2026, 10:31:35 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T06:05:58Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/46282565094
claimed_at: 2026-11-29T16:31:36.531Z
decision: null
decision_answer: null
---

Dev's first-visit boot payload reads 50.121 MB, over its 49.9 MB budget, so every PR's desktop 1-2 smoke leg is red: cut it back under.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> dev's gate is red: desktop smoke 1-2 fails 'BOOT PAYLOAD OVER BUDGET: 50.121 MB > 49.900 MB' on dev 7dae3b2 (job 141377384466) and on every open PR (#2482 job 141394171042)

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
