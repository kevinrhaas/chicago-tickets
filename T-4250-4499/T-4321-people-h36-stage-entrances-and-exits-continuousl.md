---
id: T-4321
title: People H36 — Stage entrances and exits continuously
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
claimed_by: run 12/20/2026, 5:05:48 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T23:05:48.872Z
decision: null
decision_answer: null
---

## H36 · Stage entrances and exits continuously

P1 · Simulation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4293, T-4315, T-4320. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P3](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Coordinate approach, handle reach, leaf movement, threshold crossing and occlusion. Keep exterior and interior identities aligned. Preload castmates at the previous tour stop. Own the door-leaf visibility portion of T-3553 P3. Confirm real occlusion, including slow arrival.

**Start in** [human-days.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-days.js).

**Acceptance**

- [ ] Twenty entry/exit cycles at plain and opening doors. No figure disappears while unobscured, arrives late, walks through a closed door or appears twice. Test blocked entrances.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H36 review · 2026-12-16

H36 is partial. The kerb and routing suites exercise doors and cold arrivals. No current occlusion study covers the requested matrix.

**Remaining work**

Record 20 entry and exit cycles at plain, opening and blocked doors. Check identity continuity, approach, handle, leaf, threshold occlusion and cast preload at slow arrivals.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h36--t-4321) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
