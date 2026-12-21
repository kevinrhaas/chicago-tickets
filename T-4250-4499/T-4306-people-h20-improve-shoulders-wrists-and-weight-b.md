---
id: T-4306
title: People H20 — Improve shoulders, wrists and weight-bearing joints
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
claimed_by: run 12/20/2026, 9:12:43 PM CT
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:12:44.382Z
decision: null
decision_answer: null
---

## H20 · Improve shoulders, wrists and weight-bearing joints

P1 · Rigging · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288, T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — 35 non-fixture LOD0 exports share 56 joints and three face targets. 32 have only idle and walk embedded. Runtime layers add behaviour. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_export.py). Recheck current dev. Reuse [T-3903](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3903-natural-carrying-thumbs-and-seated-driver-finger.md).

**Work** — Add pose-space correctives or twist support for arms, shoulders, pelvis and knees while preserving the 56-joint contract for existing exports. Align skin, gloves and sleeve weights.

**Start in** [human_export.py](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/human_export.py).

**Acceptance**

- [ ] Compare wrist twist, reach overhead, lifting, kneel, sit and stride extremes across builds. No collapsed joint, shoulder spike or skin hole in all reference poses. Existing clips and lower levels still bind.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H20 review · 2026-12-16

Dev [#2546](https://github.com/kevinrhaas/chicago/pull/2546), [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) improve hands, wrist alignment, knee motion and sleeve fit. All 140 non-fixture bodies across four levels retain 56 joints. T-4393 separately eases greeting twist and Frances’s shoulders. T-4393 is a separate candidate at this review.

**Remaining work**

Compare wrist twist, overhead reach, lift, kneel, sit and stride across builds and tiers. Check skin, glove and sleeve weights, joint volume, holes, spikes and clip binding in matched motion.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h20--t-4306) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

### Paired visual review · 16 December 2026

In the [hand release pair](https://github.com/kevinrhaas/chicago-evidence/tree/8c70bab09c7ae38daa2b32065cc8fa6a31b85276/evidence/people-8c-2026-12-16/contact/review/roles.md#separate-check-for-johns-little-finger), the little finger on the viewer’s right hooks outward when the palm rotates past the hip. Frames 04 and 09 show it on both 04a82cd103 and 6327117122. Verify the skinned hand in the dressed browser model as well as the source rig. Keep H21’s glove and object pickup checks separate.

### Metal follow-up · 16 December 2026

[Matched hands and skinned geometry](https://github.com/kevinrhaas/chicago-evidence/tree/2d1fa6b5f492eeae8b0bb144c551b022ac9ff894/evidence/people-8c-2026-12-16/T4396) reproduce the cause of the release problem in the dressed model. A secondary mesh shared the body material and changed both finger roots by 6.21 mm. [T-4396](T-4396-keep-little-fingers-attached-and-naturally-curve.md) owns this correction and the shorter-hand clasp regression. Continue the broader wrist, shoulder and loaded joint cases here.
