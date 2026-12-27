---
id: T-1475
title: Port map navigation and place inspection to the Unreal preview
state: done
epic: PIPELINE
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: T-1356
opened: 2026-09-20
closed: 2026-12-27
pr: 3383
claimed_by: null
blocked_on: Qualified Unreal executor and approved runtime provenance contract; use T-1473 placement and T-1360 street receipts for navigation routes
needs_bake: false
closed_at: 2026-12-27T09:27:31Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Owner request, 2026-09-20: bring navigation and the web application's interaction features into Unreal. Parent: T-1356. First bounded slice: map/search/place selection and source-aware inspection; remaining time/epoch and interaction features stay visible in the parity matrix.

**Executor: LOCAL / QUALIFIED UNREAL ONLY.** A remote worker may inventory web controls and prepare runtime-safe data, but completion requires packaged UI/input tests on an engine-capable runner. Hold for a reviewed runtime provenance contract and current engine access. Route acceptance uses T-1473 placement and the applicable T-1360 road corridor; do not imply an AI NavMesh is required merely to reproduce first-person navigation.

## Acceptance — find and inspect a place in the native app

1. Inventory the current web navigation and interaction flows at a pinned revision: movement/camera, compass/street labels/unit settings, inset/full map orientation/player marker, route-guided travel and pace controls, search/filter, place selection, information/source/confidence cards, reset/bookmarks or travel controls where present, settings/help, and time/epoch navigation. Mark what exists natively, what this slice implements, and what remains. Match user-visible behavior rather than invent unrelated game menus.
2. Implement map/player location, search for a named place, select it, and open a readable place card with source citations and confidence/review status from approved runtime sidecars. Do not expose private research files. Preserve missing/conjectural status. Show unavailable features honestly; do not provide decorative controls that do nothing.
3. Verify mouse capture/release, keyboard focus and input conflicts: typing in search must not walk the character; closing menus returns control predictably; pause/back/restart/quit behavior is documented. Check readable UI at two window sizes and keyboard operation. Any optional jump-to-place action is distinct from normal walking tests, with safe spawn and no persistent ghost/fly mode.
4. In a packaged build, locate a known building, navigate a verified route, inspect its card/citations, return to play and reset. Test missing search results, missing provenance and selected-place changes without stale UI. Record visual/input receipts and remaining web differences.
5. Hand off one bounded successor for remaining compass/map/travel/pace controls, time/epoch switching and confidence/interaction parity in this same band. A single-date app with search is not complete web parity; keep T-1356 open until each inventory row has evidence or an explicit owner-accepted deferral.

**Budget exception:** Owner explicitly requested navigation in addition to builds, placement and flora; this is a separately testable first UI slice.

## Completion note (PR 3383)

The Unreal preview has a map, a name search and place cards. The tests ran in packaged apps.

### Before: the app had no map, and Esc quit it. After: M opens the map, E inspects, Esc pauses
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/242bebeb7493fe9b3c3431f37cf2323f1a2df404/evidence/unreal-2026-12-26/walk/1904-1-front-door-before-after.jpg?raw=true" width="900" alt="The start of the walk before and after; the help line now offers inspect, map and pause">

### After
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/5c5f55ebf3adedbce4239b5a5aed10314a45f795/evidence/unreal-2026-12-26/map/1904-search-and-card.png?raw=true" width="900" alt="1904: a search and the card of the place it found">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/5c5f55ebf3adedbce4239b5a5aed10314a45f795/evidence/unreal-2026-12-26/map/1904-after-the-jump.png?raw=true" width="900" alt="1904: standing at the place after the jump">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/5c5f55ebf3adedbce4239b5a5aed10314a45f795/evidence/unreal-2026-12-26/map/1835-map-960x600.png?raw=true" width="700" alt="1835: the map at 960 by 600">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/5c5f55ebf3adedbce4239b5a5aed10314a45f795/evidence/unreal-2026-12-26/map/1835-card-960x600.png?raw=true" width="700" alt="1835: a place card at 960 by 600">

| Asked for | Result |
|---|---|
| 1. Inventory of the web's flows | `docs/unreal/WEB-INTERACTION-INVENTORY.md` |
| 2. Map, search, card with citations and review status | in the 1904 and 1835 apps |
| 3. Focus and input | typing does not walk; Esc closes, then pauses, and never quits; checked at 960x600, 1280x720 and 1920x1080 |
| 4. Find, walk a verified route, inspect, return, reset | all 12 map checks pass, and the route from the Glessner front door to the stable passes 10 of 10 stops, in the same packaged 1904 app |
| 5. One successor | T-4666 |

**Not native yet:** people, businesses, photos, routes, filters, the confidence view, year and time. `docs/unreal/PARITY.md` keeps them open under T-1356. Nobody has yet tried looking around with a real mouse after closing the map; the tests must not take the Mac's mouse.
