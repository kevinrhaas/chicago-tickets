---
id: T-4892
title: Soften the square road edge where Erie Street meets the sand in 1871
state: done
epic: RENDERING
requested_by: steward
seen: true
effort: S
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3545
claimed_by: run 1/1/2027, 7:30:41 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T18:09:50Z
claimed_run: null
claimed_at: 2027-01-01T13:30:42.776Z
decision: null
decision_answer: null
group: T-4890,T-4891,T-4892,T-4893
---

Soften the square road edge where Erie Street meets the sand in 1871.

**Acceptance**

The Erie Street road ends in an uneven strip of sand at the beach. Let sand spread farther over the shoulders than the wheel tracks. Keep the plank walks, walking surface, road geometry and water intact. Check the effect against the mapped shore in Full and Light.

**[PR 3545](https://github.com/kevinrhaas/chicago/pull/3545) verification**

The drift adds 16 triangles and one draw call when visible. The ground edge tests check the shoreline, plank walks, worn center and both detail modes. See [isolated WebGL before and after views](../evidence/T-4892/) with real materials on flat test terrain. The amount of sand is reconstructed in L-1871-erie-sand-4892.
