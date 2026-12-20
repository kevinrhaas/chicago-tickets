---
id: T-4314
title: People H29 — Make starts, stops and pivots carry momentum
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
claimed_by: run 12/20/2026, 5:05:31 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T23:05:32.572Z
decision: null
decision_answer: null
---

## H29 · Make starts, stops and pivots carry momentum

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4312, T-4313. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Near gait passes the planted-foot unit checks. A separate 8 mm proximity window also counts movement at contact boundaries. Validate by phase. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_walk_strip.html#L231-L275). Recheck current dev. Reuse [T-3904](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3904-keep-planted-human-shoes-grounded-through-walkin.md).

**Work** — Plan a stopping foot, braking distance and lead leg. Blend by velocity and stance across walk, jog, run and planted turns. Use pelvis and torso anticipation on short paths and reversals.

**Start in** [humans.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/humans.js).

**Acceptance**

- [ ] Replay 45, 90 and 180 degree turns, doorway stops, false starts and interrupted paths at three rates. No planted spin, double step, treadmill or single-frame pose jump. Endpoint within 5 cm.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H29 review · 2026-12-16

H29 is partial. PR [#3005](https://github.com/kevinrhaas/chicago/pull/3005) added stop continuity checks. T-4393 reduces maximum stop pelvis change from 1.61 to 1.31 mm but median knee motion rises slightly. T-4393 is a separate candidate at this review.

**Remaining work**

Replay 45°, 90° and 180° turns, door stops, false starts and interrupted paths at all three rates. Check planted spins, double steps, single-frame jumps and endpoint error under 5 cm.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h29--t-4314) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
