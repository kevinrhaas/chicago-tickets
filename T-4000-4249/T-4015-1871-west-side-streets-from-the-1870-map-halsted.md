---
id: T-4015
title: 1871 West Side streets from the 1870 map, Halsted to Western and Division to 22nd, each named as the map letters it
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-05
pr: 2694
claimed_by: run 12/4/2026, 6:57:36 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-05T08:28:57Z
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


**Completion (2026-12-05, PR #2694):**
- Between Halsted and Western, Division and 22nd, the 1871 city is now drawn segment by segment from today's centrelines, checked against the 1870 map: 2,101 segments drawn and 344 left out where the map prints unbroken blocks.
- Names come from 164 hand readings of the map's lettering. 139 drawn segments lie beyond any lettering and stay unnamed.
- Blue Island Avenue north of Twelfth and Sixteenth Street west of the yards are drawn as overlays.
- 35 churches and directory works were moved off the new streets.
- No reconstructed_grid line is left in the area.
- Gate parts 1 to 8 are green.
- The map's streets that no line of today follows (Eleventh, Snider, Hope, Kendall, Nixon, Plumb, Spruce among them) are named in L-1871-street-network as not drawn yet.

Before / after, North Ann Street from Lake (1871):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/026b8ce1d3c883a6fffd532115108e5b3c7b5107/evidence/west-side-streets-2026-12-05/desktop-before-1-ann-street-north-from-lake.jpg?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/026b8ce1d3c883a6fffd532115108e5b3c7b5107/evidence/west-side-streets-2026-12-05/desktop-1-ann-street-north-from-lake.jpg?raw=true" width=420>

Before / after, South Pauline Street from Tyler:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/026b8ce1d3c883a6fffd532115108e5b3c7b5107/evidence/west-side-streets-2026-12-05/desktop-before-2-pauline-street-south-from-tyler.jpg?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/026b8ce1d3c883a6fffd532115108e5b3c7b5107/evidence/west-side-streets-2026-12-05/desktop-2-pauline-street-south-from-tyler.jpg?raw=true" width=420>

Before / after, the Map, Halsted to Western:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/026b8ce1d3c883a6fffd532115108e5b3c7b5107/evidence/west-side-streets-2026-12-05/desktop-before-5-map-west-side.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/026b8ce1d3c883a6fffd532115108e5b3c7b5107/evidence/west-side-streets-2026-12-05/desktop-5-map-west-side.png?raw=true" width=420>
