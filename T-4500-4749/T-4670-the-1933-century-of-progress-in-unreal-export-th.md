---
id: T-4670
title: The 1933 Century of Progress in Unreal: export the whole fair as 200 m tiles and import it, counted against the web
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

The 1933 Century of Progress in Unreal: export the whole fair as 200 m tiles and import it, counted against the web.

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

**Done:** the whole fair is exported (406 tiles) and imported into its own level. Counted against the web: 95,658,348 triangles, no unexplained difference; 172 of 172 fair buildings are whole as the web draws them. The walk passed 8 of 8 stops (186 m), before the last surface update. 18.0 ms a frame standing, 16.9 ms walking, 8,812 MB at the peak, with one background process of the Mac running.

**Missing:** flower pots, beds and climbing plants stand in both their near and their far form, and 22 pots and 12 beds have only the far one; the count did not catch it. Doors, blinds and cornices of the plain houses need a new import. The paving has no joints. The Sky Ride's distant cables look dashed. A second unchanged import was not tested. The scene keeps the web's clock (Central daylight time), while the scene file says local mean solar time. People and animals are left out, among them 14 greyhound drivers and riders, 35 alligators and 2 chair attendants.

Frame times: editor binary, 1920x1080, not a packaged app.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c0043baa9137e5c8329e0c2894ae6a6f94a0975c/evidence/unreal-2026-12-26/years-fairs-2026-12-27/1933-fair.jpg?raw=true" width="900" alt="The 1933 fair: web on the left, Unreal on the right. The orange ornament is a flaw of the picture tool; in the scene it is red">
