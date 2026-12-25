---
id: T-4316
title: People H31 — Give movement individual weight and timing
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3235
claimed_by: run 12/24/2026, 12:37:28 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T03:36:43Z
claimed_run: null
claimed_at: 2026-12-24T18:37:30.535Z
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

## H31 progress · 2026-12-21

PR [#3127](https://github.com/kevinrhaas/chicago/pull/3127) merged into dev (squash 0ee6046a). Each person now draws a bounded bearing from their id (thorax counter-rotation, head steadiness by age, breath depth, a child's breathing rate by age). A carried basket, bucket or bundle leans the trunk by statics (at most 6° roll, 8° pitch, eyes level, legs untouched) and quickens the breath a little; crowd walkers and jaunt stages say what they carry. A gesture ledger stops neighbours within about 2.5 m starting the same look or weight shift on the same beat. Everything is in human-life.js; the walk's cadence stays with human-gait.js.

**Evidence**

- `tools/test_human_bearing.mjs` (gated): ten simultaneous walkers in reference cadence ranges (adults 110.6–116.4/min; children 147.7 at 6, 171.2 at 2); loads on John Glessner lean +2.8° to −7.8° with the head within 1.2° of level and feet unmoved; a 45 s waiting group of 8 at 0.6 m gives 0 neighbour pairs on the same gesture and beat (8 by chance when spread out).
- The CI upload-release check timed out at its 25-minute cap on two earlier heads. Its logs show this on a slow runner type that also cut off other branches; the merged head passed every check.

**Still open**

- No visual before and after in motion and no device run.
- Walkers who set off on the same frame at near-equal cadence can stay in step (1 pair of 9 in the harness); cadence belongs to the walk.
- Load does not yet change cadence, step length or free-arm swing; slope is not used; step width is not varied; the garrison's musket is not passed as a load.

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:25 PM CT): H31 bearing and load lean merged to dev (#3127); visual review still open

## H31 progress · 2026-12-24

Merged to dev in #3212 (squash 4593bd43). Cloud work only: code, CPU measurements and a gated Node test (`test_human_bearing.mjs`); no visual or device review.

- **Load and the walk:** the walk now takes the carried load as a share of body mass. Stride shortens, cadence rises, chosen pace drops (more with a weight in one hand) and the base widens. Glessner at 1.3 m/s: 108 steps a minute empty-handed, 109 with a bucket; own pace 1.36 / 1.34 (featherbed) / 1.32 m/s (bucket).
- **Free arm:** swings less under a load (at least 0.7 of normal) and is held out against a one-handed weight: 21.1° to 18.3° swing, 8.9° further out.
- **Slope:** read off the ground walked (every 0.1 m over the last metre; rises steeper than 0.5 count as level). 10 % uphill: 1.36 to 1.25 m/s, stride ×0.909, chest 2.5° forward, eyes level; downhill chest 1.5° back. Kerbs and stairs read as level.
- **Step width:** drawn once per person, ×0.8 to ×1.2 of the base.
- **Musket:** the garrison's musket is now a load (4.6 kg shouldered, 1.5 kg at the order).

Still open:
- Walkers who set off together at near-equal cadence can stay in step (5 of 39 pairs in a crowd of 40). A per-person step length fixes it but exposes two existing faults first: a heel held 15.7 mm above the 1871 plank edge, and a pelvis jump of up to 11 mm when a run stops in flight. Both need fixing, or phase-swept fixtures, first.
- No child reference for loaded walking. Sizes are reconstructed from published directions.
- No before/after video in motion and no device run.

**Released 2026-12-24** (claim of run 12/23/2026, 10:50:01 PM CT): H31 load, slope and step width merged to dev (#3212); in-step walkers and visual review still open

## H31 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here beyond the general motion audit.

Open: walkers falling in step needs code; views in motion and a phone.

## H31 progress · 2026-12-24 (each grown person's own step)

PR [#3235](https://github.com/kevinrhaas/chicago/pull/3235) into dev. Cloud work: code, Node tests and SwiftShader films; no device run. [Evidence](https://github.com/kevinrhaas/chicago-evidence/tree/ac97309d1361d63dbe997283d09f472887a575c9/evidence/people-gait-step-T-4316-2026-12-24).

- **Own step:** each grown person's step is drawn once from their id (x0.96-1.04 at the same pace). Cadence spread in a rank set off together widens from SD 3.3-4.3 to 4.6-5.8 steps/min. Gait bench: ten set off together 1 → 0 pairs in step, crowd of 40 5 → 2 (now gated).
- **In the town** heights already spread cadence: same-beat pairs were at chance on dev and stay there. The "walkers stay in step" item was a bench effect (fixed heights).
- **First step from standing** is lifted no higher than the cycle's deepest swing knee: toddler 71-76 → 68 deg in the bench (16 ids); small in the town walk (65-69 → 65-67).
- **Children keep their age's step**: with their own, a boy going down Kimball's stoop brushes a nosing up to 69 mm for a frame (dev 20-46 mm by id; gate 50). Logged on T-4315.
- Still open: children's own step (waits on the stair-descent swing), device review.
