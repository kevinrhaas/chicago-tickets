---
id: T-4137
title: Go to the 1871 north pier, the Illinois Central slips or a lumber canal lands under the ground or on the water: land standing on the pier or quay, looking along the slip
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2844
claimed_by: claude 1871 walk fixes 12/11/2026, 7:31:25 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T22:19:34Z
claimed_run: null
claimed_at: 2026-12-11T13:31:41.770Z
decision: null
decision_answer: null
group: T-4138,T-4137
---

Go to the 1871 north pier, the Illinois Central slips or a lumber canal lands under the ground or on the water: land standing on the pier or quay, looking along the slip.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

Picked from the Go to list, these places put the walker below the ground surface, which then hangs overhead like a ceiling, or standing on the water between the quay walls. Checked with the app's own picker (`goToTarget({kind:'place', id})`), not by teleporting.

## Scenes

### 1. North pier: the camera is in a pit between stone walls with the ground drawn overhead.

Camera: Go to › "The north pier and its light-house" (landmark:north_pier_1871), the view as the picker lands: e 1761, n 124, eye 2.1 m, bearing 56°.

![North pier: the camera is in a pit between stone walls with the ground drawn overhead.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/goto_landmark_north_pier_1871.jpg?raw=true)

### 2. Illinois Central Slip A: under the ground; the grass and the quay hang above, and the water runs along the floor.

Camera: Go to › "The Illinois Central's Slip A" (slip:ic_slip_a), as landed: e 1511, n 132, eye 2.1 m, bearing 190°.

![Illinois Central Slip A: under the ground; the grass and the quay hang above, and the water runs along the floor.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/goto_slip_ic_slip_a.jpg?raw=true)

### 3. Illinois Central outer slip: the same.

Camera: Go to › "The Illinois Central's outer slip" (slip:ic_outer_slip), as landed: e 1628, n 125.

![Illinois Central outer slip: the same.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/goto_slip_ic_outer_slip.jpg?raw=true)

### 4. Joy's Canal: standing on the water in the middle of the canal.

Camera: Go to › "Joy's Canal" (slip:joys_canal), as landed: e -1006, n -3830, eye 1.9 m, bearing 180°.

![Joy's Canal: standing on the water in the middle of the canal.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/goto_slip_joys_canal.jpg?raw=true)

**Acceptance:** every Go to place that is a pier, slip or canal (the north and south piers, Illinois Central Slips A and B and the outer slip, and the six lumber canals: Stetson's, Sampson's, Throop's, Allen's, Mason's and Joy's) lands the walker standing on a walkable deck, pier or quay at eye height, facing along the water, with the sky overhead. A check walks every such place through the picker and fails if the camera is below the ground or on the water.

The rest of this walk's tickets: T-4136, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4145, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2844](https://github.com/kevinrhaas/chicago/pull/2844), 2026-12-11)

Go to now lands piers on the quay at their root facing out along the pier, and slips and canals on the quay at their head facing the mouth, at least 2 m above the water (`tools/build_goto_places.mjs`, `data/goto/1871.json`). The `--check` gate step refuses any pier or slip stand that breaks this, and `tools/qa_goto_waterside_t4137.mjs` walks all 12 waterside places through the picker; all pass on desktop and 390×780.

Before (left) and after (right), at the ticket's cameras:

![north_pier_1871](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/north_pier_1871.jpg?raw=true)

![south_pier_1871](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/south_pier_1871.jpg?raw=true)

![breakwater_east_1871](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/breakwater_east_1871.jpg?raw=true)

![ic_slip_a](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/ic_slip_a.jpg?raw=true)

![ic_slip_b](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/ic_slip_b.jpg?raw=true)

![ic_outer_slip](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/ic_outer_slip.jpg?raw=true)

![stetsons_canal](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/stetsons_canal.jpg?raw=true)

![sampsons_canal](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/sampsons_canal.jpg?raw=true)

![throops_canal](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/throops_canal.jpg?raw=true)

![allens_canal](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/allens_canal.jpg?raw=true)

![masons_canal](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/masons_canal.jpg?raw=true)

![joys_canal](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4137/joys_canal.jpg?raw=true)
