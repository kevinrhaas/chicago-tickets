---
id: T-4307
title: People H21 — Make hands hold objects and reins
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
claimed_by: run 12/20/2026, 9:12:46 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:12:47.386Z
decision: null
decision_answer: null
---

## H21 · Make hands hold objects and reins

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4306. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P2 P5](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Place grip sockets on tools, baskets and reins. Solve both arms with finger curl, thumb opposition and wrist limits. Review hoe orientation and hand-to-hip rest. Own the grip system, including reins, from T-3553 P2/P5. The seating ticket consumes its sockets.

**Start in** [human-tasks.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-tasks.js).

**Acceptance**

- [ ] Check grip from acquisition to release at 60 Hz. p95 palm-to-handle error under 10 mm, no inverted palm, missed handoff, open rein hand or visible knuckle penetration.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H21 review · 2026-12-16

Dev [#2546](https://github.com/kevinrhaas/chicago/pull/2546) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) cover carrying and seated drivers. The separate rider solve leaves all 15 finger joints unchanged in 3,008 hand samples. T-4393 improves free gestures but leaves rider-pose.js unchanged. T-4393 is a separate candidate at this review.

The [held grip](https://github.com/kevinrhaas/chicago-evidence/tree/17ca4d4d1f49ab3ee798f78014cf2cffb9adef96/evidence/people-8c-2026-12-16/grip) and [60 Hz release experiment](https://github.com/kevinrhaas/chicago-evidence/tree/17ca4d4d1f49ab3ee798f78014cf2cffb9adef96/evidence/people-8c-2026-12-16/grip-next) are independent CPU prototypes. The revised path cleared all 384 sampled rein crossings. During planned contact the p95 palm clearance was 3.80 mm at LOD1 and 3.63 mm at LOD2. The experimental glove fit removed the adjacent finger crossings on Charles Nelson but leaves folds within the glove. The reins were supported during pickup. Test unsupported leather, handoff, self-contact and the visual result before integration.

**Remaining work**

Add grip sockets, curl, thumb opposition and wrist limits for reins, tools and baskets. Check hoe orientation and hip rest. Measure pickup through release at 60 Hz, p95 palm error below 10 mm, no inversion, missed handoff or penetration.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h21--t-4307) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
