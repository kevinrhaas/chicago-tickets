---
id: T-4299
title: People H13 — Move eyes, lids, head and shoulders together
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-21
pr: 3168
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T05:15:50Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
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

## H13 progress · 2026-12-22

Merged into dev as kevinrhaas/chicago#3168 (squash 8b846e72). Looks now aim at the other person's live eyes and follow them as they move (was a fixed 1.6 m point, missing a child by up to 28°). Eye speed is capped at saccade speed, holds last at least 0.35 s, darting and head back-and-forth are gone, nearby blinks no longer start in step, and bystanders watch a passing visitor 23–26 % of the time (was 53–73 %). Node measurements: worst holds 0.91° dialogue, 2.57° passing visitor, 2.07° group of four; peak eye speed 612°/s. New gated test test_human_gaze_scenes.

Still open: the 30 s visual review in motion, before/after footage, device and lower-tier checks. H12 eye seating was not merged when these were measured.

## H13 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

No browser check exists for what is left.

Open: the 30 s review in motion needs a person, and a phone.

## H13 closed · 2026-12-26

Closed on Kevin's decision (2026-12-26, "Yes" to closing merged people tickets and moving what is left to the device-check ticket). Merged into dev as #3168. People meet each other's eyes and follow them, eye speed is held to a natural limit, and blinks no longer start in step. Worst holds measured 0.91, 2.57 and 2.07 degrees against the 3 degree limit.

No before and after pictures of this change were ever made: it was measured in Node only. They are on the list in T-4504.

**Not done here, moved to [T-4504](../T-4500-4749/T-4504-people-review-check-six-merged-people-changes-by.md):** the checks by eye and on devices, and the small leftovers. The acceptance boxes above are not ticked for those.
