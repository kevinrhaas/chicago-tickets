---
id: T-4020
title: Keep 1835 Sauganash Hotel Full X-RAY under its 8,900-driver-draw budget
state: claimed
epic: RENDERING
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: run 12/4/2026, 10:12:36 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T04:12:39.853Z
decision: null
decision_answer: null
---

Keep 1835 Sauganash Hotel Full X-RAY under its 8,900-driver-draw budget.

**Acceptance**

- Measure the exact 1835 Sauganash Hotel desktop Full stage 1–2 pose with normal confidence, BY GRADE, and both X-RAY grades after taking and leaving Hiram’s helm. Record native multidraw support, first/settled frame totals, and driver attribution by object and pass.
- Keep the existing 8,900-driver-draw limit and 3,870,000-triangle Full X-RAY limit. Demonstrate ghost pixels and pass ordering survive, the normal view restores, and no street or structure grades are hidden to meet a count.
- Pass desktop stages 1–2 and 13 on the final published artifact. Record at least one focused attribution at the adverse pose as a direct check. The clean full runner has passed this assertion while the same published clean checkout fails the focused pose.

**Measured evidence**

- Exact c8f0c32ac0 PR #2683 content build, desktop 1280×800, 1835 Sauganash Hotel. The single failed assertion measured 11,865 driver draws against 8,900. One ghost pass submitted 63 Three.js renderer calls, with 400 targets, 5,692 opaque skips and 7 ghost skips. The combined driver tally expands multidraw and cannot be reconstructed by subtracting the 63 renderer calls. [Failed content job](https://github.com/kevinrhaas/chicago/actions/runs/47465993355/job/145510672715).
- Exact clean dev 07fa4d346c, canonical checkout publication. The full official stage passed 198 of 198 assertions once. The focused 1835 probe on that same revision measured 6,123 driver draws (393 renderer calls, 3,593,930 triangles) in both normal and BY GRADE. X-RAY first and settled both reached 11,866 driver draws (395 renderer calls, 4,584,506 triangles), 63 ghost renderer calls, and 7 ghost skips. Camera x/y/z 785.2112/5.6800/−59.8732, inferred ghost 0.5, reconstructed ghost 0.25. The narrower local sequence enters the scene, pilots and leaves the schooner, frames the hotel, holds the visual clock, and samples both grades. It does not replay all preceding stage actions. [Passing official clean job](https://github.com/kevinrhaas/chicago/actions/runs/47473787217/job/145528325567).
- At this clean pose, the ordinary and ghost color submissions combined for `structures:merged` rose from 3,283 to 6,565 driver draws and `terrain_base__e1834_harbor_cut` from 98 to 3,270. Shadow-material draws fell from 1,296 to 68. Instrumenting renderBufferDirect accounted for all 11,866 driver draws. Check the separate pass tallies and the color materials used when leaving out instances before selecting a renderer change.
- T-2646, T-2863 and T-3655 are closed. The original mechanism, earlier renderer-call calibration and stage-13 triangle regression are distinct. T-2981 established the current driver budget. T-3991 retains its release-gate record. This ticket is open for shared renderer investigation.
