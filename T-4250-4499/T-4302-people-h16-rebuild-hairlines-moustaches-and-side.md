---
id: T-4302
title: People H16 — Rebuild hairlines, moustaches and sideburns
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-25
pr: 3253
claimed_by: run 12/24/2026, 1:11:26 PM CT
blocked_on: null
needs_bake: true
closed_at: 2026-12-25T14:38:02Z
claimed_run: null
claimed_at: 2026-12-24T19:11:28.746Z
decision: null
decision_answer: null
---

## H16 · Rebuild hairlines, moustaches and sideburns

P1 · Groom art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3792](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3792-scalable-period-hair-with-controlled-motion-and-.md).

**Work** — Layer tapered groom cards or strand clusters over scalp coverage. Break up hard outlines and density. Align highlights with fibres. Bind facial hair to deforming skin.

**Start in** [human-hair.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-hair.js).

**Acceptance**

- [ ] John’s moustache follows the upper lip and the 1812 hairline has no hard cap edge in backlight. No scalp gaps at 360 degrees, lip penetration or crawling edge in a 10 s pan.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H16 review · 2026-12-16

H16 already has strand cards, facial roots, scalp coverage and tapered temples from PRs [#1763](https://github.com/kevinrhaas/chicago/pull/1763), [#2495](https://github.com/kevinrhaas/chicago/pull/2495), [#2546](https://github.com/kevinrhaas/chicago/pull/2546) and [#2993](https://github.com/kevinrhaas/chicago/pull/2993). All 104 moustache roots in the static test matched within 4.1 mm.

**Remaining work**

After H08, verify John’s upper lip in speech and the 1812 hairline under backlight. Check fibre highlights and density around a full rotation. Inspect scalp gaps, penetration and edge crawl in a 10 s pan.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h16--t-4302) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H16 progress · 2026-12-22

Merged into dev as kevinrhaas/chicago#3165 (squash cd738db6). Each facial card now binds to its own root triangle (blended skin weights and morph deltas), moustache roots stay off jaw-carried skin, and cards sit 0.4 mm clear of the face. Measured in Node with CPU skinning: John's photo moustache drifts 0.19 mm worst through speech (was 0.70), drawn moustache 1.09 mm (was 1.80), nothing inside the lip. New gated tests: test_human_facial_hair_speech and test_human_hair_rotation (gaps ≤ 0.24 % over 24 views).

Still open: the 1812 hairline's hard cap edge is in front on up to 80 % of the hairline (needs a visual decision, H17 owns hair budgets); backlight, fibre highlights, edge crawl in a 10 s pan, motion views and on-device review.

**Released 2026-12-21** (claim of run 12/21/2026, 9:03:49 PM CT): H16 merged into dev as #3165; 1812 hairline edge, backlight and device review remain

## H16 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

No browser check exists for what is left.

Open: the 1812 hairline edge needs Kevin's visual decision; backlight and edge crawl need a person.

## H16 completion · 2026-12-24

PR [#3253](https://github.com/kevinrhaas/chicago/pull/3253) into dev. The hair edge thins strand by strand (cards root at cap mask .3, blurred-mask thinning, own seed so facial roots stay put), the crown cover stays on top, bald fringes get the scalp undercoat inside the fringe line only, and photographed moustaches grow 0.7 mm tapered bristles. In each desktop picture the top row is dev, the bottom row is the PR (temple, side, back, backlit).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/dj.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/dk.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/dp.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/do.png?raw=true" width=640>

Phone 390x780 (temple before/after, side before/after):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/pj.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/pk.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/pp.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a475e9fe78df9f62fa5109eb3b69eadba357fd83/evidence/T-4302/po.png?raw=true" width=640>

Open: brows on photo faces need a per-photo brow mask in the photo library build (rebuild + re-pin); backlight and edge crawl in a 10 s pan need a device look.

## H16 completion, second part · 2026-12-24: eyebrow hairs on photographed faces

Same PR (#3253), second commit. Every photographed face keeps its own eyebrows in its picture, about eight pixels tall, a soft smear up close. `tools/photo_face_brows.py` now reads each face's brow band, colour and strength from its tile (411 faces, all read) into `brows.json`; `photo_face_runtime.mjs` carries it into `runtime.json`; `human-hair.js` (`photoBrowPiece`) grows fine hairs only inside that band at the two near levels. A black-and-white portrait's brow hairs take the person's hair colour (L-photo-brows-4302). No pinned input changed and no face was refitted.

Also fixed from the first part: at phone detail one broad lock kept alone at the thinned edge lay on Otis Bardwell's forehead as a tuft.

Desktop. Each picture: face before, after; brow close-up before, after.

John Kinzie, 1812
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/bk.png?raw=true" width=640>

Martha Glessner Williamson, 1904
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/bm.png?raw=true" width=640>

Otis Bardwell, 1835
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/bo.png?raw=true" width=640>

Private of Heald's company, 1812
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/bp.png?raw=true" width=640>

Frances Glessner, 1904
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/bf.png?raw=true" width=640>

John Glessner, 1904
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/bj.png?raw=true" width=640>

Phone, 390×780. Pairs are dev, then the branch.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/ba.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/04e2839d56d5ca59a4e63034d6d8fdc4802fd591/evidence/T-4302/bb.png?raw=true" width=640>

Left open, found by the T-4295 card stills and the same on dev: Buckingham's and F. R. Otis's full beards draw as a cheek patch (their reviewed beard outline covers the whole beard, but the built face tile keeps only the cheeks), and Kimball's photographed moustache record is narrow and dark where his portrait shows a large grey one. The fix is in the historical photo-face library build, after PR #3255 (which rebuilds that library) lands. Lashes on photographed faces are untouched; backlight and edge shimmer still want a look on a real device.
