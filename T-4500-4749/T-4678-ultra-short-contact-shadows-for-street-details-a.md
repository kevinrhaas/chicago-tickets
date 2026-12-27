---
id: T-4678
title: Ultra short contact shadows for street details and wheels
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: null
pr: null
claimed_by: Chicago lighting review 12/27/2026, 2:08:29 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-27T20:08:36.488Z
decision: null
decision_answer: null
group: T-4677,T-4678,T-4682
---

Ultra short contact shadows for street details and wheels.

Requested by the owner on 27 December 2026 as part of the [Filament](https://github.com/google/filament) review. Keep the Three.js renderer.

**Acceptance**

Test sun-directed short-range contact shadows under wheels and architectural edges in Ultra. Bound sampling, reject missing depth, and fade with distance and at night. Keep existing foot shading intact. Include repeatable checks and matched before and after evidence. Report device and scene limitations. Target dev through a green pull request.
