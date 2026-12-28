---
id: T-4308
title: People H22 — Correct collars, cuffs, ties and apron edges
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-28
pr: 3436
claimed_by: null
blocked_on: null
needs_bake: true
closed_at: 2026-12-28T08:58:39Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H22 · Correct collars, cuffs, ties and apron edges

P1 · Costume · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3553 P1 P6](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Author thickness, overlap, seams and attachment points for collars, neckwear, trim and apron bibs. Verify ties and stripe direction against dated references. Own neckwear, apron edges and trim from T-3553 P1/P6. The existing wardrobe ticket retains period cut and silhouette.

**Start in** [human-collar.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-collar.js).

**Acceptance**

- [ ] John, Mary, Patrick and three other roles at 1.5/3/10 m pass a turn, deep breath and reach. No floating edges, sharp shoulder cuts or exposed gaps. Include period comparison.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H22 review · 2026-12-16

Dev [#2165](https://github.com/kevinrhaas/chicago/pull/2165), [#2171](https://github.com/kevinrhaas/chicago/pull/2171), [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) improve collars, cuffs and seams. CPU tests pass 84 faired edges and 272 sleeve hems. T-4393 separately reduces Frances’s sharp sleeve folds from 184 to 60 and 72 at the two nearest levels. T-4393 is a separate candidate at this review.

**Remaining work**

Review John, Mary, Patrick and three additional roles at 1.5, 3 and 10 m through turns, deep breaths and reaches. Verify neckwear, stripe direction and apron attachment against dated plates. Check for floating trim, gaps or sharp cuts.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h22--t-4308) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H22 progress · 2026-12-21

Merged into dev as [#3131](https://github.com/kevinrhaas/chicago/pull/3131) (squash d8f716a1). This is the independent fixture-and-evidence part (H08, T-4294, is still open) plus one fix: Kate the cook's apron bib is now skinned to her bodice and, where sewn, to the waistband (`human-collar.js` LAYERS with a new `tuck: false` option). Through-share of the bib over the waistband: LOD0 57% → 0%, LOD1 41% → 0%, LOD2 9% → 0.7%.

**Evidence:** `tools/test_human_neckwear_motion.mjs` (gated, about 2.5 min): John, Mary, Patrick, Kate, the 1812 private and Peck at the LOD chosen at 1.5, 3 and 10 m on Full, Balanced and Light, in six poses (70° looks, a deep breath, three reaches), measuring through-share, lifted edges and new creases against bounds, with open defects held to `tools/neckwear_motion_baseline.json`. CPU only.

**Still open (so this stays open):**
- Recorded defects: John's tie through the lapel facings (49% at LOD0 on a turn) and his collar creases; Mary's cuffs over the bodice on a reach (10–15%) and strap-frill creases; Patrick's neckerchief at LOD2 (10%); the private's crossbelt creases; Peck's waistcoat through its rolled collar (45–50%) and lapels through the tailcoat (10–14%); Kate's bib sides on a reach across (5–20%).
- Striped shirt sleeves run their stripes round the arm (98%); fixing it is a fabric.js change that needs the Charles coat re-admitted.
- Visual review on a real build, period plates, and matched views in motion.

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:50 PM CT): H22 neckwear review and bib fix merged into dev as #3131; progress recorded; recorded defects and visual review still open

## H22 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3205 (squash 696842ca). Fixed in code (human-collar.js hangFromNeck and new LAYERS rows; human-drape.js SEWN_ON): John Glessner's four-in-hand no longer crosses his lapel facings on a reach (49% → 0% at LOD0), Peck's rolled collar stays on his waistcoat (0% at LOD0/1, 4% at LOD2 against 5%), and Peck's collar points and Patrick's neckerchief follow the garment under them. Some other reductions come from a measurement fix in test_human_neckwear_motion.mjs (each ray keeps the body part nearest at rest), not from code.

Still open: John's collar creases on a turn, Mary's strap-frill creases, the bib over the bodice at LOD1 and lifting at LOD2, the striped-sleeve fix (needs the Charles coat re-admitted), and matched views in motion with a person's review.

**Released 2026-12-24** (claim of run 12/21/2026, 11:29:39 PM CT): H22 neckwear fixes merged into dev as #3205; creases, bib and views in motion remain

## H22 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**Visible fault.** At the 1812 fort the soldiers' white crossbelts are torn into jagged edges at the shoulder, with the coat showing through, on two men near the camera at Full. See pictures/route-1812-full.jpg.

Open: needs code, with the creases already listed, then visual review.

## H22 progress · 2026-12-24 (collar under the jaw, strap frills)

PR [#3241](https://github.com/kevinrhaas/chicago/pull/3241) into dev, separate from the crossbelt PR #3228. Code: human-collar.js `clearJaw` and `offHead`, human-trim.js `evenWeights`.

- John Glessner's standing shirt collar ran up into the underside of his jaw, tearing a jagged edge. The collar's top now stops 3 mm under the jaw round the sides and back (up to 21 mm lower at LOD0, 346 points); the front stays as cut so the tie knot stays covered. Turn creases 42 → 43 with the head's weight moved to the neck.
- Mary's apron strap frills took uneven bodice weights from point to point and crumpled on a raised arm or a reach. The weights are now evened along the strip: creases 83 → 30 at LOD0 and 57 → 19 at LOD1, through-share under 2%.

Before (top) and after (bottom), desktop then phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/17cf8988275bd2285782be62a86cf127db790e24/evidence/T-4308/jd.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/17cf8988275bd2285782be62a86cf127db790e24/evidence/T-4308/jp.png?raw=true" width=200>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/17cf8988275bd2285782be62a86cf127db790e24/evidence/T-4308/md.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/17cf8988275bd2285782be62a86cf127db790e24/evidence/T-4308/mp.png?raw=true" width=200>

Still open: John's collar at the far side of a wide turn and under the chin front; Mary's bib through-share at LOD1 (6%) and lift at LOD2 (27%); Kate's bib at LOD2; the striped sleeves (need the Charles coat re-admitted); a person's review of matched views in motion.

## H22 progress · 2026-12-26

Merged into dev in batch kevinrhaas/chicago#3335 (merge commit 2a3e2169c) as #3228. Live coat cloth within 12 mm of a skinned rider strap (human-layover.js riders) is held to the skeleton and eases free over 3 cm (human-garments.js RIDER_HOLD_M, RIDER_EASE_M). On the real 1812 private, idle and in a turning walk at lod0 and lod1, the coat's back under the crossbelts went from 3.2–4.2 mm out to 0. `tools/test_human_garment_riders.mjs` is in the gate. Node only.

Still open: a Mac browser re-run of the near soldiers at Full to confirm the belts no longer look torn at the shoulder.

**Released 2026-12-26** (claim of run 12/24/2026, 12:29:17 PM CT): H22 coats held under crossbelts merged into dev in batch #3335; Mac browser re-run remains


## H22 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3344. CHIN_FRONT in human-trim and the bib now takes the apron skirt's weights. John's chin room 0.4–0.8 → 2.6–3.4 mm; Mary's bib lift LOD0 7.1 → 0, LOD1 12.5 → 0, LOD2 27.3 → 9.1%. The remaining bib 'through' readings are the sleeve crossing in front (arm across), not the bib.

Still open: John's far-side neck clips up to 2.5 mm on a wide left turn; LOD2 bib lift 9.1%; close-up look (#3351 review).


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): NOT FIXED by eye: Kate's apron bib reads as a strapless rectangle and thin black rings float off the neckline (collars/kate-apron-bib-front); John's collar is jagged and the tie knot sticks out on a turn (collars/john-turn-f03, f06).

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): no reason given


## H22 progress · 2026-12-27 (round 9)

#3356 (in #3361): neckband lies on the bodice, bib straps added, knot tucked under.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): NOT FIXED. Mary's bib frill stands off the left shoulder (collars/mary-apron-bib-three-quarter); dark specks poke through Kate's straps (kate-apron-bib-front); John's collar edge is jagged at the neck (john-turn-f02, f04); the 1812 crossbelt ends stick out at the waist.

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:22 PM CT): no reason given


## H22 progress · 2026-12-27 (round 10)

#3375 (in #3376): collar edge reads only points near the neck (346 points drawn down → 0); Kate's straps follow the dress on five lines (2.1 → 0.3 mm); Mary's frills built 4 mm out instead of 12. The 1812 crossbelt ends need a coordinated fix (sign error in fairOuterSteps moves every carried trim).

Independent review · 2026-12-27 (people review run 52060776579 on dev with #3376): NOT FIXED. Still visible: John's blotchy lapels, a tie cut off square and torn-looking shoulder creases (collars/john-turn-f00, f06); a jagged doubled edge where Kate's bib meets the skirt; Mary's frills still flare past the shoulders from the front; the soldier's lace shows through the crossbelt and its ends stop square.

**Released 2026-12-26** (claim of run 12/26/2026, 8:54:48 PM CT): no reason given

## H22 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, headed Chromium 159, Metal, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27).

**Not passed. All the named faults are real.** John and Kate were compared in both and look the same in Metal and in software drawing.

- **Real: John's lapels are blotchy**, with cloudy light and dark patches.
- **Real: his tie is cut off square.** The shoulder and armhole seams also look torn when he turns.
- **Real: rough edge where Kate's bib meets her skirt.** A jagged, doubled edge; the strap ends also overlap the bib top.
- **Real: 1812 belts**, seen in the live town. The belt edges are ragged at the shoulder, the coat lace lies over the belt, and the belt turns into a square-ended band at the waist.
- Also real: Mary's frills stand out past her shoulders from the front.

![John, Kate and Mary](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h22-john-kate-mary.jpg?raw=true)
![1812 crossbelt in the live town](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h22-belt-1812-live.jpg?raw=true)

Open: all of the above.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:12:39 AM CT): Mac check done 2026-12-27: named faults confirmed or cleared in the note; fixes are for round 11


## H22 progress · 2026-12-27 (round 11)

#3397 (in #3398): smoother lapel facing shading, tie tucked under the waistcoat opening, Kate's bib no longer through the waistband, Mary's frills 47 → 20–22 mm past the strap, 1812 lace under the belt at rest (Node).

Independent review · 2026-12-27 (people review run 52130575776 on dev with #3398): NOT FIXED. Mary's bib edges are clean. Still visible: a pale blotchy patch on John's lapel and a ragged shoulder outline when he turns (collars/john-turn-f03, f05); the 1812 soldier's lace through the crossbelts at the front; the belt ends square at the back (Kevin's decision on the wider re-lay still open).

**Released 2026-12-27** (claim of run 12/27/2026, 7:43:45 AM CT): no reason given


## H22 progress · 2026-12-27 (round 12)

#3409 (in #3414, merged into dev 85fb79edcb): lace no longer drawn under the belts (46 of 300 to 0); John's seam edges 437 to 103; lapel facing roughness 0.6 to 0.75. The cartridge box lift over the belt end was taken back: it broke tools/test_human_fit_layers.mjs and the box's fit goes with the modelled box (the T-3553 Blender work).

Independent review · 2026-12-27 (people review run 52173947603, batch #3414 before two take-backs; recheck run 52185195268 on the batch head): NOT FIXED. Lace through the belts is fixed. The lapel patch, the shoulder and the frill still show.

**Released 2026-12-27** (claim of run 12/27/2026, 12:15:27 PM CT): no reason given


## H22 progress · 2026-12-28 (round 13)

#3428 (in #3436, merged into dev 240545c744): lapel facing normals from the poses, shoulder seams stop at the armhole, a narrower frill over the shoulder (human-pits.js, human-trim.js).

Independent review · 2026-12-28 (people review run 52230681633 on the batch before two take-backs; recheck run 52249944322 on the merged head): NOT FIXED. The pale patch on Mr. Glessner's lapel is gone (collars/john-turn-*). Still visible: the nick at the armhole and the frill corner.

**Released 2026-12-28** (claim of run 12/27/2026, 9:03:29 PM CT): no reason given

## Split and close · 2026-12-28

Owner, 2026-12-28: "move leftover faults to new tickets so finished work can close." This ticket closes on the part fixed and confirmed on drawn pictures; everything still wrong moved to its own ticket.

Fixed and confirmed on pictures:
- Mary's apron bib edges (lift and frayed edges) (#3344, #3346, #3397, #3398; H22 progress round 11: review run 52130575776, 'Mary's bib edges are clean')
- 1812 soldier's coat lace showing through the crossbelts (#3409, #3414; H22 progress round 12: review run 52173947603 / recheck 52185195268, 'Lace through the belts is fixed')
- Pale blotchy patch on John Glessner's lapel (#3405, #3414, #3428, #3436; H22 progress round 13: review run 52230681633 / recheck 52249944322, 'The pale patch on Mr. Glessner's lapel is gone')

Moved to new tickets:
- T-4727: People H22 follow-up: nick at John Glessner's armhole and a ragged shoulder outline when he turns
- T-4728: People H22 follow-up: Mary's apron strap frill corner stands out past her shoulder from the front
- T-4729: People H22 follow-up: 1812 crossbelts ragged at the shoulder and ending square at the waist and back
- T-4730: People H22 follow-up: confirm Kate's bib-to-skirt join, her strap ends, and John's tie on pictures
- T-4731: People H22 follow-up: add bow ties, ascots, wing and turned-down collars and diagonal tie stripes

Still the owner's to decide (carried in the notes, not work):
- Wider re-lay of the 1812 crossbelt ends (H22 round 11: 'Kevin's decision on the wider re-lay still open').
