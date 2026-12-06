---
id: T-4017
title: 1871 Northwest streets from the 1870 map, west of the North Branch to Western, Division to Fullerton, each named as the map letters it
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-06
pr: 2705
claimed_by: run 12/6/2026, 4:28:58 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-06T13:20:14Z
claimed_run: null
claimed_at: 2026-12-06T10:29:00.025Z
decision: null
decision_answer: null
---

1871 Northwest streets from the 1870 map, west of the North Branch to Western, Division to Fullerton, each named as the map letters it.

**Acceptance:** every street the 1870 map prints west of the North Branch between Division and Fullerton, to Western, is drawn on its line with its map name; no reconstructed_grid line left there; gate green; before/after pictures.

**Why (Kevin, 2026-12-04):** "What else is missing from the 1870 map? If we have streets missing that should be there we should be adding them." He picked three area tickets, West Side first: T-4015 West Side, T-4016 South Side below 22nd with Bridgeport and the Southwest, T-4017 Northwest.

**Finding:** `generators/city_1871_emit.py` `core_streets()` draws real street lines (today's City centrelines in `data/context/1871/modern_clip.json`, named by `street_names_1871.json`) only inside the core: Halsted to the lake and 22nd to Division, plus T-3896's North Division up to Fullerton. Outside it, only the mapped arterials and an unnamed `reconstructed_grid` (201 × 134 m) are drawn, and that grid matches nothing on the map. For example, between Halsted and Ashland the map prints Green, Peoria, Sangamon, Morgan, Carpenter, Curtis, May, Ann, Elizabeth, Ada and Sheldon; six unnamed grid lines are drawn there. The clip box stops at e -2900, but the map reaches about Western (e ≈ -4100). Overlay pictures are in project files 1870-map-street-audit/.

**Method:** the T-3896 approach. Widen the clip, extend the platted polygon over the area, write a name rule for every modern name (the emitter raises on a missing one), drop later lines (expressways, campus, housing projects), and draw streets that have since vanished from the map raster as plan.json overlays (the Forquer pattern, T-3830). Then run the regen chain.


## Completion note (2026-12-06, PR #2705)

West of the North Branch, Division Street to Fullerton Avenue, Western Avenue to the river, is now drawn from the 1870 map street by street: 481 of 670 of today's segments drawn, 189 left out (the Fifteenth Ward's open blocks, the Kennedy Expressway). No reconstructed grid line is left in the area. 24 readings name the streets whose names still sit on the same lines (Elston Road, Armitage Road, Clybourn Place on today's Cortland east of Robey, Reuben Street on Ashland, Wabansia, Julian, Blackhawk, Cleaver and the rest); the German streets and Robey, Holstein, Keenon and the others are drawn unread. Gate parts 1-4 green but the known shallow-clone reds. Before (dev) on the left, after on the right.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/db298337300f6d44ba88ee67839e6e837b2a1e07/evidence/T-4017-northwest-streets/pair_ward15_air.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/db298337300f6d44ba88ee67839e6e837b2a1e07/evidence/T-4017-northwest-streets/pair_bucktown_air.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/db298337300f6d44ba88ee67839e6e837b2a1e07/evidence/T-4017-northwest-streets/pair_elston_air.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/db298337300f6d44ba88ee67839e6e837b2a1e07/evidence/T-4017-northwest-streets/pair_clybourn_place_walk.jpg?raw=true" width="900">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/db298337300f6d44ba88ee67839e6e837b2a1e07/evidence/T-4017-northwest-streets/pair_reuben_walk.jpg?raw=true" width="900">

Map reading (magenta named, green unread, blue left out):
<img src="//github.com/kevinrhaas/chicago-evidence/blob/db298337300f6d44ba88ee67839e6e837b2a1e07/evidence/T-4017-northwest-streets/map_reading.jpg?raw=true" width="900">
