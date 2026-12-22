---
id: T-4299
title: People H13 — Move eyes, lids, head and shoulders together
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
claimed_by: run 12/21/2026, 9:03:49 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-22T03:03:50.168Z
decision: null
decision_answer: null
group: T-4295,T-4298,T-4299,T-4300,T-4301,T-4302,T-4303,T-4309,T-4311,T-4328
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

## H13 review · 2026-12-16

H13 has convergence and timed gaze from PRs [#2453](https://github.com/kevinrhaas/chicago/pull/2453) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005). The latter reduced the worst 0.8 m nod error from 13.2° to 0.85°. Separately, T-4393 reduced walking nod error from 2.27° to 0.85° and eliminated held-frame shoulder jumps. T-4393 is a separate candidate at this review.

**Remaining work**

After H12, test target priority by activity and speaker during two-person dialogue, a passing visitor and a stationary group for 30 s. Require holds within 3° and review synchronized blinks, eye snaps, oscillation and excessive visitor tracking.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h13--t-4299) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
