---
id: T-4316
title: People H31 — Give movement individual weight and timing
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
claimed_by: run 12/20/2026, 9:12:25 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:12:25.984Z
decision: null
decision_answer: null
---

## H31 · Give movement individual weight and timing

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4312, T-4314. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Near gait passes the planted-foot unit checks. A separate 8 mm proximity window also counts movement at contact boundaries. Validate by phase. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_walk_strip.html#L231-L275). Recheck current dev. Reuse [T-3554](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3554-everyday-motion-for-people-exported-talk-gesture.md).

**Work** — Use stable, bounded variation in arm swing, shoulder counter-rotation, head stabilization, breathing and step width. Condition it on build, action, load and terrain. Validate children against appropriate references.

**Start in** [human-life.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-life.js).

**Acceptance**

- [ ] Compare ten simultaneous walkers and a 45 s waiting group. Cadence and pelvis travel fit reference ranges, carried mass changes posture and no adjacent pair repeats the same gesture on the same beat.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H31 review · 2026-12-16

H31 is partial. PR [#2982](https://github.com/kevinrhaas/chicago/pull/2982) added attention variation and PR [#3005](https://github.com/kevinrhaas/chicago/pull/3005) refined motion. Cadence varies by profile. T-4393 preserves body-specific pace. T-4393 is a separate candidate at this review.

**Remaining work**

Compare ten simultaneous walkers and 45 seconds of waiting. Show load-dependent posture, child reference ranges and no repeated gestures on neighboring beats.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h31--t-4316) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
