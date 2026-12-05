---
id: T-4015
title: 1871 West Side streets from the 1870 map, Halsted to Western and Division to 22nd, each named as the map letters it
state: claimed
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: run 12/4/2026, 6:57:36 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T00:57:37.271Z
decision: null
decision_answer: null
---

1871 West Side streets from the 1870 map, Halsted to Western and Division to 22nd, each named as the map letters it.

**Acceptance:** every street the 1870 map prints between Halsted and Western, Division and 22nd, is drawn on its line and carries the name the map letters, or its liberty says why not; no reconstructed_grid line is left in that area; the gate is green; before/after pictures at street level and on the Map.

**Why (Kevin, 2026-12-04):** "What else is missing from the 1870 map? If we have streets missing that should be there we should be adding them." He picked three area tickets, West Side first: T-4015 West Side, T-4016 South Side below 22nd with Bridgeport and the Southwest, T-4017 Northwest.

**Finding:** `generators/city_1871_emit.py` `core_streets()` draws real street lines (today's City centrelines in `data/context/1871/modern_clip.json`, named by `street_names_1871.json`) only inside the core: Halsted to the lake and 22nd to Division, plus T-3896's North Division up to Fullerton. Outside it, only the mapped arterials and an unnamed `reconstructed_grid` (201 × 134 m) are drawn, and that grid matches nothing on the map. For example, between Halsted and Ashland the map prints Green, Peoria, Sangamon, Morgan, Carpenter, Curtis, May, Ann, Elizabeth, Ada and Sheldon; six unnamed grid lines are drawn there. The clip box stops at e -2900, but the map reaches about Western (e ≈ -4100). Overlay pictures are in project files 1870-map-street-audit/.

**Method:** the T-3896 approach. Widen the clip, extend the platted polygon over the area, write a name rule for every modern name (the emitter raises on a missing one), drop later lines (expressways, campus, housing projects), and draw streets that have since vanished from the map raster as plan.json overlays (the Forquer pattern, T-3830). Then run the regen chain.

