---
id: T-4320
title: People H35 — Anticipate other people and transport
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

## H35 · Anticipate other people and transport

P1 · Simulation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4314, T-4315. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-4109](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-4000-4249/T-4109-people-step-aside-for-horses-and-teams-instead-o.md).

**Work** — Build on dev avoidance for moving traffic. Predict closest approach. Turn and slow before contact with walkers, groups, the viewer and passing vehicles. Preserve routes and personal space. Own garrison crowd clearance from T-3553 P4 and test against the already merged T-4109 avoidance.

**Start in** [human-spacing.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-spacing.js).

**Acceptance**

- [ ] Run 100 seeded crossings including the 1835 garrison door, busy 1871 and Prairie traffic. No body overlap beyond 5 cm for over 0.2 s, unresolved stand-off past 5 s or sideways skating.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
