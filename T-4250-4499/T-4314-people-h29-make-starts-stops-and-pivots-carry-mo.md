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
claimed_by: run 12/24/2026, 12:35:32 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-24T18:35:34.846Z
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

## H29 progress · 2026-12-21

PR [#3116](https://github.com/kevinrhaas/chicago/pull/3116) (draft, not merged) plans the stopping foot, braking distance and lead leg, and blends pelvis and torso anticipation on short paths and reversals. It stays unmerged by owner decision on 2026-12-21.

**Why it is not merged**

- `test_human_gait` fails on the toddler: pelvis bob 0.60 cm against a floor of about 0.84 cm. The planting at stride end is correct; the earlier pass was per-cycle luck. Honest fixes reach 0.76 cm. Passing needs the heel-strike angle lowered from 22° to 12°, which changes every walker, so it was declined.
- After merging H28, knee error grew (brisk 12.9 → 15.3, transitions 7.6 → 11.6).

**Still open**

- `stopPath` still stops instantly; the planned stop is not used there.
- H28 corner drift on turns.
- `footShape` treats a 0.148 m toddler foot as bad data because of a 0.15 m floor. This is a real bug, separate from this ticket.
- No visual run in motion, and no device run. The acceptance replays (45°, 90°, 180° turns, door stops, false starts, interrupted paths at three rates) are not done.

**Released 2026-12-21** (claim of run 12/20/2026, 5:05:31 PM CT): H29 left unmerged (gait floor needs a heel-strike change); progress recorded

**Update · 2026-12-22:** PR #3116 landed on dev through Kevin's batch PR #3156 (merge commit 121fde8e, merged by Kevin). The batch adds an estimated flatter heel strike for early walkers through age seven and scales the small-shoe check to leg length, which addresses the toddler and footShape notes above.

## H29 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**Status correction:** this is no longer held. The head of #3116 (35205c88) is an ancestor of dev, through #3156. `qa_people_momentum.mjs --check` **passes** on current dev: 63 of 63 replays (45, 90 and 180 degree turns, door stops, false starts, redirects and interruptions, three bodies, 30, 60 and 120 Hz) with no planted spin, double step or pose jump, endpoints within 5 cm. This is a CPU check.

Open: how starts, stops and turns look needs a person, and a phone.
