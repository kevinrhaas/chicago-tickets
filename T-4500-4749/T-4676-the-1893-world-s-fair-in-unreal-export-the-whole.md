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
