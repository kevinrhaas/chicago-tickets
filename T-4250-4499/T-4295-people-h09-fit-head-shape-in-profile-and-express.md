---
id: T-4295
title: People H09 — Fit head shape in profile and expression
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: run 12/24/2026, 2:29:13 PM CT
blocked_on: null
needs_bake: true
closed_at: null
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
