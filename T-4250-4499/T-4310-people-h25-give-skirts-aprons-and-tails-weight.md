---
id: T-4310
title: People H25 — Give skirts, aprons and tails weight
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

## H25 · Give skirts, aprons and tails weight

P1 · Simulation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-3553, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P6](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Add damped, collision-aware panels or baked correctives for hanging garments. Preserve authored rest drape. Test stairs, turns, benches, acceleration and raised arms. Own the dynamic cloth component of T-3553 P6, including the coachman’s underarm in motion.

**Start in** [human-skirt.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skirt.js).

**Acceptance**

- [ ] At three update rates no sustained visible penetration, hem hovering or explosive recovery during 20 repeated transitions per role. p95 hem divergence under 2 cm for the same motion.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
