---
id: T-3907
title: Make the Unreal Glessner block look better than the web: full-detail masters on Nanite, Lumen light and shade matched to the scene hour, real stone, brick, asphalt and grass surfaces
state: blocked-tech
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-30
closed: null
pr: 3385
claimed_by: null
blocked_on: the owner's judgement of the web and Unreal pairs in PR 3385 (part d); parts a to c are merged
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Make the Unreal Glessner block look better than the web: full-detail masters on Nanite, Lumen light and shade matched to the scene hour, real stone, brick, asphalt and grass surfaces.

**Acceptance:** (a) The 1904 slice at Prairie and 18th (renderers/unreal/web_slice, camera at the glessner_house anchor) uses the committed full-detail GLB masters for every structure in the slice, placed by the web's own placement (buildings.js matrixOf), Nanite on, instead of the web's batched copies. (b) Lumen GI and reflections, virtual shadow maps, sky and exposure set from the scene's date and hour, with deep tree shade as on the web. (c) Unreal materials for street (asphalt, brick, macadam), walks, curbs, lawn and ground replace the web shader patches the export names as unsupported. (d) Receipt: web vs Unreal side-by-side at three Glessner tour anchors (front, north wall, great arch), owner judges whether Unreal is better; columns and arch read cleanly at the front door.

Plan: "Server, cloud GPU and engine plan" (https://claude.ai/artifact/WVnQ7RSiUkoSNuVZECFqtE), tab "Stage 3 start: Unreal". Owner, 2026-11-30, in the Unreal thread: "1 yes" (file the Stage 3 tickets). Mac/Unreal only: built with renderers/unreal/web_slice (branch claude/unreal-web-slice) on the owner's Mac, UE 5.8.2; a remote web worker cannot do or accept it.

## Progress, 2026-12-27 (PR 3385)

Parts (a) to (c) are merged: 160 full-detail masters on Nanite, light from the scene's own hour, and Unreal surfaces for street, walk, curb, lawn and stone. The four web and Unreal pairs for part (d) are in [PR 3385](https://github.com/kevinrhaas/chicago/pull/3385). **What is left is the owner's judgement of those pairs.** Known gaps: window blinds, pinker granite, the stable door is shut, coarser elm bark.

## State of the work on 2026-12-27 (PR 3385); not complete

Parts (a) to (c) are merged. **Part (d) is open: the owner has not judged the pictures yet.** An earlier version of this note, up for a few minutes on 2026-12-27, took a message of the owner's as that judgement: "Unreal look as good or better than the web". The next message was "We want to maintain both", so it may have been the goal for this work instead. The owner has not said which.

### Before and after, both from packaged apps
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/242bebeb7493fe9b3c3431f37cf2323f1a2df404/evidence/unreal-2026-12-26/walk/1904-1-front-door-before-after.jpg?raw=true" width="900" alt="The Glessner House front door in Unreal, before and after">

### Web on the left, Unreal on the right
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/907272203be52416eb7faddf462a3ce04a9578f2/evidence/unreal-2026-12-26/look/1904-front_door-web-and-unreal.jpg?raw=true" width="900" alt="Front door, web and Unreal">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/907272203be52416eb7faddf462a3ce04a9578f2/evidence/unreal-2026-12-26/look/1904-great_arch-web-and-unreal.jpg?raw=true" width="900" alt="Great arch, web and Unreal">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/907272203be52416eb7faddf462a3ce04a9578f2/evidence/unreal-2026-12-26/look/1904-north_wall-web-and-unreal.jpg?raw=true" width="900" alt="North wall, web and Unreal">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/907272203be52416eb7faddf462a3ce04a9578f2/evidence/unreal-2026-12-26/look/1904-front-web-and-unreal.jpg?raw=true" width="900" alt="Front, web and Unreal">

**What changed:** all 160 buildings of the block are the full-detail models on Nanite; sun, shade and exposure follow the scene's own date and hour; streets, walks, curbs, lawn, brick, stone and slate have Unreal surfaces; every street elm has its near model.

**Small differences that remain:** window blinds are missing, the granite is pinker, the stable door is shut, the maid's apron has dark patches, and the elm bark is coarser.

The whole years (T-3910) fall short of the web in more places, such as dark tree crowns.
