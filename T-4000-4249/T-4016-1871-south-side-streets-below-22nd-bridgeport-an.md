---
id: T-4016
title: 1871 South Side streets below 22nd, Bridgeport and the Southwest from the 1870 map, each named as the map letters it
state: review
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: 2700
claimed_by: run 12/5/2026, 8:51:03 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T14:51:04.840Z
decision: null
decision_answer: null
---

1871 South Side streets below 22nd, Bridgeport and the Southwest from the 1870 map, each named as the map letters it.

**Acceptance:** every street the 1870 map prints south of 22nd inside the 1869 limits (South Side, Bridgeport, the Southwest) is drawn on its line with its map name; no reconstructed_grid line left there; gate green; before/after pictures.

**Why (Kevin, 2026-12-04):** "What else is missing from the 1870 map? If we have streets missing that should be there we should be adding them." He picked three area tickets, West Side first: T-4015 West Side, T-4016 South Side below 22nd with Bridgeport and the Southwest, T-4017 Northwest.

**Finding:** `generators/city_1871_emit.py` `core_streets()` draws real street lines (today's City centrelines in `data/context/1871/modern_clip.json`, named by `street_names_1871.json`) only inside the core: Halsted to the lake and 22nd to Division, plus T-3896's North Division up to Fullerton. Outside it, only the mapped arterials and an unnamed `reconstructed_grid` (201 × 134 m) are drawn, and that grid matches nothing on the map. For example, between Halsted and Ashland the map prints Green, Peoria, Sangamon, Morgan, Carpenter, Curtis, May, Ann, Elizabeth, Ada and Sheldon; six unnamed grid lines are drawn there. The clip box stops at e -2900, but the map reaches about Western (e ≈ -4100). Overlay pictures are in project files 1870-map-street-audit/.

**Method:** the T-3896 approach. Widen the clip, extend the platted polygon over the area, write a name rule for every modern name (the emitter raises on a missing one), drop later lines (expressways, campus, housing projects), and draw streets that have since vanished from the map raster as plan.json overlays (the Forquer pattern, T-3830). Then run the regen chain.


## Completion note (2026-12-05, PR [#2700](https://github.com/kevinrhaas/chicago/pull/2700))

- From 22nd to 31st Street, Western Avenue to the lake, the streets are now read off the 1870 map: 624 segments drawn, 331 left out (the Sixth Ward's unplatted tract east of Halsted, the expressways).
- Names come from 29 hand readings on lines that keep the name today. Thirty-first is named along the whole map frame. Reuben Street keeps the map's own trace and its South Branch bridge. Below 31st the map frame ends, so that part stays the lattice.
- Kevin's South Side housing audit is folded in. The South is now counted in the 1869 statute's six wards against Sheahan & Upton p. 50, and its lots are filled ward by ward.
- The South now has 16,444 buildings (Edwards: 16,300) and 10,442 dwellings. Wards 5 and 6 meet their 1871 need: 2,798 dwellings against 2,600, and 3,867 against 3,648.
- Wards 1 to 3 (the business centre) and Ward 4 are still short. The business centre's shortfall comes from the store-block counting rule, and that rule is put to Kevin rather than changed here.

| Before (dev) | After |
|---|---|
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/5c638c1ae661aea3f0c5e2b7d170f10b41021cb3/evidence/T-4016-south-side-streets-wards/pair_bridgeport_air.jpg?raw=true" width="860"> ||
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/5c638c1ae661aea3f0c5e2b7d170f10b41021cb3/evidence/T-4016-south-side-streets-wards/pair_ward6_tract_air.jpg?raw=true" width="860"> ||
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/5c638c1ae661aea3f0c5e2b7d170f10b41021cb3/evidence/T-4016-south-side-streets-wards/pair_avenues_air.jpg?raw=true" width="860"> ||

Each picture shows dev on the left and this PR on the right.

Map reading: <img src="//github.com/kevinrhaas/chicago-evidence/blob/5c638c1ae661aea3f0c5e2b7d170f10b41021cb3/evidence/T-4016-south-side-streets-wards/map_reading_1870_south.jpg?raw=true" width="860">
