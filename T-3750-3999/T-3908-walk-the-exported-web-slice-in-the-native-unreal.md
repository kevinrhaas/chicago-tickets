---
id: T-3908
title: Walk the exported web slice in the native Unreal app: the slice's ground, streets and buildings with collision, spawn at the web camera, packaged Mac build
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-30
closed: 2026-12-27
pr: 3389
claimed_by: null
blocked_on: Unreal on the owner's Mac only (UE 5.8.2, renderers/unreal/web_slice); worked from the Unreal thread, not by the remote web worker
needs_bake: false
closed_at: 2026-12-27T12:16:01Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Walk the exported web slice in the native Unreal app: the slice's ground, streets and buildings with collision, spawn at the web camera, packaged Mac build.

**Acceptance:** (a) The native app (renderers/unreal, ChicagoWalker) loads a web slice level: terrain and streets with collision, buildings with complex collision, spawn at the web camera. (b) Packaged Apple Silicon build via build_mac.py with the slice; walk test passes (CHICAGO_WALK_TEST_RESULT PASS) and a 2-minute manual walk route from the Glessner front door to the stable is recorded. (c) Receipt with source commit, slice stamp and frame time on the owner's Mac.

Plan: "Server, cloud GPU and engine plan" (https://claude.ai/artifact/WVnQ7RSiUkoSNuVZECFqtE), tab "Stage 3 start: Unreal". Owner, 2026-11-30, in the Unreal thread: "1 yes" (file the Stage 3 tickets). Mac/Unreal only: built with renderers/unreal/web_slice (branch claude/unreal-web-slice) on the owner's Mac, UE 5.8.2; a remote web worker cannot do or accept it.

## Merged progress, December 2, 2026

[PR #2584](https://github.com/kevinrhaas/chicago/pull/2584) merged the walkable slice builder and recorded a packaged Apple Silicon test that walked 39 m south along Prairie Avenue. The recorded two-minute Glessner front-door-to-stable walk and the receipt with the slice stamp and frame time on the Mac are still needed to close this ticket.

## Completion note (PR 3389)

The packaged 1904 Mac app walks from the Glessner House's front door, through the porte-cochere and courtyard and back, to the stable: 10 of 10 stops, 174 m in 134 s, on foot with the ordinary walking controls.

**[Watch the walk, 2 minutes 33 seconds](https://github.com/kevinrhaas/chicago-evidence/blob/5eb1b78b7443f48ed3257e3d223825c7afc75ccb/evidence/unreal-2026-12-26/walk/1904-glessner-door-to-stable-film.mp4?raw=true)**

### Before and after, both from packaged apps
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/242bebeb7493fe9b3c3431f37cf2323f1a2df404/evidence/unreal-2026-12-26/walk/1904-1-front-door-before-after.jpg?raw=true" width="900" alt="The Glessner House front door, before and after">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/242bebeb7493fe9b3c3431f37cf2323f1a2df404/evidence/unreal-2026-12-26/walk/1904-2-prairie-avenue-walk-before-after.jpg?raw=true" width="900" alt="The Prairie Avenue walk, before and after">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/242bebeb7493fe9b3c3431f37cf2323f1a2df404/evidence/unreal-2026-12-26/walk/1904-3-stable-before-after.jpg?raw=true" width="900" alt="The stable, before and after">

### The final walk
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/5eb1b78b7443f48ed3257e3d223825c7afc75ccb/evidence/unreal-2026-12-26/walk/1904-film-sheet.jpg?raw=true" width="900" alt="Twelve moments of the final walk">

| | Result |
|---|---|
| Source | dev `069294d936ca57d71859278dcff5c6435ede224a`, built and walked by `build_latest_app.py` |
| Slice | 1904, 200 m each way from (1410.12, -3218.01), 160 buildings with full-detail models |
| Frame time, quiet M5 Max with 48 GB, 1600x900 | 9.6 ms mean, 16.0 ms at the 95th percentile, 18.8 ms at the 99th, 38.6 ms worst |
| Lawn, fixed 30, 60, 120 and 240 frames a second | 12 of 12 crossings pass; the earlier app failed 7 of 12 |
| Walls and coping | stop the walker where they did before; at the wall with vines, 2 cm closer |

The film, the lawn and the wall tests were made on the build of 05:41 from the pull request's own code. The route result and the timings are from the dev build.

**Known faults**
- About 2 frames in 100 take longer than 16.7 ms, so it is not a perfectly steady 60 frames a second.
- Fences in the slice have no collision.
- One run of an earlier app at a forced 240 frames a second crashed inside Unreal's renderer after 90 seconds (`UploadDataProxy == nullptr`). It has not been seen again or investigated.
- A shrub near the end of 18th Street has leaves far too large.
