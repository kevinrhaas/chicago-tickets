---
id: T-4306
title: People H20 — Improve shoulders, wrists and weight-bearing joints
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: null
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

## H20 progress · 2026-12-21

PR [#3132](https://github.com/kevinrhaas/chicago/pull/3132) (draft, **not merged**) adds `human-joints.js`, a last arm layer that moves part of a hand's turn about the forearm into the forearm bone (80 % pronation, 65 % supination, minus 2° slack, tapered off as the elbow bends from 90° to 140°); the hand ends where it was. Branch `claude/people-h20-joints`, last head c712c7ba (up to date with dev on 2026-12-21).

**Evidence**

- `tools/test_human_joints.mjs` over 35 bodies × 4 levels: wrist girth in a 100° pronation 0.652 → 0.874 (supination 0.652 → 0.738); every hand kept to 0 mm; no new skin spike; every clip and level still binds. All local people tests pass on the last head.

**Why it is not merged**

- CI's upload-release check (`tools/check_upload_release.mjs`, 25-minute cap) was cut off on all four runs over three heads, with every check printed before the cut passing. The desktop 1835 GPU-pick sections are what grow: frontage 1.2–3.3 min and enclosures 3.7–5.5 min on normal-speed runners, against about 0.3–0.6 and 0.5–2.4 on other branches in the same hours (1 of about 65 other runs had a slow frontage pick). H31, cut off on slow runners over the same hours, passed on its next head; H20 never has.
- The layer's own CPU cost measured in Node is tiny (0.4–0.6 µs per figure per frame; bind 0.2–1 ms per level change), so the cause is not found. Chromium could not be installed in the cloud worker to measure it in a browser.

**Next step**

- Where a browser is available: run `CHECK_ONLY=desktop node tools/check_upload_release.mjs` on dev and on this branch two or three times each, then once with the two `this.joints` calls in humans.js commented out, and look at frames per second on the desktop 1835 page.

**Still open (unchanged from the PR)**

- Shoulder in front and overhead reaches; knee and hip in kneel and sit; crotch-seam spikes when kneeling or sitting; the fragile elbow crease in the 1812 and 1904 women's base mesh. These need Blender correctives or weights.

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:43 PM CT): H20 wrist-twist layer held unmerged: CI upload-release check times out on every run of this branch; cause not found

**Update · 2026-12-22:** Kevin merged PR #3132 into dev on 2026-12-22 (4fb1a3c8). The upload-release timeout above is still unexplained; watch the desktop 1835 GPU-pick sections in later upload-release runs on dev.
It landed through Kevin's batch PR #3156 (merge commit 121fde8e). That batch also added 9bb3f556, which stops background drawing on desktop while the GPU and raycaster compare fixed taps in tools/check_upload_release.mjs. With it, upload-release passed on 9bb3f556 in 21.6 of its 25 minutes, so the margin is still thin.

## H20 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

`test_human_joints.mjs` **passes** on current dev (140 rigs, 1,120 poses). The upload-release timing question was not rerun.

Open: shoulder, knee, hip and elbow correctives need an asset rebuild. The wrist layer itself is on dev through #3156.

## H20 progress · 2026-12-24 (shoulder in a reach overhead)

PR [#3245](https://github.com/kevinrhaas/chicago/pull/3245) into dev: `human-joints.js` `ROLL` spreads an upper arm's turn about its own line down a straight arm (shoulder keeps 20 %, elbow 35 %, wrist 45 %; fades as the elbow bends 15→45°, as the forearm already carries its own turn, and near a half turn). Hands kept exactly (1e-5 mm), elbow joint unmoved, no bone/weight/point change.

- `test_human_joints.mjs`, 35 bodies × 4 levels, reach overhead in front: shoulder p05 0.309 → 0.751 (min 0.228 → 0.745); elbow 0.997 → 0.898; wrist 1.000 → 0.855; spiked skin edges 700 → 32. Town arm layers at LOD0: 560 arms, worst joint better on 29, worse on 3 (≤ 0.0048). New rules + self-test in the test.
- Dressed before/after (desktop + phone, SwiftShader): [evidence/T-4306](https://github.com/kevinrhaas/chicago-evidence/tree/8552a0a91329325ee543cfc0abe838b9a71ea82b/evidence/T-4306).

Still open (unchanged): knees and hips in a kneel or sit (p05 0.71–0.73), the folded elbow crease, chest–arm skin in a lift, the crotch seam. These need pose-space correctives baked with the assets. No device/GPU run.

**Released 2026-12-24** (claim of run 12/24/2026, 2:37:09 PM CT): shoulder-overhead pass in PR #3245 (merge thread lands it); knees/hips/elbow crease need asset correctives, left open

## H20 progress · 2026-12-26 (knees, hips and elbows in a bend)

[PR #3363](https://github.com/kevinrhaas/chicago/pull/3363) (merged into dev 2026-12-27). `human-joint-volume.js` gives a bent joint back half the thickness the bend took, in the shader, with no change to any asset. `?joints=thin` shows the old joints.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e5b4c8d987f2ea1cad31dea68174c50aef33dfcb/evidence/T-4306/kn.png?raw=true" width="900" alt="A kneeling knee, before and after">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e5b4c8d987f2ea1cad31dea68174c50aef33dfcb/evidence/T-4306/st.png?raw=true" width="900" alt="A seated figure, before and after">

- 35 bodies at four levels, share of thickness kept (5th percentile): knee kneeling 0.71 to 0.86, hip sitting 0.73 to 0.86, elbow lifting 0.79 to 0.89.
- Giving back all of it lengthened coat tails and tore stockings, so it stops at half.
- Left, both need new weights in Blender: the groin seam in a kneel or sit, and the skin between chest and arm in a lift. No device run.

**Released 2026-12-26** (claim of people tickets thread (project-thread-hs9g9v) 12/26/2026, 2:54:32 PM CT): Joint thickness merged into dev as chicago#3363; groin seam and chest-arm skin need new weights

## H20 · can Blender do the rest? · 2026-12-27 (Mac, Blender 4.5.3)

Yes. The two leftovers come from the bodies' bone weights, and evening those weights out in Blender improves both. Tried on two bodies at LOD0 (`woman_working_1812`, `private_first_infantry_1812`); nothing was published.

How far skin edges stretch, now and after relaxing the weights 20 times (1.0 is no stretch):

| Pose | Body | 95th percentile | Worst edge |
|---|---|---|---|
| Groin, thighs raised 88° | woman | 1.93 to 1.57 | 8.6 to 2.5 |
| Groin, thighs raised 88° | private | 2.15 to 1.71 | 13.9 to 3.9 |
| Chest to arm, arms raised 80° | woman | 1.41 to 1.27 | 1.90 to 1.64 |
| Chest to arm, arms raised 80° | private | 1.49 to 1.35 | 1.85 to 1.77 |

Measured on the exported skin alone, without the browser's joint passes, so the drawn gain will differ. The folded elbow crease was not tried.

The work: relax the weights in the shared body, export every figure's skin at four levels, carry the same weights to clothes that copy the skin's, re-measure `fixture.measure.json`, and check the browser's joint passes again. It touches every body, so it wants its own PR with no other people work open. `tools/human_graft_garments.py` (T-3553) replaces garments only; it does not replace a body.

**Released 2026-12-27** (claim of run 12/27/2026, 12:17:55 PM CT): Blender trials done: both are feasible; weights and the driver/Bardwell shirt rebuild are left
