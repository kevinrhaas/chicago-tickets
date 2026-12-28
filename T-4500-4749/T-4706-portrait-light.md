---
id: T-4706
title: Give close faces more lifelike light and material response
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

Show a visible improvement to a close adult figure on the actual renderer and an existing human asset. Check controls and the protected lower cost path. Include a reproducible check. Document the limits of controlled tests.

## Review

[PR #3422](https://github.com/kevinrhaas/chicago/pull/3422) · [Six matched comparisons](https://github.com/kevinrhaas/chicago-evidence/tree/b7cd90638ccb14de9dffa91a772e8d8ff83fd7e0/evidence/street-details-3422)

Nine focused checks passed. Full gate and moving frames required for dev. Physical device performance remains unverified.
