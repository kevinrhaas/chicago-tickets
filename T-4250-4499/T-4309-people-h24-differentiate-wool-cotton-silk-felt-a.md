---
id: T-4309
title: People H24 — Differentiate wool, cotton, silk, felt and leather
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

## H24 · Differentiate wool, cotton, silk, felt and leather

P1 · Look development · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4308. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3553](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Calibrate physical weave scale, broad roughness, seam normals and grazing sheen. Break up uniform dark coats, hat brims and boots. Filter high frequencies with distance. Reuse the T-3553 garment shader work. The old T-2804 header is not an active material ticket.

**Start in** [fabric.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/fabric.js).

**Acceptance**

- [ ] Under the same moving light two reviewers can distinguish at least four of five swatches. Black lapels remain legible, brass stays metal and no weave flicker appears during a slow pan.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H24 review · 2026-12-16

Dev [#1733](https://github.com/kevinrhaas/chicago/pull/1733) and [#2378](https://github.com/kevinrhaas/chicago/pull/2378) supply weave, sheen and hat finishes in fabric.js, including distance filtering. test_fabric.mjs passes shader integration. T-4393 leaves materials unchanged. T-4393 is a separate candidate at this review.

**Remaining work**

Use identical moving light on wool, cotton, silk, felt and leather. Two reviewers must each distinguish at least four. Verify dark lapels, brass and slow-pan flicker.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h24--t-4309) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H24 progress · 2026-12-22

Merged into dev as [#3164](https://github.com/kevinrhaas/chicago/pull/3164) (squash a85b8c74).

- New `tools/test_fabric_swatches.mjs` (gated) puts wool, cotton, silk, felt and leather under one moving sun using fabric.js itself. Every mid and dark pair is now at least 2.09 L* apart (dark wool–cotton was 1.69).
- fabric.js: cotton twill sheen 0.16 → 0.04; the heather's two fine octaves fade by `fwidth` before they alias (slow-pan shimmer at 20 mm per pixel 0.75 → 0.13 L* RMS or below); brass, gilt and white-metal buttons drawn at metalness 0.9 via `metalFor()`.
- Charles coat admission and derivation re-pinned; his coat draws as before.
- No new texture, geometry or program, so the 1871 phone and shared ceilings are unchanged (not measured on device).

**Still open (needs eyes or a device):** two reviewers telling four of five materials apart under moving light; dark lapels, brass and slow-pan flicker on a real GPU; matched before/after motion views. Evidence so far is Node-only, so the ticket stays open per PEOPLE-REALISM.

**Released 2026-12-21** (claim of run 12/21/2026, 9:03:49 PM CT): H24 merged into dev as #3164; remaining acceptance needs reviewers and a device

## H24 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: two people have to tell the swatches apart.

## H24 progress · 2026-12-24 (leather, deerskin, silk)

Draft PR [#3236](https://github.com/kevinrhaas/chicago/pull/3236) into dev. After #3164 leather was the weakest of the five: black boots drew as plastic with one white blob, brown shoes and moccasins as flat clay, silk had no lustre, and a garment a record calls deerskin or silk was drawn as its body's cloth.

- fabric.js, same one cloth program: shoes, boots, belts and crossbelts take a hide (pebbled grain, creases where the foot bends placed by each shoe's own length, toe scuffs, polish from the material's roughness); moccasins and buckskin are matt with a nap; silk hats, neck and lapel silks, finery silks and dresses recorded as silk take a brighter highlight that moves with the light.
- `wearCloths` reads the dress record, so "deerskin leggings" or a "silk dress" is drawn as that on any body. Aprons, blankets and breechcloths keep their own cloth.
- Felt, straw, wool, linen and cotton draw as before. No new texture, geometry or program. Charles coat re-pinned.
- test_fabric.mjs and test_fabric_swatches.mjs extended. QA tool: `tools/qa_fabric_t4309.mjs` (any recorded person, any part of their dress, any sun bearing, either tree).

Before and after, desktop. Boots and shoes (1812 officer, 1904 gentleman, coachman on a dusty day, 1812 private):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1fff4bc444b30a9b3fedc95fec37c68048a755aa/evidence/T-4309/boots.png?raw=true" width=900>

Moccasins and a settler's work shoes:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1fff4bc444b30a9b3fedc95fec37c68048a755aa/evidence/T-4309/mocc.png?raw=true" width=900>

A voyageur whose record names deerskin:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1fff4bc444b30a9b3fedc95fec37c68048a755aa/evidence/T-4309/deer.png?raw=true" width=900>

An 1835 black silk dress and two 1904 silks:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1fff4bc444b30a9b3fedc95fec37c68048a755aa/evidence/T-4309/silk.png?raw=true" width=900>

Hats and lapels (felt and straw meant to stay as they were):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1fff4bc444b30a9b3fedc95fec37c68048a755aa/evidence/T-4309/hat.png?raw=true" width=900>

The sun swung round the figure, matched views:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1fff4bc444b30a9b3fedc95fec37c68048a755aa/evidence/T-4309/sun.png?raw=true" width=900>

Before and after, phone (390 wide, Light detail):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1fff4bc444b30a9b3fedc95fec37c68048a755aa/evidence/T-4309/ph.png?raw=true" width=700>

**Still open (needs eyes or a device):** two reviewers telling four of five materials apart under moving light, and a look on a real GPU; these pictures are from the cloud's software renderer. Leftovers, not filed: T-4328's dry-day dust greys a coachman's black boots and silk hat; boot and shoe shapes are still low-polygon; silk is found only where a record says "silk dress" or "silk gown" or the finery says silk.

**Released 2026-12-24** (claim of run 12/24/2026, 12:34:43 PM CT): H24 leather, deerskin and silk merged into dev as #3236 (f71884cb4); remaining acceptance needs two reviewers and a real GPU


## H24 progress · 2026-12-27 (round 9)

#3353 (in #3361): shadow acne fix; jet as a fixed bead cell.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): NOT FIXED. The five swatches now read differently. Still visible: moiré across the wool pinstripe and the silk, banding and flat faces on the felt crown, flat-faceted leather boot toes (materials/*).

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:25 PM CT): no reason given


## H24 progress · 2026-12-27 (round 10)

#3371 (in #3376): weave waves fade by screen rate (left past half a cycle a pixel 0.42 → 0), stripes tent-filtered, wool sheen .22 → .25; felt and silk hats turned right way out; hats and shoe toes smoothed (61–68° → 32–37° between faces).

Independent review · 2026-12-27 (people review run 52060776579 on dev with #3376): NOT FIXED. Felt is fine. Still visible: moiré bands across wool, cotton and silk at 960x600 (materials/*), possibly partly the software renderer's filtering; trousers carry the boots' leather grain; silk's black yoke reads as holes.

**Released 2026-12-26** (claim of run 12/26/2026, 8:54:51 PM CT): no reason given

## H24 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, headed Chromium 159, Metal, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27).

**Not passed. One named fault is real, one is not.**

- **Real: wavy bands on wool, cotton and silk, but the cause is not what the review guessed.** They are not the software renderer's filtering. The lines keep the same spacing on Metal at 1x, on Metal at 2x, in software drawing and with shadows off. That points to the drawn weave itself (`fabric.js`) being too coarse and too dark, not to screen moiré or shadow. More filtering will not remove it. The cause is inferred from those four comparisons; no weave setting was changed to prove it.
- **Not real: boot leather grain on the trousers.** The picture shows the coachman's tall black boots. His white breeches start above them, at the knee.
- Also real: the black beads on the silk yoke read as holes, and John's pinstripes zigzag on the lapels.

![Rows: Metal 1x, software, Metal 2x, Metal with shadows off](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h24-cloth-metal-software.jpg?raw=true)
![The boots, and the same coachman in the town](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h24-boots.jpg?raw=true)

Open: the weave's size and strength; the slow-pan flicker test was not run.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:12:39 AM CT): Mac check done 2026-12-27: named faults confirmed or cleared in the note; fixes are for round 11


## H24 progress · 2026-12-27 (round 11)

#3392 (in #3398): weave about half as coarse (wool wale 1.7 → 0.71 mm), lower relief and colour weight, three-plane lay; stripes run along sleeves and lapel roll lines; jet beads get a lit crown (Node: false bands 7.13% → 0.12%).

Independent review · 2026-12-27 (people review run 52130575776 on dev with #3398): NOT FIXED. The five swatches now read as different cloths. Still visible: a pale mottled wash on the wool lapels and pinstripes that kink across them (materials/wool.jpg); the silk reads as plastic (materials/silk.jpg). No brass is in the kit.

**Released 2026-12-27** (claim of run 12/27/2026, 7:43:48 AM CT): no reason given


## H24 progress · 2026-12-27 (round 12)

#3405 (in #3414, merged into dev 85fb79edcb): a sack coat's lapel facing drawn in its coat's wool; the stripe lay runs on across the lapel notch. The silk highlight's tint and drawn-out lobe were taken back after the pictures (SILK_LOOK tint 0, along and athwart 1): they drew Mrs. Armour's silk with stronger streaks and Mr. Glessner's black lapel as a broad pale wash. The recheck run shows both gone.

Independent review · 2026-12-27 (people review run 52173947603, batch #3414 before two take-backs; recheck run 52185195268 on the batch head): NOT FIXED. The wool wash is fixed. Stripe kinks still show; the silk still reads as plastic; brass does not read as metal. The swatches are still distinct.

**Released 2026-12-27** (claim of run 12/27/2026, 12:15:30 PM CT): no reason given


## H24 progress · 2026-12-28 (round 13)

#3429 (in #3436, merged into dev 240545c744): dress-silk sheen, domed metal buttons, a seam where a patterned sleeve meets the body (fabric.js); Charles coat admission re-pinned.

Independent review · 2026-12-28 (people review run 52230681633 on the batch before two take-backs; recheck run 52249944322 on the merged head): NOT FIXED. Silk no longer reads as plastic and brass reads as metal (materials/silk*, brass-r13-close-*). The new sleeve seam on the pinstripe reads as a real set-in seam, a little low. Still visible: the stripe jog at the lapel notch.

**Released 2026-12-28** (claim of run 12/27/2026, 9:03:32 PM CT): no reason given

## Split and close · 2026-12-28

Owner, 2026-12-28: "move leftover faults to new tickets so finished work can close." This ticket closes on the part fixed and confirmed on drawn pictures; everything still wrong moved to its own ticket.

Fixed and confirmed on pictures:
- Five swatches (wool, cotton, silk, felt, leather) not reading as different cloths (#3392, #3398; H24 progress round 11: review run 52130575776, 'The five swatches now read as different cloths'; round 12 'The swatches are still distinct')
- Banding and flat faces on the felt crown (#3371, #3376; H24 progress round 10: review run 52060776579, 'Felt is fine')
- Pale mottled wash on the wool lapels (#3405, #3414; H24 progress round 12: review run 52173947603 / recheck 52185195268, 'The wool wash is fixed')
- Silk reading as plastic; brass buttons not reading as metal (#3429, #3436; H24 progress round 13: review run 52230681633 / recheck 52249944322, 'Silk no longer reads as plastic and brass reads as metal')
- Wavy weave bands on wool, cotton and silk (weave too coarse) (#3392, #3398; Mac 12/27 confirmed the bands; round 11 review no longer lists bands and calls the swatches distinct (implicit, not stated outright))

Moved to new tickets:
- T-4732: People H24 follow-up: pinstripes jog at the lapel notch; new sleeve seam sits a little low
- T-4733: People H24 follow-up: two-reviewer swatch test under moving light and slow-pan flicker on a real GPU
- T-4734: People H24 follow-up: low-poly boots and shoes, dust greying black boots and silk hat, narrow silk rule
