---
id: T-3910
title: Whole years in Unreal: export each scene in 200 m tiles into World Partition levels for 1812, 1835, 1871 and 1904, re-exported when the data changes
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

Whole years in Unreal: export each scene in 200 m tiles into World Partition levels for 1812, 1835, 1871 and 1904, re-exported when the data changes.

**Acceptance:** (a) The exporter writes a whole scene as 200 m tiles with stamps (heightfield, records, source commit) per docs/GLB-CONTRACT.md § Layers drawn at load; trees, flora and crowds as prototype meshes plus instance lists imported as instanced foliage (Unreal's glTF reader has no EXT_mesh_gpu_instancing). (b) Unreal World Partition level per year: 1812, 1835, 1871, 1904. (c) A data change re-exports only the tiles whose stamp changed. (d) Frame time and memory measured on the owner's Mac per year.

Plan: "Server, cloud GPU and engine plan" (https://claude.ai/artifact/WVnQ7RSiUkoSNuVZECFqtE), tab "Stage 3 start: Unreal". Owner, 2026-11-30, in the Unreal thread: "1 yes" (file the Stage 3 tickets). Mac/Unreal only: built with renderers/unreal/web_slice (branch claude/unreal-web-slice) on the owner's Mac, UE 5.8.2; a remote web worker cannot do or accept it.
