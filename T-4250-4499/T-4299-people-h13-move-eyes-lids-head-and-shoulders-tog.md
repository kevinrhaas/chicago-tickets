---
id: T-4299
title: People H13 — Move eyes, lids, head and shoulders together
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H13 · Move eyes, lids, head and shoulders together

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4298. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full admits four expressive heads with six runtime fields. Expressions operate within 8 m. Test head priority and transitions. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-expression.js#L28-L36). Recheck current dev. Reuse [T-3902](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3902-natural-human-expressions-with-coordinated-eyes-.md).

**Work** — Coordinate fixation, near convergence, saccades, blinks and delayed head follow. Score targets by activity and speaker. Do not make every bystander track the camera. 

**Start in** [human-life.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-life.js).

**Acceptance**

- [ ] Two-person dialogue, passing visitor and stationary group show matched eyelines within 3 degrees on holds. No synchronized blink, oscillating target or eye snap during 30 s review.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
