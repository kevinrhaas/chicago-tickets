---
id: T-4303
title: People H17 — Preserve hair under motion and hats
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-22
pr: 3166
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T14:53:14Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H17 · Preserve hair under motion and hats

P1 · Technical art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4302, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Standard and strong desktops use Full with different sharpness and worker settings. Pose strides, hair budgets and card poses constrain motion. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/device-profile.js#L241-L253). Recheck current dev. Reuse [T-3905](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3905-fill-interior-scalp-gaps-while-preserving-natura.md).

**Work** — Scale hair budgets by projected coverage. Constrain loose ends near ears, collar and hat. Dampen by length and attachment. Blend budget changes rather than resetting the spring.

**Start in** [human-hair-dynamics.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-hair-dynamics.js).

**Acceptance**

- [ ] Compare 30/60/120 Hz turns and gusts. No root drift over 2 mm, hat breakthrough, one-frame density swap or motion explosion after pause. Retain tied-hair restraint.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H17 review · 2026-12-16

H17 builds on PRs [#2371](https://github.com/kevinrhaas/chicago/pull/2371), [#2546](https://github.com/kevinrhaas/chicago/pull/2546) and [#2993](https://github.com/kevinrhaas/chicago/pull/2993). At 30, 60 and 120 Hz, synthetic turns and gusts stayed within 2 mm tied and 5.94 mm loose. In a 17-head Full transfer the outgoing layer switched off and reset about 1.97 mm of tip offset in one frame each time. In an isolated CPU prototype, the largest commanded density change at 120 Hz fell from 100 to 6.25 percentage points. The incoming layer took 233–258 ms to reach full density. Pixel coverage still needs a GPU test.

**Remaining work**

Coordinate with H16 and H05 before integration. Scale by projected size, smooth budget transfers, and verify measured root drift within 2 mm, hat, ear and collar clearance, pause recovery and tied restraint on actual heads. Tip offset is distinct from root drift.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h17--t-4303) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H17 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3166 (squash 6a41d25e). Hair layers entering or leaving the near budget now blend over 0.15–0.25 s instead of switching in one frame (largest density step 16.6 points per frame at 60 Hz, was 100), teleports and pauses no longer snap the tips, and a new human-hair-room.js limits each card's sway to its own room from skin, collars and hats, so on 8 real heads cards cross them 0 times (was hundreds). New gated test_human_hair_transfer.

Still open: GPU pixel coverage and density, before/after views in motion, Ultra or detail switches still let go in one frame by H05's design, neck animation against the collar, hat-band crossings (reported only), and the room's build cost on a phone.

**Released 2026-12-23** (claim of run 12/21/2026, 9:03:49 PM CT): H17 merged into dev as #3166; GPU coverage and visual review remain

## H17 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

No browser check exists for what is left.

Open: visual review in motion, and a phone for build cost.

## H17 closed · 2026-12-26

Closed on Kevin's decision (2026-12-26, "Yes" to closing merged people tickets and moving what is left to the device-check ticket). Merged into dev as #3166. Hair blends as its detail changes instead of switching in one frame, and sway stays clear of skin, collars and hats on the 8 heads tested.

No before and after pictures of this change were ever made: it was measured in Node only. They are on the list in T-4504.

**Not done here, moved to [T-4504](../T-4500-4749/T-4504-people-review-check-six-merged-people-changes-by.md):** the checks by eye and on devices, and the small leftovers. The acceptance boxes above are not ticked for those.
