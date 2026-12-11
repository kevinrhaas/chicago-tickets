---
id: T-4126
title: Interiors: fit the furniture under the phone's 60 draws inside (dev reads 81 at the slice)
state: done
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-10
closed: 2026-12-11
pr: 2820
claimed_by: null
blocked_on: worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08), never by the loop
needs_bake: false
closed_at: 2026-12-11T08:19:00Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: fit the furniture under the phone's 60 draws inside.

Since T-4116's furniture models reached dev (#2799), the interior-memory (mobile) gate reads 81 draws inside the Lake Street slice against the phone's ceiling of 60 (dev run 48509332183; T-4115's branch read 78 in run 48488426894). Its memory stays inside its allowance. The interiors' own draws, counted by attribution, peak at 55; the gate holds the larger of that and the shown-less-hidden frame difference, which reads 81 at upper_through_sliding_doors (+15,789 triangles against 4,188 of its own) as the town streams. Before the furniture the same stands read 25 own and 39 shown-less-hidden.

Worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08); never by the loop. No ceiling is raised and the gate's reading is not changed: either is the owner's call.

**Acceptance:** (state it before working: the definition of done, never weakened to pass)
- interior-memory (mobile) passes on dev's head, with the draws-inside reading under 60 at every anchor.
- The furniture keeps as many pieces in view as it can on the phone (one draw a model where the classes can share one, the far small goods left out first), with tools/test_interiors_models.mjs holding the counts.
- The two critic anchors that stand in a work table (upper_through_sliding_doors, upper_front) moved to clear floor in the same rooms, with the same views.
