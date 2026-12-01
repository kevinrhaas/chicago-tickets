---
id: T-3909
title: Animated people in Unreal: export portable humans with skeleton and clips, drive them from the web's day schedules
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-30
closed: 2026-12-01
pr: 2593
claimed_by: null
blocked_on: Unreal on the owner's Mac only (UE 5.8.2, renderers/unreal/web_slice); worked from the Unreal thread, not by the remote web worker
needs_bake: false
closed_at: 2026-12-01T09:01:29Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Animated people in Unreal: export portable humans with skeleton and clips, drive them from the web's day schedules.

**Acceptance:** (a) Figures in a slice export carry their skeleton and their current clips (glTF skins and animations) instead of a frozen pose; Unreal imports them as skeletal meshes with an animation blueprint for idle and walk. (b) Their positions and routes follow the web's day schedules (humans.js / days) for the scene hour. (c) Uses the portable-humans assets only, under the AGENTS.md 2026-10-16 ruling; no figure invented outside that pipeline. (d) Side-by-side and a short clip at the Glessner corner.

Plan: "Server, cloud GPU and engine plan" (https://claude.ai/artifact/WVnQ7RSiUkoSNuVZECFqtE), tab "Stage 3 start: Unreal". Owner, 2026-11-30, in the Unreal thread: "1 yes" (file the Stage 3 tickets). Mac/Unreal only: built with renderers/unreal/web_slice (branch claude/unreal-web-slice) on the owner's Mac, UE 5.8.2; a remote web worker cannot do or accept it.
