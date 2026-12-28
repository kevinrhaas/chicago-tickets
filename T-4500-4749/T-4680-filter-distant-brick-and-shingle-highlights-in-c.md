---
id: T-4680
title: Filter distant brick and shingle highlights in Chicago 1835
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-27
pr: 3407
claimed_by: Chicago materials and lamps review 12/27/2026, 2:08:37 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T01:33:23Z
claimed_run: null
claimed_at: 2026-12-27T20:08:41.154Z
decision: null
decision_answer: null
group: T-4679,T-4680,T-4681
---

Filter distant brick and shingle highlights in Chicago 1835.

Requested by the owner on 27 December 2026 as part of the [Filament](https://github.com/google/filament) review. Keep the Three.js renderer.

**Acceptance**

Filter roughness at the smaller mip levels for Chicago 1835 brick and weathered shingles from their normal maps. Preserve the source, packed channels and resolution. Compare matched views and verify the compressed derivatives. Include repeatable checks and matched before and after evidence. Report device and scene limitations. Target dev through a green pull request.

[Matched before and after renders and test notes](https://github.com/kevinrhaas/chicago-evidence/tree/06ad65065539b39898f54e3a296b0324470413f2/evidence/filament-2026-12-27)
