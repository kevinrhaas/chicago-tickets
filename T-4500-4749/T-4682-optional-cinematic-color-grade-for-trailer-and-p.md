---
id: T-4682
title: Optional cinematic color grade for trailer and projection views
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-27
pr: 3408
claimed_by: Chicago lighting review 12/27/2026, 2:08:29 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-27T20:49:19Z
claimed_run: null
claimed_at: 2026-12-27T20:08:36.488Z
decision: null
decision_answer: null
group: T-4677,T-4678,T-4682
---

Optional cinematic color grade for trailer and projection views.

Requested by the owner on 27 December 2026 as part of the [Filament](https://github.com/google/filament) review. Keep the Three.js renderer.

**Acceptance**

Add a reversible color grade for Ultra trailer and projection captures using existing postprocessing. Keep ordinary exposure, historic material records, confidence colors, and regular phone rendering unchanged. Compare at the same camera and time. Include repeatable checks and matched before and after evidence. Report device and scene limitations. Target dev through a green pull request.

[Matched before and after renders and test notes](https://github.com/kevinrhaas/chicago-evidence/tree/06ad65065539b39898f54e3a296b0324470413f2/evidence/filament-2026-12-27)
