---
id: T-4295
title: People H09 — Fit head shape in profile and expression
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-25
pr: 3255
claimed_by: run 12/24/2026, 2:29:13 PM CT
blocked_on: null
needs_bake: true
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-24T20:29:14.706Z
decision: null
decision_answer: null
---

## H09 · Fit head shape in profile and expression

P1 · Character art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — 35 non-fixture LOD0 exports share 56 joints and three face targets. 32 have only idle and walk embedded. Runtime layers add behaviour. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_export.py). Recheck current dev. Reuse [T-3860](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3860-photo-likeness-follow-up-smoother-blinking-eyeli.md).

**Work** — Add ear, eyelid, lip, nose, cheek and jaw volume where silhouettes break. Transfer validated fits across head detail levels. Preserve asymmetry without baking camera perspective into geometry.

**Start in** [human-variation.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-variation.js).

**Acceptance**

- [ ] Front and both profiles hold eye, nose, mouth and chin landmarks within 3% of head width where documented. Record uncertainty for missing views. No seam in blink, smile or jaw-open poses.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H09 review · 2026-12-16

H09 has six-view intake and fitted blinks from PR [#2478](https://github.com/kevinrhaas/chicago/pull/2478), eyelid smoothing from [#2495](https://github.com/kevinrhaas/chicago/pull/2495) and 29 protected portrait references. Runtime variation preserves individual fits across detail levels.

**Remaining work**

After H08, measure eyes, nose, mouth and chin in front and both profiles against documented views within 3% of head width. Flag missing views. Review ear and cheek volume, asymmetry and seams during blink, smile and jaw opening.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h09--t-4295) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H09 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3161 (squash f122e9d5). New tools/head_fit_views.mjs measures every fitted head's eyes, nose, mouth and chin against its documented views as a share of head width and writes data/humans/studies/head_fit_views_h09.json; new gated test_head_expression_seams.mjs poses all 35 bodies and 29 fitted faces at blink, smile and jaw-open. Findings: 25 of 29 heads are front-only and none has both profiles; in front only the two Stirlings are within 3 % as drawn (worst Otis chin 15.0 %). At level 0, child_boy_1812, child_boy_1904 and potawatomi_boy_1812 open a 1.62 mm seam under the jaw; it is pinned in KNOWN_SEAMS and needs a GLB rebuild.

Still open: refitting the outlier heads, missing profiles, the child-boy jaw seam (GLB rebuild), ear and cheek volume, and visual review against portraits in motion.

**Released 2026-12-23** (claim of run 12/21/2026, 9:03:49 PM CT): H09 merged into dev as #3161; outlier refits, missing profiles and the jaw-seam GLB rebuild remain

## H09 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: head refits, missing profiles and the child-boy jaw seam need a GLB rebuild, then visual review.

## H09 progress · 2026-12-24, head fits against their portraits

In review as kevinrhaas/chicago#3255. Front heads with every visible held feature within 3 % of head width: 3 → 10 of 29.

- Most large misses were marks, not shape. Fifteen marks sit on moustaches or beards and are now flagged `hidden_by`: reported, never held to the bar. Pike's lower-face marks sat one feature low; Shipman's, Shortall's, McKinlock's, Kimball's and Lowden's chin marks sat off the chin. All re-read, old values kept under `reread.was`.
- The reader's subnasale was held to the lip's hollow, about 3 mm below the foot of the nose; `fit_portrait_face.py nose_foot()` holds it to the right vertex and all 25 hand-marked faces are refitted.
- All 29 person-card stills redrawn with today's faces (25 on dev predated the photo faces).

Portrait · card still before · card still after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/cd8629f3b24bc1460763217abec3722b78868762/evidence/T-4295/c1.png?raw=true" width=900 alt="Cards 1">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/cd8629f3b24bc1460763217abec3722b78868762/evidence/T-4295/c2.png?raw=true" width=900 alt="Cards 2">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/cd8629f3b24bc1460763217abec3722b78868762/evidence/T-4295/c3.png?raw=true" width=900 alt="Cards 3">

Mrs Pullman's card, desktop and phone (before left, after right):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/cd8629f3b24bc1460763217abec3722b78868762/evidence/T-4295/qd.png?raw=true" width=640 alt="Pullman desktop">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/cd8629f3b24bc1460763217abec3722b78868762/evidence/T-4295/qp.png?raw=true" width=400 alt="Pullman phone">

Still open: 25 heads have no profile picture; Frances Glessner, Clark, Field, Keith, Mrs Field Jr, Buckingham and Shipman not re-read; ear and cheek volume. The new stills also show today's photographed faces drawing pale and Buckingham's and Otis's beards reduced to a patch, which this ticket did not change. [Evidence](https://github.com/kevinrhaas/chicago-evidence/blob/cd8629f3b24bc1460763217abec3722b78868762/evidence/head-fit-T-4295-2026-12-24/pass2/README.md).

## H09 progress · 2026-12-25, third pass: cheeks, jowls and jaws

Marks on one front or three-quarter portrait cannot measure how full a face is, so every named man's cheeks, jowls and jaw sat at the base body's average. Thirteen portrait records now carry a `read_by_eye` block (as Frances Glessner's does, T-3493): Clark, Gorton, Walker, Pike, Lowden, Shortall, Shipman, Field, Kimball, Keith, Young, Buckingham and Martha Williamson. Refitted, photo faces and street faces rebuilt, card stills redrawn; liberty L-faces-read-by-eye-4295. Same PR 3255. The change is modest and reads closer on all thirteen; the mark study is unchanged (10 of 29 inside 3 %).

Portrait · still before · still after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8e0d81a243ea9f284eeab96547b47043da8e1561/evidence/T-4295/f1.png?raw=true" width=900 alt="Buckingham, Clark, Field, Gorton, Keith, Kimball: portrait, before, after">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8e0d81a243ea9f284eeab96547b47043da8e1561/evidence/T-4295/f2.png?raw=true" width=900 alt="Lowden, Pike, Shipman, Shortall, Walker, Young: portrait, before, after">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8e0d81a243ea9f284eeab96547b47043da8e1561/evidence/T-4295/f3.png?raw=true" width=900 alt="Clark, Walker and Martha Williamson larger">

John M. Clark's card in the app, desktop and phone, before and after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8e0d81a243ea9f284eeab96547b47043da8e1561/evidence/T-4295/kd.png?raw=true" width=800 alt="Clark card desktop before and after">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8e0d81a243ea9f284eeab96547b47043da8e1561/evidence/T-4295/kp.png?raw=true" width=500 alt="Clark card phone before and after">

Still open: no profile pictures for 25 heads; John J. Glessner, McKinlock, Otis and the stand-in servants not read by eye.
