---
id: T-4291
title: People H05 — Give strong desktops independent people settings
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-20
pr: 3101
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T20:33:02Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H05 · Give strong desktops independent people settings

P0 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Standard and strong desktops use Full with different sharpness and worker settings. Pose strides, hair budgets and card poses constrain motion. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/device-profile.js#L241-L253). Recheck current dev. Reuse [T-4174](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-4000-4249/T-4174-ultra-graphics-ambient-occlusion-real-water-refl.md).

**Work** — Add optional high-end people settings for projected size, portraits, groom, animation and shadows. Expose actual active budgets. Respect existing user choices and phone defaults. Extend the existing T-4174 opt-in Ultra path, including the live toggle and release. Keep an independent people budget and one clear fallback. Avoid a second competing graphics selector.

**Start in** [device-profile.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/device-profile.js).

**Acceptance**

- [ ] A/B identical camera, roster and time. Only eligible devices opt in. Switching back frees extra resources and restores existing Full, Balanced and Light within their current ceilings.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

**Released 2026-12-15** (claim of run 12/15/2026, 9:54:18 AM CT): Mac dev 6b51c2c1a9, all five local people patches, 25 focused suites passed. Forced strong desktop at three Prairie stops kept camera and roster, raised portrait limit 1 to 5 and restored 1 with no parked promotions. One small 27 by 88 pixel region differed after the first restoration. Touch emulation held people at Full and one page. Both unmodified dev and combined dropped two frames on plant-ground.js:184 after upload-release freed mutable geometry. A separate local DynamicDrawUsage probe reduced this to zero at all three stops. See People-Mac/ultra/stands.csv and diagnosis/README.md. Keep opt-in pending real phone, memory, image and timing review. No code shipped.

**Released 2026-12-15** (claim of run 12/15/2026, 11:24:02 AM CT, by Mac settings restoration): The updated T-4291.patch (SHA-256 e03e56b3071cbad0fe54220702cc507bacb7acac7b1103ca3409f47cc6e1d546) tracks the Full LOD through the Ultra interval. Added a regression fixture for Christine Nelson at 28.55 m. Three Prairie desktop views and three touch-emulated views restore the exact Full PNG on the integrated Mac build. Portrait limits 1 to 5 to 1 on a forced strong desktop, 1 throughout on touch. With PR #2964, the frame-fault counters stayed at zero. Evidence in People-Dev. Remains opt-in work pending T-4287 and performance and real-device review. No T-4291 code pushed.

## H05 review · 2026-12-16

The local restoration patch tracked the level Full would have selected. Six prior desktop and touch comparisons restored the exact Full image. Dev still exposes the graphics switch without the independent people budget.

**Remaining work**

Rebase the restoration fix after the H01 baseline. Test live toggles, memory release and lower-tier defaults on real devices, then expose active budgets for H06 and H07.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h05--t-4291) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H05 progress · 2026-12-20

PR [#3101](https://github.com/kevinrhaas/chicago/pull/3101) merged into dev (b2277a3b). With Ultra on a strong, non-touch computer, people are drawn by `PEOPLE_ULTRA` (LOD bands 18/45/90 m, shadows and every-frame pose to 45 m, more groomed heads). Who is drawn and where is unchanged. Phones, touch devices, headsets, Balanced/Light and XR never opt in and report why. Turning Ultra off restores Full exactly and frees the Ultra-only levels at once. The active budget is exposed as `humanPeopleBudget(tier)`, `layer.peopleBudget` and `__chicago4d.peopleBudget`. Gated by `tools/test_people_ultra_budget.mjs` (off-Ultra frames match a Full-only twin over 5,000+ frames).

Acceptance stays open: A/B on a real strong desktop at identical camera, roster and time; measured memory plateau after switching back; matched before/after views in motion. The PEOPLE_ULTRA numbers are a first setting, not a calibration. Claim released.

**Released 2026-12-20** (claim of run 12/20/2026, 7:08:28 AM CT): H05 Ultra people budget merged in #3101; hardware A/B, memory plateau and visual evidence remain
