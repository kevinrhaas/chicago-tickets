---
id: T-4184
title: 1871 Union Depot train shed opened: walk in to the coaches
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-13
closed: null
pr: null
claimed_by: run 12/13/2026, 12:25:06 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-13T18:25:07.003Z
decision: null
decision_answer: null
---

Kevin, 2026-12-13 (thread on T-4170): "Create and work a ticket to fix union depots shed".

T-4170 opened the Great Central, Wells Street and Michigan Southern sheds so a visitor walks in to the coach on the platform track, and left Union Depot's: its passenger shed (`union_depot_train_shed_1871`) is a research landmark drawn by `tools/build_landmarks.py` `shed_parts` as one closed box under a gable, so the walker and the route planner meet its whole footprint and the coach standing in it cannot be reached on foot; from inside, the roof's underside is not drawn.

**Acceptance:**
- The shed is open where its tracks run in (both ends), its long walls and roof are drawn from inside too (roof underside, gable ends, tie beams), and nothing floats.
- A visitor walks in from Canal Street / the depot and along the tracks to the coach standing at the platform; the route planner plans to it.
- The walker still meets the shed's walls.
- Before and after pictures (outside and inside), in the PR body and the completion note.
