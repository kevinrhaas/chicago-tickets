---
id: T-4300
title: People H14 — Articulate speech and facial emotion
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3230
claimed_by: run 12/24/2026, 12:36:44 PM CT
blocked_on: null
needs_bake: true
closed_at: 2026-12-25T04:01:22Z
claimed_run: null
claimed_at: 2026-12-24T18:36:45.790Z
decision: null
decision_answer: null
---

## H14 · Articulate speech and facial emotion

P1 · Rigging · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4295. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full admits four expressive heads with six runtime fields. Expressions operate within 8 m. Test head priority and transitions. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-expression.js#L28-L36). Recheck current dev. Reuse [T-3902](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3902-natural-human-expressions-with-coordinated-eyes-.md).

**Work** — Extend the six runtime fields with independent upper and lower lips, asymmetric brows, cheeks and eyelid correctives. Separate expression and speech controls. Provide expressive headroom for staged groups.

**Start in** [human-expression.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-expression.js).

**Acceptance**

- [ ] Run neutral, greeting, smile, concentration and surprise while speaking and blinking on six heads. Neutral returns exactly, no clipping or detached teeth. Preserve four-head Full fallback.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H14 review · 2026-12-16

H14 inherits six face fields, neutral restoration, blink and voice handling, and the four-head Full cap from PR [#2546](https://github.com/kevinrhaas/chicago/pull/2546). T-4393 staggers upper and lower face timing and smooths two fitted smiles. It uses the same six fields. T-4393 is a separate candidate at this review.

**Remaining work**

After H09, add independent lips, asymmetric brows, cheek and lid corrections. Test six speaking and blinking heads in neutral, greeting, smile, concentration and surprise. Verify exact reset, tooth attachment, clearance and four-head fallback.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h14--t-4300) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H14 progress · 2026-12-22

PR [#3163](https://github.com/kevinrhaas/chicago/pull/3163) merged into dev (squash 24ef88bb). New `renderers/web/js/human-face-articulation.js` adds five bounded face fields on top of the six: upper lip alone, lower lip alone (split by jaw skinning weight), one-sided brow, one-sided mouth corner and cheek, and lid-skin aperture that stops short of the lid margins. Teeth and anything more than 2 mm behind the lips never move. Adds a `concentration` expression, an `asymmetry` option, a per-person lean, and speech lip controls (`speak({upper, lower, round})`, `HumanActor.setSpeech`) that sit over any expression without easing. Only Full uses the extra fields, from spare expression budget; Balanced and Light are unchanged.

- `tools/test_human_face_articulation.mjs` (gated, about 30 s): six real lod0 heads, speaking and blinking, through neutral, greeting, smile, concentration and surprise. Every state reached and distinct; neutral restores geometry exactly. Worst: teeth drift 9e-16 m, gum hidden by 1.93 mm, lips 3.19 mm in front of the teeth, lid margins move 0.0125 mm. Heads 5 and 6 fall back to jaw and blink.

**Still open:**
- Memory decision for Kevin: the 32 MiB Full expression budget fits only two lod0 heads, not four; four articulated heads need about 73–91 MiB.
- H15's timed visemes send lip, tooth and tongue values to `mouth.articulate(pose)`; nothing yet connects that hook to H14's `speak()`.
- GPU run, matched before/after views in motion and visual review. `test_human_emotion_runtime` needs a browser.

**Released 2026-12-21** (claim of run 12/21/2026, 9:03:49 PM CT): H14 face fields merged to dev (#3163); memory budget decision, viseme wiring and visual review open

## H14 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

`test_human_emotion_runtime.mjs` **passes** on Metal, which was the check waiting for a browser.

Open: Kevin's decision on the expression memory budget, viseme wiring (code) and visual review.

## H14 completion · 2026-12-24

PR [#3230](https://github.com/kevinrhaas/chicago/pull/3230) into dev. A talking mouth's own lips (`human-mouth.js` `lips`: its syllables, a voice's level, or a reviewed timed line through `mouth.articulate(pose)`) now drive Full's articulated lip fields whenever no `speak()` is set. That closes the viseme wiring for H15. Talk alone never takes the six symmetric fields.

**Memory decision** (taken under Kevin's 2026-12-24 "do whatever you think is the best option"): Ultra holds four articulated heads in 96 MiB (`PEOPLE_ULTRA.expressions`; four lod0 heads measure 73 to 90 MiB). Full keeps 32 MiB: four expressive heads, two of them articulated. Balanced, Light and phones are unchanged.

Before (left) and after (right), desktop Full, talking through neutral, greeting, smile, concentration and surprise:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/123539a74c0ecc275057107b3fa548d9428288e7/evidence/T-4300/k1.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/123539a74c0ecc275057107b3fa548d9428288e7/evidence/T-4300/j1.png?raw=true" width=400>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/123539a74c0ecc275057107b3fa548d9428288e7/evidence/T-4300/k.gif?raw=true" width=480>

Phone (Balanced), pixel-identical by design:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/123539a74c0ecc275057107b3fa548d9428288e7/evidence/T-4300/p1.png?raw=true" width=400>

Evidence (build, route, settings, limits): [speech-lips-T-4300-2026-12-24](https://github.com/kevinrhaas/chicago-evidence/tree/123539a74c0ecc275057107b3fa548d9428288e7/evidence/speech-lips-T-4300-2026-12-24). The tests are `test_human_face_articulation.mjs` sections 6 and 7 (six heads by syllables, level and timed line: gums hidden by at least 1.93 mm, lips 3.14 mm in front of the teeth and 0.93 mm apart, exact restore; Ultra four articulated heads) and `test_human_mouth.mjs` (pose to lips, lips lifecycle).

Limits: the shots use bare assets (no photo faces) under SwiftShader. Timed lips appear in the town only once H15 aligns and reviews three real voiced stops.
