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

## Progress, 2026-12-28 (PRs 3430 and 3439, and the flower colours to follow)

**Done:** the whole fair is exported (406 tiles) and imported into its own level, and the count against the web has no unexplained difference; 172 of 172 fair buildings are whole as the web draws them. Every pot, bed, climber and flower stands once, in its close form: 11,373 of 11,373. Flower colours reach the petals alone (37,214 of 37,214 garden triangles as on the web), and the driving cars' paint ends at the body. The plain houses have their doors, blinds and cornices. A second import of the export before the flower colours changed nothing. The walk passed 8 of 8 stops (186 m) on an earlier import and was not repeated.

**Frame times on the present level:** 18.5 ms standing, 16.6 ms walking (medians; slowest walking frame 65 ms), 8,771 MB at the peak. Editor binary, 1920x1080, one run, not a packaged app. Standing it does not reach 60 frames a second.

**Missing:** the paving has no joints. The Sky Ride's distant cables looked dashed in the earlier walk. Lawns and ticket boxes are lighter than on the web. From afar the web changes beds to simple mounds; Unreal keeps the close form. The scene keeps the web's clock (Central daylight time), while the scene file says local mean solar time. People and animals are left out, among them 14 greyhound drivers and riders, 35 alligators and 2 chair attendants.

Flowers by the Hall of Science, web on the left, Unreal on the right:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/577cc67fc8796a69c3328cf221de7b251b8fe28a/evidence/unreal-2026-12-26/years-surfaces-2026-12-28/1933-flowers.jpg?raw=true" width="900" alt="A flower pot and bed by the Hall of Science: web on the left, Unreal on the right">

Four views: web, before, now:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/577cc67fc8796a69c3328cf221de7b251b8fe28a/evidence/unreal-2026-12-26/years-surfaces-2026-12-28/1933-whole-web-before-now.jpg?raw=true" width="900" alt="The 1933 fair in four views: web, before and now">
