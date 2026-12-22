---
id: T-4532
title: Ultra lighting across years — add per-scene controls and repeatable comparison runs
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: null
pr: null
claimed_by: run 12/22/2026, 3:42:41 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T21:42:42.237Z
decision: null
decision_answer: null
group: T-4532,T-4536,T-4537,T-4538
---

Ultra lighting across years — add per-scene controls and repeatable comparison runs.

**Acceptance:** An Ultra user can compare a scene with and without the new lighting at the same pose. Each scene can be disabled independently without changing anyone's saved detail setting. This ticket enables no additional scene.

## Dependencies and scope

Build on T-4507 once the 1904 pilot is integrated. Preserve its original Ultra comparison and make the selector explicit for `1812`, `1835`, `1871`, `1893`, `1893_downtown`, `1904` and `1933`. Treat the two 1893 scenes separately. Unknown scenes default to the established lighting. T-4536, T-4537 and T-4538 can then proceed independently.

## Checks every rollout uses

- Save a baseline and candidate at the same commit, camera, hour, weather and exposure. Hold other effects constant. Compare the original Ultra, shadows alone and the combined result, then walk both directions through the shadow blend and turn toward the sun. Check at least one night view.
- Check close detail, distance, glass at shallow angles and reflections near screen edges. Require no abrupt bands, double shadows, visible crawling on stationary surfaces or false reflections on water and transparent panes. Preserve documented materials, confidence overlays, evidence links and dated geometry.
- Record the device, resolution, median and p95 frame time, draw calls, triangles, texture memory and errors for the same route on an Ultra-capable GPU. Compare with existing scene budgets. Document any measured regression and its disposition. Software captures can demonstrate correctness only. Retain the original lighting if a scene exceeds its budget.
- Switch years, change detail, enter XR where available and turn Ultra off. Verify no extra shadow map on mobile, lower tiers or XR, no resource growth after repeated switches and no breakage of the original water or occlusion effects. Exercise both desktop and phone entry checks. Test disabling one scene and confirm the others are unchanged.
- Attach the matched views, measurements and result per scene. Keep any failing scene disabled and record the failing stand and rollback check on its own rollout ticket.
