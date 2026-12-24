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
claimed_by: run 12/23/2026, 10:50:07 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-24T04:50:08.553Z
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

## H35 progress · 2026-12-21

Merged into dev as PR [#3118](https://github.com/kevinrhaas/chicago/pull/3118) (squash eabde1e1). Node evidence only, so the ticket stays open.

**Done**

- People now look ahead for others and for traffic in human-spacing.js (also humans.js, crowd.js, team-bodies.js).
- New test `tools/test_people_anticipation.mjs` runs 100 seeded crossings with 1,098 people, including the 1835 garrison door, busy 1871 and Prairie traffic. It is gated in check.sh with a ceiling so it can only improve.
- Today: 2 overlaps, 1 stand-off and 5 sideways skates, in 7 of the 100 crossings.

**Remaining**

- Those 7 crossings still break the acceptance limits (overlap past 5 cm for 0.2 s, stand-off past 5 s, skating). Lower the ceiling to zero as they are fixed.
- Matched before and after views in motion on a real browser and phone.

**Released 2026-12-20** (claim of run 12/20/2026, 5:05:44 PM CT): H35 partial: #3118 merged (anticipation, 100-crossing test gated); 7 crossings still over limits; visual review remains
