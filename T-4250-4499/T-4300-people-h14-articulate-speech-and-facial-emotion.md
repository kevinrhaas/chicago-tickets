---
id: T-4300
title: People H14 — Articulate speech and facial emotion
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
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H14 · Articulate speech and facial emotion

P1 · Rigging · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4295. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full admits four expressive heads with six runtime fields. Expressions operate within 8 m. Test head priority and transitions. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-expression.js#L28-L36). Recheck current dev. Reuse [T-3902](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3902-natural-human-expressions-with-coordinated-eyes-.md).

**Work** — Extend the six runtime fields with independent upper and lower lips, asymmetric brows, cheeks and eyelid correctives. Separate expression and speech controls. Provide expressive headroom for staged groups. 

**Start in** [human-expression.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-expression.js).

**Acceptance**

- [ ] Run neutral, greeting, smile, concentration and surprise while speaking and blinking on six heads. Neutral returns exactly, no clipping or detached teeth. Preserve four-head Full fallback.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
