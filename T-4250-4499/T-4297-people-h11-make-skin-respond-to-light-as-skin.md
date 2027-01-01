---
id: T-4297
title: People H11 — Make skin respond to light as skin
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

## H11 · Make skin respond to light as skin

P1 · Look development · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4295, T-4296. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3881](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3881-moderate-photographic-skin-mottling-and-join-fac.md).

**Work** — Author calibrated albedo, micro-normal, roughness and thickness data. Compare energy-bounded diffusion and ear transmission options. Carry the same colour model into neck, hands and ears.

**Start in** [human-skin.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skin.js).

**Acceptance**

- [ ] Paired light sweep in overcast, backlight and warm lamplight shows no hard jaw boundary, wax sheen or fixed shadow. Approve several complexions and ages with cost measured against 05.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H11 review · 2026-12-16

H11 inherits procedural pores, scatter, sheen and roughness from PR [#1748](https://github.com/kevinrhaas/chicago/pull/1748). PR [#2495](https://github.com/kevinrhaas/chicago/pull/2495) softened mottling and joined facial and neck tone. Deployment tests check exposed skin gains.

**Remaining work**

After H09 and H10, calibrate albedo, micro-normal, thickness, diffusion and ear transmission. Compare face, neck, hands and ears in overcast, backlight and lamplight across ages and complexions. Check jaw seams, wax sheen, fixed shadows and H05 cost.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h11--t-4297) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H11 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: needs the skin calibration (code), then visual review.


## H11 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3336. Skin now uses a calibrated surface (F0 0.028, roughness 0.45–0.70), an energy-bounded diffusion table and thin-skin transmission; human-skin oil 0.14→0.06 with a 0.45 roughness floor. Gated by test_skin_calibration: sky sheen 0.84/3.38 → 0.27/1.09, diffusion energy 1.129 → 1.000, backlit ear red 3.6–4.6%.

Still open: visual light sweep (daylight, overcast, backlight, lamplight) judged by eye; build-server close-ups from #3351 are with an independent reviewer.


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): NOT FIXED by eye: lamplight shows striped moiré over face, hat and coat (skin/john-lamplight, isabella-lamplight); backlight looks like daylight, no rim or ear glow. Stripes may partly be the software renderer (shadow acne); needs a real-GPU look.

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:01:55 AM CT): no reason given


## H11 progress · 2026-12-27 (round 9)

#3353 (in batch #3361, merged into dev): figure shadows calibrated so lit faces no longer self-shadow (17–100% acne → 0%); jet bead cell fixed.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): NOT FIXED. Striping and blotches are gone from every face. Still visible: a hard dark cut-off from chin to ear under lamplight (skin/john-lamplight), a light diagonal band in daylight (skin/john-daylight), and a red glow at the far eye corner under backlight (skin/potawatomi_woman-backlight).

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:16 PM CT): no reason given


## H11 progress · 2026-12-27 (round 10)

#3372 (in batch #3376, merged into dev): one normal across the jaw's texture seam (split 8–24° → 0.01–0.03°); light through skin stopped in front of the ears (red pixels in backlit faces 129 → 0).

Independent review · 2026-12-27 (people review run 52060776579 on dev with #3376): NOT FIXED. The hard jaw edge is gone. Still visible: a pale dotted line along Isabella's hairline in all three lights, and her neck and shoulders pinker than her face (skin/isabella-*). The backlight shot reads as front-lit, so ear glow can't be judged.

**Released 2026-12-26** (claim of run 12/26/2026, 8:54:36 PM CT): no reason given

## H11 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, headed Chromium 159, Metal, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27).

**Not passed. Both named faults are real**, and look the same in Metal (1x and 2x) and in software drawing.

- **Real: pale dotted line along Isabella's hairline.** Seen in daylight and overcast.
- **Real: her neck and shoulders are pinker than her face.** The chin is yellowish where it meets the neck.

![Isabella on Metal 1x, Metal 2x and software drawing](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h11-isabella-metal-1x-2x-software.jpg?raw=true)

Open: both faults; approving several ages and complexions needs Kevin's eye.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:12:39 AM CT): Mac check done 2026-12-27: named faults confirmed or cleared in the note; fixes are for round 11


## H11 progress · 2026-12-27 (round 11)

#3393 (in batch #3398, merged into dev): the cap edge under the hair is one colour (edge brightness p90 0.451 → 0.147 in Node); Isabella's neck lightness 1.31× → 1.08× the face.

Independent review · 2026-12-27 (people review run 52130575776 on dev with #3398): NOT FIXED. The pale dotted hairline is still visible across Isabella's forehead in all three lights (skin/isabella-*), so the Node measure doesn't match the drawn scene. John's neck and face now match. The backlight shot still reads as front-lit.

**Released 2026-12-27** (claim of run 12/27/2026, 7:43:41 AM CT): no reason given


## H11 progress · 2026-12-27 (round 12)

#3411 (in #3414, merged into dev 85fb79edcb): skin and hair changes in human-life.js and human-skin.js, with test_skin_eye_hair_r12.mjs.

Independent review · 2026-12-27 (people review run 52173947603, batch #3414 before two take-backs; recheck run 52185195268 on the batch head): NOT FIXED. The hairline, the forehead band and the backlight still look as before.

**Released 2026-12-27** (claim of run 12/27/2026, 12:15:24 PM CT): no reason given


## H11 progress · 2026-12-28 (round 13)

#3433 (in #3436, merged into dev 240545c744): a child's solid hair cap gets a smoother outline (CAP_EDGE bias), and skin lit from behind glows at its silhouette (BACK_FUZZ rim), human-skin.js; Node test test_skin_eye_hair_r13.mjs.

Independent review · 2026-12-28 (people review run 52230681633 on the batch before two take-backs; recheck run 52249944322 on the merged head): NOT FIXED. The hairline row, the band across the forehead and the backlit look still read as before on the pictures (hair/*, skin/*).

**Released 2026-12-28** (claim of run 12/27/2026, 9:03:21 PM CT): no reason given

## Split and close · 2026-12-28

Owner, 2026-12-28: "move leftover faults to new tickets so finished work can close." This ticket closes on the part fixed and confirmed on drawn pictures; everything still wrong moved to its own ticket.

Fixed and confirmed on pictures:
- Striped moire and blotches over faces under lamplight (shadow acne on figures) (#3353, #3361; H11 progress round 9: independent review run 52035194330 on dev with #3361, 'Striping and blotches are gone from every face')
- Hard dark cut-off from chin to ear under lamplight (jaw texture seam) (#3372, #3376; H11 progress round 10: independent review run 52060776579 on dev with #3376, 'The hard jaw edge is gone')
- John's neck tone not matching his face (#3393, #3398; H11 progress round 11: independent review run 52130575776 on dev with #3398, 'John's neck and face now match')

Moved to new tickets:
- T-4722: People H11 follow-up: pale dotted line along Isabella's hairline and a light band across the forehead
- T-4723: People H11 follow-up: backlit faces read as front-lit, with no rim or ear glow
- T-4724: People H11 follow-up: Isabella's neck and shoulders pinker than her face

Still the owner's to decide (carried in the notes, not work):
- Approving the skin across several ages and complexions needs Kevin's eye (H11 Mac check 12/27); H11 acceptance also asks for cost measured against H05.

## Owner decisions · 2027-01-01

Kevin answered the four open people choices in the main chat on 2027-01-01 at 14:16 UTC, in his words: "Keep the glass, keel find brown and ok for now on all Others". Read as:
- Carriage back windows: keep the glass (no drawn blind).
- Carriage lining: keep the drab brown cloth.
- The 1812 private, Peck and Mahoney beside their period pictures: accepted for now, not as a final standard.
- Skin across ages and complexions: accepted for now, not as a final standard. He had not seen a skin picture set when he said this.
Faults already ticketed (for example the 1812 belts T-4729 and Peck's heels T-4744) stay open.
