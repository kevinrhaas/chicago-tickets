---
id: T-4676
title: The 1893 World's Fair in Unreal: export the whole fairgrounds and Midway as 200 m tiles and import them, counted against the web
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

The 1893 World's Fair in Unreal: export the whole fairgrounds and Midway as 200 m tiles and import them, counted against the web.

Kevin, 2026-12-27: "All years including 1933 and 1893 should also be deployed in unreal also"

**Acceptance:**
- The whole scene is exported from the web page as 200 m tiles at the scene's own day and hour, each tile stamped with its source (docs/unreal/TILES.md). Exporting again changes only tiles whose source changed.
- Counts of structures, instances and layers are compared with the scene's own records or the web's own code, not with what the export says of itself. Every difference has a named reason.
- The tiles import into a World Partition level of their own. A second import changes nothing.
- Same-view pictures beside the web at the spawn and at two landmarks, judged against "as good or better than the web".
- One walk passes. Frame time and memory are measured on the Mac with nothing else running.
- What moves on the web (rides, wheels, boats, trains, fountains) stands still in one stated position. People and animals are left out, and listed as missing.

**Not included:** the packaged app (T-4675), people, animals and motion.

## Progress, 2026-12-27 (PR 3430)

**Done:** the whole fairgrounds and Midway are exported for 8 July 1893 and imported into their own level. Counted against the web: 46 kinds, 408,863,131 triangles, no unexplained difference; 209 of 209 fair buildings are whole as the web draws them. A dry run of a second import changes 0 of 525 units. The walk passed 4 of 4 stops (190 m), before the last surface update. 11.7 ms a frame standing, 11.2 ms walking, 9,916 MB at the peak, with one background process of the Mac running.

**Missing:** flags hang as built, a light band shows above the lake, and the basin's sprays are not drawn. The Viking ship is shown from 8 July though it arrived on 12 July. 18 chair attendants and 19 posed people are left out.

Frame times: editor binary, 1920x1080, not a packaged app.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4e7525d23a7d619c847f921e6239b56298193e63/evidence/unreal-2026-12-26/years-fairs-2026-12-27/1893.jpg?raw=true" width="900" alt="The 1893 World's Fair: web on the left, Unreal on the right">
