---
id: T-4695
title: Soften Great Fire smoke intersections
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-27
pr: 3418
claimed_by: Chicago 4D wave 2 2026-12-27T22:32:24.000Z
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T03:13:48Z
claimed_run: null
claimed_at: 2026-12-27T22:32:24.000Z
decision: null
decision_answer: null
group: T-4694,T-4695
---

Owner request on 27 December 2026 to work all three waves in parallel. Wave 2, isolated web trial.

**Acceptance**

- Fade smoke particles against available solid scene depth without a second town pass.
- Keep the usual appearance or sound with the switch off. Document the opt-in control, scope and a repeatable comparison.
- Include a focused regression check. Report remaining field and device checks before considering any change to defaults.

## Review

[PR #3418](https://github.com/kevinrhaas/chicago/pull/3418) · [Matched studies and limits](https://github.com/kevinrhaas/chicago-evidence/tree/9db135871fa727fbff728724b5faa119209e1c8f/evidence/realism-trials-2026-12-27/)

Controlled checks passed. Keep the trial off by default pending full-town and device review.
