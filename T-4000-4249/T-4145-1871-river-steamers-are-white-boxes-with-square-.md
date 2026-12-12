---
id: T-4145
title: 1871 river steamers are white boxes with square portholes, barrels are octagons, and a glass slab floats in the harbour: make the river's craft and cargo photographic
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2851
claimed_by: claude 1871 walk fixes 12/11/2026, 9:54:15 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T05:10:48Z
claimed_run: null
claimed_at: 2026-12-11T15:54:22.432Z
decision: null
decision_answer: null
---

1871 river steamers are white boxes with square portholes, barrels are octagons, and a glass slab floats in the harbour: make the river's craft and cargo photographic.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

T-3877 and T-3553 made the fleet instanced, manned and moored. Close up and from the bridges, though, the side-wheel and propeller steamers are white boxes with black square holes. Barrels are dark eight-sided cylinders. A translucent glass-like rectangle floats on the harbour water near the river mouth. The river itself is a mirror-flat sheet.

## Scenes

### 1. Main Stem from the air: box steamers on a mirror-flat river.

Camera: e 700, n 60, 25 m up, bearing 270°, pitch -12°, Sunday 1871-10-08 16:00.

![Main Stem from the air: box steamers on a mirror-flat river.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/river_air_main_270.jpg?raw=true)

### 2. Main Stem north dock: octagonal barrels, a black post with a floating box, and a glass-like slab on the water.

Camera: e 916, n 180, eye height, bearing 145°, Sunday 1871-10-08 16:00.

![Main Stem north dock: octagonal barrels, a black post with a floating box, and a glass-like slab on the water.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/docks_main_n_145.jpg?raw=true)

### 3. Main Stem south dock: steamers as white boxes.

Camera: e 767, n 21, eye height, bearing 41°, Sunday 1871-10-08 16:00.

![Main Stem south dock: steamers as white boxes.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/docks_main_s_41.jpg?raw=true)

### 4. Night on the river: barrels as black blobs.

Camera: e 577, n 15, 8 m up, bearing 90°, pitch -8°, Sunday 1871-10-08 22:00.

![Night on the river: barrels as black blobs.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/n_river_90.jpg?raw=true)

**Acceptance:** moored and moving steamers show sheer, guards, paddle boxes, cabins with windows and doors, and weathered paint; barrels are round with staves and hoops; there is no floating slab in the harbour; the river shows ripples, murk and reflection breakup rather than a mirror. Masts and rigging still never pop in. Before/after at the cameras below.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2851](https://github.com/kevinrhaas/chicago/pull/2851), 2026-12-11)

- Steamer cabins are walls with real windows, panelled doors, fascia and tarred roofs. Pilot houses are glazed with doors and name boards; there are guard wales and rails. Instancing and the near/far LOD are unchanged, and rigging is identical at both, so masts never pop in.
- New side-wheel passenger steamer (guards, paddle boxes, two-deck saloon, twin stacks, walking beam): six at Main Stem quays, with hands, gangways and helm working.
- Dock barrels are round bilged casks with staves, hoops and heads (10/8/6 sides by tier).
- River and harbour water (river-water-1871.js): ripples, brown murk, broken and bank-darkened reflection. The lagoon and open lake are masked out.
- The "glass slab" was a tug's pale deckhouse roof over the wharf edge; roofs are now tarred.

Before (left) / after (right):
![](https://github.com/kevinrhaas/chicago-evidence/blob/ebd0ddc9f25d06040b1dc4505927d7a0da9f75cc/evidence/walk-1871-fixes-2026-12-11/T-4145/river_air_main_270_side_by_side.jpg?raw=true)
![](https://github.com/kevinrhaas/chicago-evidence/blob/ebd0ddc9f25d06040b1dc4505927d7a0da9f75cc/evidence/walk-1871-fixes-2026-12-11/T-4145/docks_main_n_145_side_by_side.jpg?raw=true)
![](https://github.com/kevinrhaas/chicago-evidence/blob/ebd0ddc9f25d06040b1dc4505927d7a0da9f75cc/evidence/walk-1871-fixes-2026-12-11/T-4145/docks_main_s_41_side_by_side.jpg?raw=true)
![](https://github.com/kevinrhaas/chicago-evidence/blob/ebd0ddc9f25d06040b1dc4505927d7a0da9f75cc/evidence/walk-1871-fixes-2026-12-11/T-4145/n_river_90_side_by_side.jpg?raw=true)
