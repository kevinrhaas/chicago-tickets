---
id: T-4291
title: People H05 — Give strong desktops independent people settings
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
claimed_by: run 12/15/2026, 11:24:02 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: Mac settings restoration
claimed_at: 2026-12-15T17:24:03.237Z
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
