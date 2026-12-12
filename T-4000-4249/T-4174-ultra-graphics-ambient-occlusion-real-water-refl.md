---
id: T-4174
title: Ultra graphics: ambient occlusion, real water reflections and finer sun shadows for strong computers
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: null
pr: null
claimed_by: run 12/12/2026, 1:52:47 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-12T19:52:48.584Z
decision: null
decision_answer: null
---

Ultra graphics: ambient occlusion, real water reflections and finer sun shadows for strong computers.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

Kevin 2026-12-12 asked whether the app uses ray tracing to look hyper-real, and said "Yes let's do it" to an opt-in Ultra setting for strong computers (beside the path-traced stills of T-4173).

**Acceptance:**
- Settings › Graphics › Scene detail gains **Ultra**: Full detail plus screen-space ambient occlusion (contact shadows in corners, under eaves, at wall feet and under people, tinted by bounce colour), screen-space reflections on water (banks, hulls, bridges in the lake and river, broken by the ripples; the 1871 river stays mostly opaque per T-4145), and a finer sun shadow map.
- Opt-in only: Auto never picks it; not offered on phones, tablets, headsets or low-memory devices. A weak computer (UHD 630 class) may pick it, never gets it by default.
- Light, Balanced and Full draw pixel-for-pixel as before (checked against dev).
- People, horses, carriages and wagons are untouched (core).
- WebGPU is out of scope: the app is WebGL2 on three.js; the browser's real-time ray tracing is not available to it.
