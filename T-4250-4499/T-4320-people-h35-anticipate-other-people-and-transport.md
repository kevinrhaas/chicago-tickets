---
id: T-4320
title: People H35 — Anticipate other people and transport
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: run 12/20/2026, 5:05:44 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T23:05:45.594Z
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

## H35 review · 2026-12-16

H35 is partial. PR [#2929](https://github.com/kevinrhaas/chicago/pull/2929) added horse-team avoidance. The spacing regression replays 1,122 spans on the 1812 plan.

**Remaining work**

Run 100 seeded crossings covering the garrison door, busy 1871 and Prairie traffic. Measure overlap beyond 5 cm for 0.2 s, stand-offs over 5 s and sideways skating.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h35--t-4320) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
