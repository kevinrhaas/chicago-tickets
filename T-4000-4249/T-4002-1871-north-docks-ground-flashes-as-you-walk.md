---
id: T-4002
title: 1871 north docks ground flashes as you walk
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-04
pr: 2672
claimed_by: run 12/4/2026, 9:23:00 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-04T16:34:43Z
claimed_run: null
claimed_at: 2026-12-04T15:23:01.335Z
decision: null
decision_answer: null
---

1871 north docks ground flashes as you walk.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## The ask

Kevin, 2026-12-04 (project thread): "around the north docks north of the river there was a big square flashing ground when you walk it flickers".

## Finding

The North Division's yard-ground box (street-surfaces-1871.js YARD_GROUND `north_river_blocks`, E 370-845, N 120-420) runs down to the river over the docks' working ground (landmarks.js, `river_docks_1871`), 3 mm under it. The yard is a no-depth decal with a stronger polygon offset (-2/-8) drawn after the ground (order 9.5); the ground writes depth at -1/-1. Within ~20 m the dock ground won the depth test, beyond it the yard did, so the boundary walked with the visitor and the box's square flashed. Same on the south bank (south_division box over the docks east of the South Branch).

Fix: the yard draws before the working ground (yard 0.1, ground 0.2, ways 1, streets 10), so the ground covers the yard by draw order at every distance, on every detail level. Gate step tools/test_ground_decal_order_1871.mjs (+ --self-test).
