---
id: T-4311
title: People H26 — Fit seated riders and passengers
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

## H26 · Fit seated riders and passengers

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4307, T-4310. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P2 P7](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Bind pelvis, hands and feet to moving supports during sit, ride, board and alight. Fit riding clothing to posture. Check brougham interior corners separately from pose errors. Own the seat, habit and cabin clearances in T-3553 P2/P7. Use the grip solution from T-4307.

**Start in** [human-seat.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-seat.js).

**Acceptance**

- [ ] From passenger and exterior views hips stay within 15 mm of seat under normal movement, reins stay gripped, clothing covers legs as intended and corners do not reveal exterior holes.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H26 review · 2026-12-16

Dev [#2169](https://github.com/kevinrhaas/chicago/pull/2169) and [#2175](https://github.com/kevinrhaas/chicago/pull/2175) cover sidesaddle drape, tack, reach and riding. The pelvis matches the supplied moving target in all 1,504 sampled poses. The hands remain open. T-4393 leaves riding and cabins unchanged. T-4393 is a separate candidate at this review.

The [coarse sidesaddle check](https://github.com/kevinrhaas/chicago-evidence/tree/17ca4d4d1f49ab3ee798f78014cf2cffb9adef96/evidence/people-8c-2026-12-16/grip) reproduces a separate issue on Mary Flynn's 1835 habit at LOD2. At 1.4 m/s the overhead test exposes 52 pixels of leg against the 10 pixel limit on the original and experimental grip. Keep this with H26. Retest the full coarse suite after fitting the habit. H21 owns the grip change.

**Remaining work**

Verify physical seat error within 15 mm and foot support through sit, board, ride and alight. Use H21 grips. Check astride clothing coverage, riding habit and Brougham corners from inside and outside.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h26--t-4311) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H26 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3169 (squash f4c330a3). At the phone level (lod2) the side-saddle riding habit now covers the raised thigh: 0 px of bare leg from five views at every pace for every side-saddle woman (Mary Flynn showed 52 px before). New gated test_seated_fit skins all 35 seatings on the real horse and tack: hips stay within 4.5 mm of their seat through walk, trot, canter and gallop, and feet stay on their treads.

Found, not fixed (needs the owner's eye): every rider sits 1.9–7.1 cm into the drawn saddle leather; the stirrup tread passes 1.9–5.7 cm into the sole; Mr. Glessner sits up to 17.4 cm under the cab cushion top. Also open: no rider figure is drawn while mounting or dismounting, the Brougham corners need a browser, and GPU, device and visual review.

**Released 2026-12-23** (claim of run 12/21/2026, 9:03:49 PM CT): H26 merged into dev as #3169; seat sink, stirrup tread and visual review remain

## H26 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: saddle sink, stirrup and cab cushion need Kevin's eye, then code; the Brougham corners need a look in the browser.


## H26 progress · 2026-12-26 (round 8)

Merged into dev in batch #3346 (9cd753abe), from #3349, on the owner's 'riders should not sink into saddles'. Riders press onto the saddle surface, soles sit on the stirrup tread, cab passengers sit on the cushion and cab door panels draw both sides. Saddles 19–71 mm deep → -0.3..+4.6 mm; soles 19–57 mm → ±3.5 mm; Glessner passenger 17.4 cm → 4 mm above; Brougham rays through panels 390/4000 → 0. Tolerance used: ≤10 mm into a seat, ≤15 mm above.

Still open: side views at saddle height judged by eye (#3351 review); the Brougham interior now shows the outside paint colour; cab glass draws dark so the passenger can't be seen from outside.


Independent review · 2026-12-26 (build-server pictures, run 51998593361, software WebGL 960×600, dev 9cd753abe via #3351): COULDN'T JUDGE: riders drawn standing still; Brougham door glass draws solid black so the passenger is hidden, and a bright seam line crosses the cab body (riders/glessner-brougham-passenger-kerbside).

**Released 2026-12-26** (claim of people round 8 (task thread) 12/26/2026, 7:50:20 AM CT): no reason given


## H26 progress · 2026-12-27 (round 9)

#3354 (in #3361): brougham quarter glazed, drab lining, waist cap split.

Independent review · 2026-12-27 (people review run 52035194330 on dev with #3361): NOT FIXED. Horseback riders sit and hold the reins. The brougham passenger now shows from the kerb side, against a flat pale panel with a hard lower edge; from the street side the window is still solid black (riders/glessner-brougham-passenger-streetside).

**Released 2026-12-26** (claim of run 12/26/2026, 2:19:29 PM CT): no reason given


## H26 progress · 2026-12-27 (round 10)

#3373 (in #3376): the parked-coach timer no longer swaps the occupied brougham for its empty twin mid-visit; rear windows get outside-only glass. Sight lines through glass kerb 421/504, street 368/504.

Independent review · 2026-12-27 (people review run 52060776579 on dev with #3376): NOT FIXED. The passenger is now visible from both sides and the riders sit and hold reins. Still visible: flat untextured grey slabs right behind him and a hard glass edge line past the window frame (riders/glessner-brougham-passenger-*). The 1904 horse floats above the road (a horse fault).

**Released 2026-12-26** (claim of run 12/26/2026, 8:54:55 PM CT): no reason given

## H26 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, headed Chromium 159, Metal, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27).

**Not passed. The named fault is real, and there is a worse one: Mr. Glessner has no face.**

- **Real: flat grey panels behind the passenger**, from the street and the kerb, with a bright hard line along the window's lower edge.
- **New and serious: his skin is not drawn at all.** Only his eyes, hair, moustache and clothes show, and the street is visible through his head. Seen on the local dev build and on the hosted dev site.
  - Cause: his skin shader fails to compile (`'_confidence' : redefinition`, `'vConfidence' : redefinition`). `pressOnCushion` in `cab-passenger.js` (added 26 December for this ticket) clones a skin material that the confidence view (`confidence.js`) has already patched. The clone is not on the confidence view's list of patched materials, so it is patched a second time.
  - Proof: swapping in a clean copy of the same material brings his face back.
  - Any cab passenger whose skin was patched before they sat down could be hit. Only this carriage was tested. It is the on-call one that the Glessner tour brings up.

![No face: local dev left, hosted dev site right](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h26-no-face-local-hosted.jpg?raw=true)
![With a clean material the face is there](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h26-face-with-clean-material.jpg?raw=true)
![Grey panels, street and kerb](https://github.com/kevinrhaas/chicago-evidence/blob/83a78297e48305632f3a3c74c76f19461a9a0ca5/evidence/people-mac-2026-12-27/h26-panels.jpg?raw=true)

Open: the face first, then the panels and the edge line. Seat contact and the reins were not measured here.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:12:39 AM CT): Mac check done 2026-12-27: named faults confirmed or cleared in the note; fixes are for round 11


## H26 progress · 2026-12-27 (round 11)

#3394 (in #3398): a material is no longer confidence-patched twice, so the cab passenger's skin shader compiles; cushion press and rider drape copy materials with cloneChained(); buttoned lining and cab light; white rear-window line 28/272 → 0 sun positions (Node).

Independent review · 2026-12-27 (people review run 52130575776 on dev with #3398): NOT FIXED. Mr. Glessner's face is now drawn from both sides (the worst fault from the MacBook check is gone). Still visible: a bright line along the window's lower edge in both frames, and flat grey panels behind him kerbside (riders/glessner-brougham-passenger-*), so the lining and line fixes don't show in the drawn scene.

**Released 2026-12-27** (claim of run 12/27/2026, 7:43:30 AM CT): no reason given


## H26 progress · 2026-12-27 (round 12)

#3413 (in #3414, merged into dev 85fb79edcb): the brougham's lining is left out of the Interact use outline, which drew the bright line along each window's lower edge. Clear cab glass is in cab-door.js but off by default (cab_inside.clear_glass): it added an orange reflection band over the street-side lights.

Independent review · 2026-12-27 (people review run 52173947603, batch #3414 before two take-backs; recheck run 52185195268 on the batch head): NOT FIXED. The bright window line is fixed. The flat grey behind Mr. Glessner is a house front seen through the far window and is unchanged. The recheck still shows a white edge on the seat back on the street side (riders/glessner-brougham-passenger-streetside); its cause is not confirmed.

**Released 2026-12-27** (claim of run 12/27/2026, 12:15:11 PM CT): no reason given


## H26 progress · 2026-12-28 (round 13)

#3427 (in #3436, merged into dev 240545c744): the Interact use outline leaves the brougham's seat upholstery alone (cab-door.js no_outline_of), which drew the white edge on the seat back.

Independent review · 2026-12-28 (people review run 52230681633 on the batch before two take-backs; recheck run 52249944322 on the merged head): the white seat-back edge is gone (riders/glessner-brougham-passenger-streetside); window glass no hazier than dev. The grey behind Mr. Glessner is the stone house front seen through the far window and is correct as drawn. Left open until the whole ticket's riders are rechecked together; a Matrix4.fromArray error in the passenger shot's log (frames still drawn) needs a look.

**Released 2026-12-28** (claim of run 12/27/2026, 9:03:35 PM CT): no reason given

## Split and close · 2026-12-28

Owner, 2026-12-28: "move leftover faults to new tickets so finished work can close." This ticket closes on the part fixed and confirmed on drawn pictures; everything still wrong moved to its own ticket.

Fixed and confirmed on pictures:
- Horseback riders not sitting and holding the reins (#3349, #3346; H26 progress round 9 (review 52035194330 'Horseback riders sit and hold the reins') and round 10 (review 52060776579))
- Brougham passenger hidden behind solid black glass (#3354, #3361, #3373, #3376; H26 progress round 10: review 52060776579, 'The passenger is now visible from both sides')
- Mr. Glessner drawn with no face in the carriage (skin shader patched twice) (#3394, #3398; H26 progress round 11: review 52130575776, 'Mr. Glessner's face is now drawn from both sides')
- Bright line along the brougham window's lower edge (#3413, #3414; H26 progress round 12: review 52173947603 / recheck 52185195268, 'The bright window line is fixed')
- White edge on the brougham seat back, street side (#3427, #3436; H26 progress round 13: review 52230681633 / recheck 52249944322, 'the white seat-back edge is gone'; the grey behind him judged correct (stone house front))

Moved to new tickets:
- T-4735: People H26 follow-up: recheck seat contact, stirrups, reins and the side-saddle habit on riders in motion
- T-4736: People H26 follow-up: brougham from inside: corners, lining and clear glass
- T-4737: People H26 follow-up: riders are never drawn mounting or dismounting
- T-4738: People H26 follow-up: Matrix4.fromArray error in the brougham passenger shot's log
- T-4739: People H26 follow-up: the 1904 ridden horse floats above the road

## Owner decisions · 2027-01-01

Kevin answered the four open people choices in the main chat on 2027-01-01 at 14:16 UTC, in his words: "Keep the glass, keel find brown and ok for now on all Others". Read as:
- Carriage back windows: keep the glass (no drawn blind).
- Carriage lining: keep the drab brown cloth.
- The 1812 private, Peck and Mahoney beside their period pictures: accepted for now, not as a final standard.
- Skin across ages and complexions: accepted for now, not as a final standard. He had not seen a skin picture set when he said this.
Faults already ticketed (for example the 1812 belts T-4729 and Peck's heels T-4744) stay open.
