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
pr: null
claimed_by: null
blocked_on: Unreal on the owner's Mac only (UE 5.8.2, renderers/unreal/web_slice); worked from the Unreal thread, not by the remote web worker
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
