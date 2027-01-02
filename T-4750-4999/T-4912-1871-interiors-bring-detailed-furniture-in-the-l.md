---
id: T-4912
title: 1871 interiors — bring detailed furniture in the landmark rooms within the Full triangle budget
state: done
epic: RENDERING
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: 2027-01-01
pr: 3574
claimed_by: run 1/1/2027, 7:12:07 PM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T04:54:01Z
claimed_run: null
claimed_at: 2027-01-02T01:12:09.804Z
decision: null
decision_answer: null
---

1871 interiors — bring detailed furniture in the landmark rooms within the Full triangle budget.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Measure the triangles actually submitted by the landmark group on Full in each of the fourteen 1871 buildings. Record the result separately from the street, sky and interface. Include the three hotel dining rooms, their thresholds, a guest corridor and the view from the dress circle at Crosby’s.
- Keep the room within 500,000 interior triangles and 160 draws at Full in the repeatable tests. Preserve the Light ceilings of 150,000 and 60. Keep nearby furnishings detailed, including chairs and settings. Check slow pans, turns, camera changes, stairs and lamps for popping, missing rows, detached shadows or mismatched inspection.
- Record paired frames, updated instance counts and the CPU and GPU cost of the selection method. Keep inspection, seating and collision positions intact. Add a repeatable regression for the crowded dining room and run the full dev gate.

## Starting measurement · 1 January 2027

The [T-4895 material pass](https://github.com/kevinrhaas/chicago/pull/3549) found a pre-existing overrun in the isolated Sherman House dining room. At 17:30 on Full with detailed models, the camera faces the nearest place glass from x −3.45, z 12.35, floor 6 m and eye 1.66 m. Aim toward x −2.623, z 12.169 with pitch −42°, vertical field of view 70°, 1280 × 800.

Both revisions submitted 2,037,694 frame triangles. Instrumenting the revised frame gave 2,037,682 in the interior group and 12 outside it. The 222 Windsor chairs contributed 1,410,588 triangles. The 38 tables contributed another 271,396. The entire frame used 27 draws. This is a submitted geometry count, separate from a hardware timing.

Start in `interiors/lib/furniture-draw.mjs` and `renderers/web/js/interior-entry.js`. Room selection currently brings the instances in each visible room into the draw together. Measure conservative rejection outside the camera view before deciding how much distance-based detail is needed. Include moving cameras and the different orientation of reflected views. Compare the generated furniture path with the same views on Light. See `tools/memory_ceilings.json` for the current tier limits.

## Crosby’s Opera House and the view test

[Measured submissions and replay scripts](https://github.com/kevinrhaas/chicago-evidence/tree/bdf9a3075fbe29b5d79d18e067c7b41e257f4f92/evidence/1871-landmark-finishes-2027-01-01/desktop) accompany the [60 frame pairs](https://github.com/kevinrhaas/chicago-evidence/tree/bdf9a3075fbe29b5d79d18e067c7b41e257f4f92/evidence/1871-landmark-finishes-2027-01-01/views.csv). Both before and after the surface pass, 18 of 30 desktop frames exceeded 500,000 triangles. In the largest, looking across the stage at the box, 8,466,051 triangles belonged to the interior. The camera down the aisle submitted 8,299,255 interior triangles. Of these, 352 chairs accounted for 5,546,816.

A conservative camera test on the bounds of detailed furniture leaves an estimated 3,467,582 triangles inside for that aisle, 948,766 for the box and 530,488 for the Sherman place glass. These are calculations, not savings in the renderer. Per-instance rejection outside the camera alone would miss the target. Prioritize measured detail levels for repeated seating and tables. Keep nearby silhouettes and every visible row, particularly from the circles.
