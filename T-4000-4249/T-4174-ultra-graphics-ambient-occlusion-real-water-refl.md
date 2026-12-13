---
id: T-4174
title: Ultra graphics: ambient occlusion, real water reflections and finer sun shadows for strong computers
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-13
pr: 2896
claimed_by: run 12/12/2026, 1:52:47 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T07:56:39Z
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
- Opt-in only: Auto never picks it; not offered on phones, tablets, headsets, low-memory devices or weak/integrated-graphics computers (UHD 630 class).
- Light, Balanced and Full draw pixel-for-pixel as before (checked against dev).
- People, horses, carriages and wagons are untouched (core).
- WebGPU is out of scope: the app is WebGL2 on three.js; the browser's real-time ray tracing is not available to it.

## Completion (13 December 2026, PR 2896, merged to dev as 7b14ec7d1)

Ultra is the top choice under Settings › Graphics › Scene detail on a strong computer: shade in corners (ambient occlusion), reflections on the water, and the sun's shadow map half again as fine (6144, 7.8 cm a texel). It is never offered on a phone, tablet, headset, low-memory or weak/integrated-graphics computer, and Auto never picks it. Full and Light are pixel-identical to dev; Balanced differs only by its own run-to-run noise. Scripts turn it on with `window.__chicago4d.setUltra(true)` at Full, or `?ultra=1`. Measured only in SwiftShader; a real-GPU timing on the Mac is still to do.

Before (Full) and after (Ultra), 1835, the river by the ships:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3340822cf90e60246aa96e9e98c5aadf6f21e3b3/evidence/T-4174/river-full.png?raw=true" width="640">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3340822cf90e60246aa96e9e98c5aadf6f21e3b3/evidence/T-4174/river-ultra.png?raw=true" width="640">

Before (Full) and after (Ultra), 1871, Lake and Clark:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3340822cf90e60246aa96e9e98c5aadf6f21e3b3/evidence/T-4174/clark-full.png?raw=true" width="640">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3340822cf90e60246aa96e9e98c5aadf6f21e3b3/evidence/T-4174/clark-ultra.png?raw=true" width="640">

The new choice in Settings:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3340822cf90e60246aa96e9e98c5aadf6f21e3b3/evidence/T-4174/settings.png?raw=true" width="640">
