---
id: T-4144
title: 1871 downtown fronts are one clean repeated template with slab awnings and dead black windows: weather and vary them toward the ICHi-050225 Dearborn Street look
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2845
claimed_by: claude 1871 walk fixes 12/11/2026, 7:31:25 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T17:34:12Z
claimed_run: null
claimed_at: 2026-12-11T13:31:41.934Z
decision: null
decision_answer: null
---

1871 downtown fronts are one clean repeated template with slab awnings and dead black windows: weather and vary them toward the ICHi-050225 Dearborn Street look.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

The target look is ICHi-050225, Dearborn looking north from Madison: deep canvas awnings with scalloped valances, painted wall names and boards over storefronts. Block after block downtown shows the same cream five-storey Italianate front with arched windows. There is no soot, staining or weathering, the glazing is flat black, signs are sparse, and the Variety Store's awning is a flat slab. Kevin's later ruling on awnings (one per shop over two bays, bare piers, some rolled up) and the boards on the walk and on awning frames are still to do.

## Scenes

### 1. State at Washington: the same cream template down both sides, clean as new.

Camera: e 830, n -400, eye height, bearing 0°, Sunday 1871-10-08 16:00.

![State at Washington: the same cream template down both sides, clean as new.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/state_wash_0.jpg?raw=true)

### 2. Washington: flat dark windows, little signage.

Camera: e 640, n -400, eye height, bearing 90°, Sunday 1871-10-08 16:00.

![Washington: flat dark windows, little signage.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/washington_90.jpg?raw=true)

### 3. Dearborn at Madison: the same front again, clean as new.

Camera: e 700, n -560, eye height, bearing 180°, Sunday 1871-10-08 16:00.

![Dearborn at Madison: the same front again, clean as new.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/dearborn_mad_180.jpg?raw=true)

### 4. The Variety Store: its awning is a flat slab.

Camera: e 122, n 136, eye height, bearing 250°, Sunday 1871-10-08 16:00.

![The Variety Store: its awning is a flat slab.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/coal_nw_250.jpg?raw=true)

### 5. Inside a front on Dearborn: red J-hook awning frames show through (interiors only, low priority).

Camera: e 682, n -560, eye height, bearing 0°, Sunday 1871-10-08 16:00.

![Inside a front on Dearborn: red J-hook awning frames show through (interiors only, low priority).](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/dearborn_w_0.jpg?raw=true)

**Acceptance:** along the jaunt streets (State, Dearborn, Clark, Lake, Randolph, Washington, Madison) no two neighbouring fronts share a template. Fronts carry soot, rain streaks and paint wear, glazing reflects and shows shop interiors or blinds, and signs, painted wall names and boards are as dense as in ICHi-050225. Awnings are canvas with sag, valance and scallops, one per shop over two bays, some rolled up. Before/after at the cameras below, with ICHi-050225 beside the Dearborn view.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4145, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2845](https://github.com/kevinrhaas/chicago/pull/2845), 2026-12-11)

- **No repeated templates:** each generic shop front round the stops now gets its own window heads, top storey, cornice, window width and trim paint, and never matches the front beside it on the same face. The census reports `repeatedTemplates` 0 on Full and Light.
- **Weathering and glass:** walls carry soot rising with height, rain streaks and worn paint. Panes reflect the sky and show goods, a blind, lace or the dark room, including the far stand-ins' shop windows.
- **Awnings and boards:** awnings sag, rolled-up ones show their roll, and far awnings get a scalloped valance. Lettered boards stand on awning frames and A-boards on the walk (Full and Balanced).
- **Cost:** detail fronts rose 1.4% in triangles on Full and 0.1% on Light. Sign texture memory is unchanged.
- **Not met:** scene 1's buildings are the St. James Hotel (pictured) and Field & Leiter (a landmark); both are outside the fronts system and unchanged. Scene 5's red hooks are the Madison/Dearborn corner block's window hoods seen from inside that landmark; not fixed. No copy of ICHi-050225 is held, so the museum record (https://images.chicagohistory.org/asset/20046) stands beside the Dearborn view instead.
- Liberty L-1871-fronts-variety-4144.

Before (left) / after (right):

![State at Washington](https://github.com/kevinrhaas/chicago-evidence/blob/3ac58d93626731a35b767d60d520b44685909e59/evidence/walk-1871-fixes-2026-12-11/T-4144/1_state_washington_e830_n-400_b0.jpg?raw=true)
![Washington](https://github.com/kevinrhaas/chicago-evidence/blob/3ac58d93626731a35b767d60d520b44685909e59/evidence/walk-1871-fixes-2026-12-11/T-4144/2_washington_e640_n-400_b90.jpg?raw=true)
![Dearborn at Madison, with the ICHi-050225 record](https://github.com/kevinrhaas/chicago-evidence/blob/3ac58d93626731a35b767d60d520b44685909e59/evidence/walk-1871-fixes-2026-12-11/T-4144/3_dearborn_madison_e700_n-560_b180.jpg?raw=true)
![Variety Store](https://github.com/kevinrhaas/chicago-evidence/blob/3ac58d93626731a35b767d60d520b44685909e59/evidence/walk-1871-fixes-2026-12-11/T-4144/4_variety_store_e122_n136_b250.jpg?raw=true)
![Inside the corner block](https://github.com/kevinrhaas/chicago-evidence/blob/3ac58d93626731a35b767d60d520b44685909e59/evidence/walk-1871-fixes-2026-12-11/T-4144/5_inside_dearborn_e682_n-560_b0.jpg?raw=true)
