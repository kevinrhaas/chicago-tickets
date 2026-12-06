---
id: T-4026
title: Match cold Light city batching when switching detail on touch in 1871
state: claimed
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-06
closed: null
pr: null
claimed_by: dot 12/6/2026, 2:15:44 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-06T20:15:53.796Z
decision: null
decision_answer: null
---

Match cold Light city batching when switching detail on touch in 1871.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
For touch devices in 1871, cold Light builds the city without subdividing the near tile groups. The same Light tier reached through Settings rebuilds with the default subdivision instead. Use the same build policy in both paths. This is the narrow touch batching follow-up to T-4010, not a claim to fix whole-city triangle limits or the separate T-4009 phone memory ceiling.

- On a touch-emulated 390 × 780 browser, compare the published cold Light city with the city reached through Full → Light at the same recorded stand. Verify that the rebuilt city actually entered Light, uses the same batching mode, and does not retain a prior city group. Verify a known storefront fascia remains pickable in both paths.
- Show that the pre-fix path uses a different batching mode and the fixed one does not. Keep desktop batching, Balanced and Full behavior, building records, signs, people, and route/collision geometry unchanged. Record measured counters and any unrelated budget failures; do not relax thresholds.
- Run the ordinary repository gate and verify actual required jobs before any merge to dev.
