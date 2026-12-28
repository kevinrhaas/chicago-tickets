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

## Still missing: smoke, flames and glowing coal in 1871 (2026-12-28)

On the web the blocks that burned on the night of Saturday 7 October 1871 still smoke on Sunday. Heaps of coal glow and small flames stand on them. Unreal has the same ruins, heaps, chimneys and charred ground (T-3910), but nothing there smokes, burns or glows, so the year loses its strongest sign of what is about to happen.

What it needs:
- The exporter writes a list of the sources the web draws in `saturday-fire-1871.js` and `saturday-fire-view.js`: for each its place, radius, kind (smoke, thin smoke, flame, sparks, glowing coal) and strength at the hour the year stands at. Nothing is placed by hand.
- One smoke effect and one flame effect in Unreal, placed from that list and loaded with their tiles. Smoke drifts with the web's wind, from the south-west.
- A glowing coal surface for the heaps the web lets glow, from the same numbers as the web's shader.

Done when:
- The number of sources of each kind equals the web's, or the difference has a named reason.
- A second import changes nothing.
- Frame time (median, slowest 5%) and memory are measured with and without them at the mill (e -141, n -1036), and written here before they are kept.
- Pictures of the mill, the coal heaps and the street, web beside Unreal, are in this ticket.

Not included: the Great Fire itself (Sunday evening and after), light from the flames on buildings, sound, people.
