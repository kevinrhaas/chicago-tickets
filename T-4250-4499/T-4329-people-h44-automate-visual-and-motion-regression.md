---
id: T-4329
title: People H44 — Automate visual and motion regression checks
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
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H44 · Automate visual and motion regression checks

P1 · QA · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4289, T-4290, T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Near gait passes the planted-foot unit checks. A separate 8 mm proximity window also counts movement at contact boundaries. Validate by phase. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_walk_strip.html#L231-L275). Recheck current dev. Reuse [T-3553](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Extend current motion reports with phase-aware shoe slip, body/prop contact, pose discontinuities, page churn, visible substitutions and timing. Save the failing frame and neighbours. Separate deterministic errors from art review.

**Start in** [qa_people_motion_t3553.mjs](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/qa_people_motion_t3553.mjs).

**Acceptance**

- [ ] Inject one synthetic defect of each class in fixtures and detect all of them. Three clean repeats agree. Ratchet confirmed errors in CI and retain human review for perceptual changes.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H44 review · 2026-12-16

Dev [#2974](https://github.com/kevinrhaas/chicago/pull/2974), [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) supply motion checks. qa_people_motion_t3553.mjs reports jumps, pops and overlaps. T-4393 catches John’s old wrist jump on the first frame but covers only selected faults. T-4393 is a separate candidate at this review.

**Remaining work**

Inject phase slip, contact, pose jumps, page churn, visible substitutions and timing defects. Detect all, save each failing frame and neighbours, verify three agreeing clean repeats and enforce confirmed errors in CI. Keep art review separate.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h44--t-4329) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H44 progress · 2026-12-20

[PR #3088](https://github.com/kevinrhaas/chicago/pull/3088) merged into dev. Tooling only; nothing in the town changes.

- `tools/people_motion_classify.mjs` sorts a motion trace into six classes (shoe slip, body contact, pose snaps, face-page churn, visible substitutions, timing). It keeps errors apart from art-review items and saves each failing frame with two neighbours either side.
- `tools/test_people_motion_regression.mjs` injects one defect of each class into a clean walking trace and catches every one at its frame, at 30, 60 and 120 Hz. Review cases never become errors, and three clean repeats are byte-identical.
- `tools/qa_people_motion_cpu.mjs --check` walks four figures on the CPU and ratchets error counts in the gate against `tools/people_motion_baseline.json`. The baseline holds 5 pose errors found on dev at 120 Hz: John Glessner's right forearm and hand, and the 1812 private's right hand. These are filed as T-4456.
- `qa_people_motion_t3553.mjs` now records a classifier trace for each browser run.

**Still open:** a real browser run of the classes with evidence attached. Shoe slip is measured only on CPU walks. Contact covers bodies only, not props. Matched before and after views in motion and the evidence write-up are not done. The ratchet gates counts, not frames. Integration depends on T-4294.

**Released 2026-12-20** (claim of run 12/19/2026, 7:51:42 PM CT): Classifier, fixtures and CPU ratchet merged in PR #3088; a browser run with evidence remains

## H44 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3215. Contact checks now cover carried props as well as bodies: people_motion_classify.mjs has `prop` (a carried thing through its carrier's body or clothing) and `grip` (the thing leaving the hand: 3 frames over 2 cm from the fist, or one frame over 5 cm; thresholds proposed, not measured). Injected-defect fixtures catch each at the right frame. qa_people_motion_cpu --check adds five carrying walks at 30 and 120 Hz (maid with pail, brush and shouldered broom; Glessner with an axe; the 1812 private with a hoe). humans.js now places tools after the skirt is solved, so an axe or hoe no longer dips 1–5 cm into coat skirts each stride. The 5 old baseline pose errors were already fixed on dev by T-4456.

Recorded in the baseline, not fixed (follow-up candidates): axe or hoe 4–13 cm inside the coat skirts on the first 3 frames; the maid's right little finger snapping 41° on the brush; her right forearm flipping 44–156° then stepping 8–11° with the shouldered broom; her right hand stepping 11° twice with the pail at 120 Hz.

Still open: a real browser run of the classes with evidence, matched before/after views in motion.

**Released 2026-12-24** (claim of run 12/24/2026, 12:21:21 AM CT): H44 prop and grip contact checks merged into dev as #3215; browser run with evidence remains

## H44 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**The browser run now exists, and it does not repeat.** 301 runs across 1812, 1835, 1871 and 1904 on Metal, no page errors. The classifier reported 861 pose, 469 contact, 15 timing and 1 churn error. Three identical runs of glessner-household-tour stops 1 and 2 gave 6, 1 and 1 pose errors at stop 1 and 0, 0 and 1 at stop 2, with different digests, so browser counts are not yet a stable measure. Likely real because it recurs at the same size across many people: the 1904 maids' right little finger stepping about 41° in one frame, 231 times in the saved 1904 runs. The CPU baseline already lists it and puts it down to the held brush's grip. The CPU ratchet and injected-defect tests pass.

Open: the browser recorder needs to be made repeatable (code), the maid's finger fixed, and views in motion.

## H44 progress · 2026-12-26

Merged into dev in batch kevinrhaas/chicago#3335 (merge commit 2a3e2169c) as #3227. The browser motion recorder runs in lockstep: a virtual clock, seeded chance, and every frame's bodies in before the next (`people_motion_lockstep.mjs`, `people_motion_recorder.mjs`). `tools/test_people_motion_lockstep.mjs` records the same street three times frame for frame, whenever its bodies arrive. Free-running, the same street does not repeat. Node only.

Still open: a Mac browser re-run with the lockstep recorder to confirm it repeats on Metal, the maid's finger, and views in motion.

**Released 2026-12-26** (claim of run 12/24/2026, 12:29:29 PM CT): H44 lockstep recorder merged into dev in batch #3335; Mac browser re-run remains


## H44 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3337. The maid's finger flip came from the eased finger state being cleared on a LOD switch; it now carries across. Largest finger step 32.7° → 16°, gated by test_people_finger_grip.

Still open: hand close-up frame strip judged by eye (#3351 review), and a Mac browser re-run.


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): COULDN'T JUDGE the detector itself; the pictures show a contact fault it should catch: Mary's lower hand is open and the broom handle passes through her palm (finger/mary-sweep-hand-f00..07).

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): no reason given


## H44 progress · 2026-12-27 (round 9)

#3355 (in #3361): fingers wrap the worked handle; palm checks in people_motion_classify.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): Broom grip FIXED: both hands wrap the handle in all frames (finger/mary-sweep-hand-f00..f07, mary-sweep-left-hand). Only the grip was judged; the rest of the ticket's regression scope stays open.

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:36 PM CT): no reason given

## H44 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, Metal, headed Chromium 159, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27).

**Not passed. The lockstep recorder does not repeat on Metal, and it now raises false alarms.**

- **Three identical runs still differ.** The Glessner tour's stops 1 and 2 gave 35, 35 and 37 pose errors, then 18, 17 and 17. The counts are now close, but all the digests differ and no error falls on the same frame in all three. Some of this is a late start: run 3's stop 2 matches 17 of run 1's 18 errors when shifted by 6 frames. The rest is not explained.
- **Every pose error is on someone outside the picture.** A fourth run also logged each person's `unseen` flag: 52 of 52 errors were on people off screen. #3363 poses them 15 times a second on purpose, so at 30 frames a second their toes and feet hold for a frame and then step 30 to 45°. Nobody can see it. The classifier needs to skip unseen people, or judge them at 15 a second.
- **Passes:** the injected-defect test, the Node lockstep test and the CPU ratchet (18 walks at or under baseline). No page errors.
- The recorder's own events repeated in kind each run and are worth a look: Minnie Flum and Mary Reynolds each flagged as inside something, Marie Annie Hoff turning 40° in one frame, and Minnie Flum popping out at about 31 m. They were not checked by eye or for being on screen.

[Errors by run, with the off-screen flag](https://github.com/kevinrhaas/chicago-evidence/blob/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27/hardware/h44-errors.json).

Open: a repeatable start in the browser, and the unseen-people rule in the classifier.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:30:45 AM CT): Mac check done 2026-12-27: results in the note; none passes everything it asks for
