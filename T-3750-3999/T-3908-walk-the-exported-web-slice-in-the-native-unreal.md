---
id: T-3908
title: Walk the exported web slice in the native Unreal app: the slice's ground, streets and buildings with collision, spawn at the web camera, packaged Mac build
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

Walk the exported web slice in the native Unreal app: the slice's ground, streets and buildings with collision, spawn at the web camera, packaged Mac build.

**Acceptance:** (a) The native app (renderers/unreal, ChicagoWalker) loads a web slice level: terrain and streets with collision, buildings with complex collision, spawn at the web camera. (b) Packaged Apple Silicon build via build_mac.py with the slice; walk test passes (CHICAGO_WALK_TEST_RESULT PASS) and a 2-minute manual walk route from the Glessner front door to the stable is recorded. (c) Receipt with source commit, slice stamp and frame time on the owner's Mac.

Plan: "Server, cloud GPU and engine plan" (https://claude.ai/artifact/WVnQ7RSiUkoSNuVZECFqtE), tab "Stage 3 start: Unreal". Owner, 2026-11-30, in the Unreal thread: "1 yes" (file the Stage 3 tickets). Mac/Unreal only: built with renderers/unreal/web_slice (branch claude/unreal-web-slice) on the owner's Mac, UE 5.8.2; a remote web worker cannot do or accept it.

## Merged progress, December 2, 2026

[PR #2584](https://github.com/kevinrhaas/chicago/pull/2584) merged the walkable slice builder and recorded a packaged Apple Silicon test that walked 39 m south along Prairie Avenue. The recorded two-minute Glessner front-door-to-stable walk and the receipt with the slice stamp and frame time on the Mac are still needed to close this ticket.
