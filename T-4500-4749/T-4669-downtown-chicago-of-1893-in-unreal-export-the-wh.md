---
id: T-4669
title: Downtown Chicago of 1893 in Unreal: export the whole scene as 200 m tiles and import it, counted against the web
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

Downtown Chicago of 1893 in Unreal: export the whole scene as 200 m tiles and import it, counted against the web.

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

**Done:** the whole scene is exported as 200 m tiles for 8 July 1893 and imported into its own level. Counted against the web's records and code: 18 kinds, 8,333,548 triangles, no unexplained difference. The walk passed 4 of 4 stops (243 m). 10.9 ms a frame standing, 9.6 ms walking, 7,954 MB at the peak.

**Missing:** a second import that changes nothing is not proven. The street and shaded brick are lighter and warmer than on the web. 73 people are left out.

Frame times: editor binary, 1920x1080, not a packaged app.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4e7525d23a7d619c847f921e6239b56298193e63/evidence/unreal-2026-12-26/years-fairs-2026-12-27/downtown.jpg?raw=true" width="900" alt="Downtown 1893: web on the left, Unreal on the right">
