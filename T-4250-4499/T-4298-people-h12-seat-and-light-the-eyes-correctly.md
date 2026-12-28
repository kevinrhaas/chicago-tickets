---
id: T-4298
title: People H12 — Seat and light the eyes correctly
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-27
pr: 3414
claimed_by: null
blocked_on: null
needs_bake: true
closed_at: 2026-12-28T01:06:07Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H12 · Seat and light the eyes correctly

P1 · Character art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4295. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3836](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3836-realistic-human-eyes-visible-pupils-natural-eyel.md).

**Work** — Fit cornea, iris depth, sclera shading, tear line and lid contact. Derive catchlights from actual light sources. Include spectacles, lashes and hat occlusion.

**Start in** [human-skin.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skin.js).

**Acceptance**

- [ ] At 1 m and 3 m across nine gaze targets, no iris clipping or light leaks. Lids close completely. Catchlights track moving light and neither pupil disappears in normal shade.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H12 review · 2026-12-16

H12 inherits corneal shading and pupil work from PRs [#1763](https://github.com/kevinrhaas/chicago/pull/1763) and [#2453](https://github.com/kevinrhaas/chicago/pull/2453) and moving iris targets from [#3005](https://github.com/kevinrhaas/chicago/pull/3005). On merged code across 35 bodies, four detail levels and nine directions, peak gaze error was 0.85° at 1 m and 0.83° at 3 m. All 1,108 blinks per distance reached full weight.

**Remaining work**

After H09, verify physical lid contact, tear line, iris depth, clipping, leaks, shaded pupils and moving-light catchlights at both distances. Include spectacles, lashes and hats. Blink weights alone cannot prove visual closure.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h12--t-4298) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H12 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3170 (squash d35f7c4a), with the three photo-face review libraries re-pinned to the new human-skin.js. Shut lids now overlap by 0.2 mm and sit outside each fitted eye globe, so no sample of the eye shows between shut lids from nine views at 1, 3, 8 and 12 m on any of the 74 near-level heads (was 839 samples). New gated test_human_eye_seat (152 figures). Lashes, spectacles and hats clear the eye in geometry.

Still open: at full gaze the open margin overlaps the iris by up to 0.71 mm (needs the varied rest lids reshaped), up to 9 oblique samples show the folded lid's inner skin, pupils in shade, catchlights, tear line, and before/after views at 1 m and 3 m for human review.

**Released 2026-12-23** (claim of run 12/21/2026, 9:03:49 PM CT): H12 merged into dev as #3170; open-lid iris overlap and GPU eye review remain

## H12 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

No browser check exists for what is left.

Open: open-lid iris overlap needs code; shaded pupils, catchlights and tear line need a person to look.


## H12 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3343. The open lid margin now sits outside the globe and the eye draws back 0.5 mm in a blink; photo-face library hashes refreshed. Iris over lid: LOD0 0.57 → 0, LOD1 0.77 → 0.

Still open: eye close-ups at 1 m and 3 m judged by eye (#3351 review), and a Mac browser re-run.


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): NOT FIXED by eye: at 1 m gaze-left the near iris goes flat black and a red sliver shows at the inner corner (eyes/1m-gaze-left). No full lid-closure frame was drawn.

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): no reason given


## H12 progress · 2026-12-27 (round 9)

#3357 (in #3361): per-eye sideways limit (fitEyeYaw), both eyes held together.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): NOT FIXED. Irises are centred and move together left and right. Still visible: red light at the eye corner under backlight. The shots have 3 of 9 gaze targets and no fully closed blink, so lid closure can't be judged.

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:19 PM CT): no reason given


## H12 progress · 2026-12-27 (round 10)

#3372 (in #3376): same skin-light fix; all 35 blinking face rigs close (at most 0.092 mm between the lids).

Independent review · 2026-12-27 (people review run 52060776579 on dev with #3376): NOT FIXED. Lids close fully and the irises move together. Still visible: a red-pink patch beside a stretched iris in the near eye in three-quarter (eyes/1m-gaze-left), irises barely drop on gaze down, a faint red tint at one outer corner (eyes/3m-open). 4 of 9 gaze targets are shot.

**Released 2026-12-26** (claim of run 12/26/2026, 8:54:44 PM CT): no reason given

## H12 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, headed Chromium 159, Metal, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27).

**Not passed. Both named faults are real**, and look the same in Metal and in software drawing.

- **Real: reddish patch.** A solid red wedge fills the inner corner between the near iris and the lid in the three-quarter view.
- **Real: the eyes barely drop.** Looking down, the irises still sit in the middle of the opening. Judged by eye, not measured.
- In the blink picture the lids meet except for a thin dark line at the middle of each eye. The capture is named mid-blink, so this does not show whether they close fully.

![Gaze left and gaze down, Metal left and software right](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h12-eyes-metal-software.jpg?raw=true)
![3 m open, and the blink picture](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h12-eyes-3m-blink.jpg?raw=true)

Open: both faults; five of the nine gaze targets still have no picture.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:12:39 AM CT): Mac check done 2026-12-27: named faults confirmed or cleared in the note; fixes are for round 11


## H12 progress · 2026-12-27 (round 11)

#3393 (in #3398): eye-socket lining no longer painted red (red pixels 166 → 0 in Node); a downward glance turns the eyes 6° → 25.6° with the upper lid following.

Independent review · 2026-12-27 (people review run 52130575776 on dev with #3398): NOT FIXED. The eyes now move together and drop on the downward look, and the lids close fully. Still visible: a pink-red patch at the near eye's inner corner in three-quarter (eyes/1m-gaze-left) and upper lids covering half the iris at 3 m with no pupil or catchlight (eyes/3m-open).

**Released 2026-12-27** (claim of run 12/27/2026, 7:43:38 AM CT): no reason given


## H12 progress · 2026-12-27 (round 12)

#3411 (in #3414, merged into dev 85fb79edcb): eye changes in human-skin.js, with test_skin_eye_hair_r12.mjs.

Independent review · 2026-12-27 (people review run 52173947603, batch #3414 before two take-backs; recheck run 52185195268 on the batch head): NOT FIXED. The pink eye corner is fixed. At 3 m the lids still cover 40 to 50 % of the eye (half a pupil now shows, still no catchlight), and the iris still reads as a slot. The checks that must hold still hold.

**Released 2026-12-27** (claim of run 12/27/2026, 12:15:20 PM CT): no reason given


## H12 progress · 2026-12-28 (round 13)

#3433's eye change (lids open further at 3 m glancing down, head pitch catching the glance, human-life.js) was taken back in #3436 before merge: on the batch pictures it tipped heads down (hair/peck-walk-*, eyes/3m-open). Nothing for H12 is in dev from this round.

Independent review · 2026-12-28 (people review run 52230681633 on the batch before two take-backs; recheck run 52249944322 on the merged head): NOT FIXED. Lids at 3 m, the catchlight and the narrow downward iris are as in round 12 (eyes/*).

**Released 2026-12-28** (claim of run 12/27/2026, 9:03:25 PM CT): no reason given

## Split and close · 2026-12-28

Owner, 2026-12-28: "move leftover faults to new tickets so finished work can close." This ticket closes on the part fixed and confirmed on drawn pictures; everything still wrong moved to its own ticket.

Fixed and confirmed on pictures:
- Irises not moving together / not centred when looking sideways (#3357, #3361; H12 progress round 9: review run 52035194330, 'Irises are centred and move together left and right')
- Lids not closing fully in a blink (#3372, #3376; H12 progress round 10 (review 52060776579 'Lids close fully') and round 11 (review 52130575776 'the lids close fully'))
- Eyes barely drop on a downward look (#3393, #3398; H12 progress round 11: review run 52130575776, 'the eyes now move together and drop on the downward look')
- Red/pink wedge at the near eye's inner corner in three-quarter view (#3411, #3414; H12 progress round 12: review run 52173947603 / recheck 52185195268, 'The pink eye corner is fixed')

Moved to new tickets:
- T-4725: People H12 follow-up: at 3 m upper lids cover 40-50% of the eye, no catchlight, iris reads as a slot
- T-4726: People H12 follow-up: check all nine gaze targets at 1 m and 3 m, tear line, shaded pupils, moving catchlights
