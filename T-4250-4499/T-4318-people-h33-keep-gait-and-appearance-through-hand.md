---
id: T-4318
title: People H33 — Keep gait and appearance through handoffs
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-21
pr: 3126
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-21T11:34:31Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H33 · Keep gait and appearance through handoffs

P1 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4289, T-4293, T-4314. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — The middle crowd advances 181.25 mm per sample at default pace. On four adult meshes the near-ground surface retreats only about 90 mm. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/crowd.js#L530-L532). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Transfer contact foot, phase, pace, heading, outfit, carried items and ground height between actor, shared mesh and card. Blend by projected size with hysteresis. Reconcile dev overlap slots.

**Start in** [crowd-walkers.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/crowd-walkers.js).

**Acceptance**

- [ ] Cross both boundaries in both directions twenty times, including camera reversal. Zero lost or doubled frames, outfit changes or reversed steps. At near handoff foot phase difference under 5% of cycle and root error below 5 cm.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## 15 December 2026 · Straight walks after T-4289

[T-4346, PR #2978](https://github.com/kevinrhaas/chicago/pull/2978) tests
the Full shared mesh and close rig on level ground. Commit 05960244a
on Apple M5 Max, Chromium 153 ANGLE Metal, internal display set to 120 Hz.
The 320 live crossings had no blank, doubled or backward-moving frames.
Worst displayed phase error was 1.40%, worst root error under 0.004 mm.
The separate 30-person fixture filled all 24 rig slots through four reversals.
The isolated test averaged 116.45 callbacks/s. Controlled 20, 30, 60 and
120 Hz worst displayed error fell from 6.86% on e799fbf62 to 1.14%.

Keep this item open. The switch still changes the shoe silhouette and can
show pale patches at the waistband and stocking gaps. Check contact on
slopes, carried objects, turns and far cards. Local recordings remain on
the Mac under People-Next/metal, with synchronized review.html.

## Metal follow-up · 15 December 2026

The [#2978](https://github.com/kevinrhaas/chicago/pull/2978) follow-up
matched x positions and pose selection over 9,536 blended person-frames.
A second 416-frame Metal course through two turns, three 16 cm steps and
two far fades with a shoulder bundle retained a body and load in every
frame on both e799fbf62 and 05960244a. A bundle anchor moved up to
16.9 cm relative to the body during a switch (18.2 cm on the control).
At frame 233 the lowest shoe vertex was about 16.8 cm below the sampled
stair surface on both builds. This terrain fixture has no explicit foot
constraints. Check foot placement on production stairs, the bundle anchor
and the doubled silhouette within a dithered fade. Local paired video,
frames and data are in People-Next/metal.

## Shoulder handoff and high-refresh repeat, 15 December 2026

[PR #2986](https://github.com/kevinrhaas/chicago/pull/2986) merged T-4361
at 30ef2f35e. The largest bundle movement relative to the walker fell from
16.91 to 3.53 cm across matched 416-frame courses. Keep the shoulder samples
with the shared body through any worker transfer. The distant arm still lacks
a carrying pose. The lowest shoe vertex still reached 16.75 cm below the
synthetic steps at frame 233. Check contact on actual steps and review the
silhouette and knot through the fade.

On 123139f71 with AC power the Metal control measured 120 Hz. All 320
near and far transitions passed with one forward walker of the correct
identity. Maximum visible stride error was 1.28%. The course averaged
116.41 callbacks/s with a 99.9 ms gap at 26.7 m on the first approach.
The 30-person test held 24 close slots through 48 priority exchanges.
The matched viewer and measurements are local in People-Continue/metal.

## H33 review · 2026-12-16

H33 is partial after PRs [#2978](https://github.com/kevinrhaas/chicago/pull/2978) and [#2986](https://github.com/kevinrhaas/chicago/pull/2986). Six CPU cases each crossed the near boundary 20 times each way. No missing, reversed or doubled frames. Maximum drawn-phase error was 1.144% and root error below 0.001 mm. Prior Metal evidence records 320 transitions.

**Remaining work**

Check both visible boundaries on current dev for outfit, silhouette, knot, carrying pose and real step continuity during reversal. T-4393 improves shared soles without proving card or fade appearance.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h33--t-4318) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

### Metal follow-up · 16 December 2026

[PR #3015](https://github.com/kevinrhaas/chicago/pull/3015) passed [320 transitions and 48 exchanges](https://github.com/kevinrhaas/chicago-evidence/tree/2d1fa6b5f492eeae8b0bb144c551b022ac9ff894/evidence/people-8c-2026-12-16/contact#120-hz-and-cold-entry) on M5 Max Metal at 120 Hz. No missing or duplicate walkers, backwards steps or identity swaps in the probe. The revised course averaged 116.64 callbacks per second and paused once for 100 ms. Keep the outfit, carrying pose and visible fade checks open.

## H33 progress · 2026-12-21

Merged into dev as [#3126](https://github.com/kevinrhaas/chicago/pull/3126) (squash 3d5c2fae). A crowd walker who becomes a whole figure now keeps the same dress (dealt by the crowd's own key), complexion, hair colour and stature as the middle body and the far card. Before, 2,582 of 9,280 1871 walker cases and 119 of 424 Prairie dresses at each of the 1893 and 1933 fairs changed clothes at the near hand-over, and every walker changed skin and hair colour.

**Evidence:** `tools/test_crowd_handoff_looks.mjs` (gated, about 8 s): a sweep of 10,120 walker cases, and real figures crossing both boundaries 20 times each way with the eye reversing at 30, 60 and 120 Hz and 20 fps, frame by frame. 0 differences after the change; 5,496 cloth, 2,748 skin and 2,748 hair differences with it reverted. CPU only.

**Still open (so this stays open):**
- Card and shoe silhouette changes, the knot, the distant arm's carrying pose, real-step contact during reversal and the dithered fade's look all need a GPU and a person reviewing.
- No matched before/after video of a walker approaching in 1871.
- Patterns and trims are compared only at their far mean.
- An anonymous walker's photographed face may now differ (it is now matched to the drawn complexion); worth a look in review.

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:28 PM CT): H33 appearance at hand-overs merged into dev as #3126; progress recorded; GPU and visual review still open
