---
id: T-4303
title: People H17 — Preserve hair under motion and hats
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
claimed_at: 2026-12-22T03:03:50.169Z
decision: null
decision_answer: null
group: T-4295,T-4298,T-4299,T-4300,T-4301,T-4302,T-4303,T-4309,T-4311,T-4328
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
