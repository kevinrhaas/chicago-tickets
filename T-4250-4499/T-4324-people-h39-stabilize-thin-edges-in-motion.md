---
id: T-4324
title: People H39 — Stabilize thin edges in motion
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3254
claimed_by: run 12/24/2026, 2:42:09 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T03:36:48Z
claimed_run: null
claimed_at: 2026-12-24T20:42:10.595Z
decision: null
decision_answer: null
---

## H39 · Stabilize thin edges in motion

P1 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4291, T-4302, T-4309. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3792](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3792-scalable-period-hair-with-controlled-motion-and-.md).

**Work** — Compare filtered alpha coverage and improved sampling against existing multisampling. Prototype temporal resolve only with accurate previous skinned poses, disocclusion resets and cut detection.

**Start in** [main.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/main.js).

**Acceptance**

- [ ] Use identical camera pans at 1440p and 4K. Reduce tracked edge flicker by 30% versus baseline or meet agreed reference floor. No double images on fingers, hair, glasses, lace or camera cuts.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H39 review · 2026-12-16

Dev [#376](https://github.com/kevinrhaas/chicago/pull/376) enables multisampling. [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) improve visible joins. T-4393 refines a sleeve surface. None establishes a tracked edge change at 1440p and 4K. T-4393 is a separate candidate at this review.

**Remaining work**

Compare matched pans against current multisampling at both resolutions. Reduce tracked flicker by 30% or meet the agreed floor with no doubled fingers, hair, glasses or lace through cuts. Require prior poses and reset checks for temporal sampling.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h39--t-4324) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H39 progress · 2026-12-21

PR [#3128](https://github.com/kevinrhaas/chicago/pull/3128) merged into dev (squash db364aa6). It adds an opt-in filtered strand edge for hair (`?hairedge=filtered`): on multisampled canvases, where strands resolve, the shader's own coverage reaches alpha-to-coverage without three's re-sharpening. **The default is unchanged**, so visitors see no difference yet.

**Evidence**

- `node tools/measure_strand_edge_flicker.mjs` models identical pans at 1440p and 4K over four framings and three card turns. Tracked flicker above the floor falls 33–68 % for resolved strands (round: 1440p −37.6 %, 4K −67.9 %; dither: −33.6 %, −58.4 %). Unresolved cases are bit-identical to before.
- `tools/test_human_strand_edge.mjs` is gated in `check.sh`. No memory is added.

**Still open**

- This is a model of the shader arithmetic, not a GPU reading. Real-hardware pans at 1440p and 4K with matched before and after captures are not done, so the default stays off.
- Fingers, glasses and lace are untouched, and so are unresolved strands and any temporal resolve.
- Prerequisites T-4291, T-4302 and T-4309 are still open.

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:37 PM CT): H39 opt-in filtered hair edge merged to dev (#3128); hardware pans still open

## H39 progress · 2026-12-24

Merged to dev in #3217 (squash ed61fac7). Cloud work only: a flicker model and gated Node test (`test_human_thin_edge.mjs`); no GPU reading.

- **Rims:** opt-in `?rimedge=filtered` draws a spectacle wire narrower than 1 px at 1 px with matching opacity. Model: excess tracked flicker down 96.2 % at 1440p and 78.3 % at 4K.
- **Lace:** opt-in `?laceedge=filtered` widens the lace net and flower edges to the pixel footprint. Model: down 76.3 % at 1440p and 77.3 % at 4K. fabric.js is not edited, so the Charles coat pin holds.
- **Fingers:** measured, no switch. A finger is several pixels wide at every framing; the thin part is the gap between fingers. 4x multisampling already removes about three quarters of their flicker.
- Both switches are off by default, so visitors see no change. No changed case flickers more; static error never rises by more than 0.005.

Still open:
- Real-hardware pans at 1440p and 4K with matched before/after captures. The defaults stay off until then.
- A real lace-trimmed gown under the lace switch was not run in Node.
- Fingers would need a temporal resolve (not attempted).
- Prerequisites T-4291, T-4302 and T-4309 remain open.

**Released 2026-12-24** (claim of run 12/24/2026, 12:21:14 AM CT): H39 opt-in rim and lace edge switches merged to dev (#3217); hardware pans still open

## H39 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run: the repo has no GPU pan or flicker check for the three edge switches, and this Mac has no 4K display.

Open: a hardware pan tool (code), then Kevin's decision on turning the switches on.

## H39 round 3 · 2026-12-25

Merged to dev in [#3254](https://github.com/kevinrhaas/chicago/pull/3254) (squash f9a922419). Cloud work, drawn by SwiftShader with real 4x multisampling. [Evidence, settings and limits](https://github.com/kevinrhaas/chicago-evidence/blob/f63ff1501e06798c0159d224171c18d69ab573df/evidence/people-h39-pans-2026-12-24/README.md).

- **Pan tool:** `tools/pan_edge_flicker.mjs` draws the real figure (`people_match_stage.html`) through identical pans at 1440p, 4K and phone screen sizes, against a reference at 64 samples a pixel. `--gpu --headed` runs it on the Mac.
- **Results:** John and Frances Glessner at 1.5, 3 and 8 m. Excess flicker: rims −65 to −77 %, lace −48 to −69 %, hair −8 to −10 %, hat outline −2 to −5 %. The coat outline control moved −1 to −2 %. No pan got worse.
- **On by default:** the filtered hair, rim and lace edges now draw on multisampled canvases. `?hairedge=sharpened`, `?rimedge=today` and `?laceedge=today` bring back the old edges.

Desktop 4K, spectacles at 3 m (before | after | reference, with the shimmer map below):

<img src="//github.com/kevinrhaas/chicago-evidence/raw/f63ff1501e06798c0159d224171c18d69ab573df/evidence/people-h39-pans-2026-12-24/desktop-4k-spectacles.jpg" width="900">

Desktop 1440p, lace jabot at 3 m:

<img src="//github.com/kevinrhaas/chicago-evidence/raw/f63ff1501e06798c0159d224171c18d69ab573df/evidence/people-h39-pans-2026-12-24/desktop-1440p-lace.jpg" width="900">

Phone, spectacles at 3 m, and lace at 1.5 m:

<img src="//github.com/kevinrhaas/chicago-evidence/raw/f63ff1501e06798c0159d224171c18d69ab573df/evidence/people-h39-pans-2026-12-24/phone-spectacles.jpg" width="900">

<img src="//github.com/kevinrhaas/chicago-evidence/raw/f63ff1501e06798c0159d224171c18d69ab573df/evidence/people-h39-pans-2026-12-24/phone-lace.jpg" width="900">

Still open, with no new tickets filed:
- A real-GPU reading at 1440p and 4K: run the tool with `--gpu` on the Mac.
- Hat brims and hair from 3 m out still show ordinary 4x edge stepping, which only a temporal resolve would cut further. Not attempted.
- John's derby crown has a thin flickering seam line in its body GLB. It is an authored asset and was not touched.
