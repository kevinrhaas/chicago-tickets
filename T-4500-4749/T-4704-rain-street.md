---
id: T-4704
title: Give wet streets more convincing puddle reflections
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-27
pr: 3422
claimed_by: Chicago street detail 2026-12-27T23:23:57.367Z
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T03:10:29Z
claimed_run: null
claimed_at: 2026-12-27T23:23:57.367Z
decision: null
decision_answer: null
group: T-4704,T-4705,T-4706
---

Owner requested the next realism improvements in parallel with matched before-and-after comparisons and merge to dev when green.

**Acceptance**

Improve wet-ground detail and the transition into puddles without changing dry streets. Compare the same rendered scene in wet and dry conditions. Include a reproducible check. Document the limits of controlled tests.

## Review

[PR #3422](https://github.com/kevinrhaas/chicago/pull/3422) · [Six matched comparisons](https://github.com/kevinrhaas/chicago-evidence/tree/b7cd90638ccb14de9dffa91a772e8d8ff83fd7e0/evidence/street-details-3422)

Nine focused checks passed. Full gate and moving frames required for dev. Physical device performance remains unverified.
