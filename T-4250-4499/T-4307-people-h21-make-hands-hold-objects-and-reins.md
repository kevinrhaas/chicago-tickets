---
id: T-4307
title: People H21 — Make hands hold objects and reins
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3246
claimed_by: run 12/24/2026, 12:37:06 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-24T23:32:35Z
claimed_run: People stream hands H21 12/24
claimed_at: 2026-12-24T18:37:07.930Z
decision: null
decision_answer: null
---

## H21 · Make hands hold objects and reins

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4306. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P2 P5](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Place grip sockets on tools, baskets and reins. Solve both arms with finger curl, thumb opposition and wrist limits. Review hoe orientation and hand-to-hip rest. Own the grip system, including reins, from T-3553 P2/P5. The seating ticket consumes its sockets.

**Start in** [human-tasks.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-tasks.js).

**Acceptance**

- [ ] Check grip from acquisition to release at 60 Hz. p95 palm-to-handle error under 10 mm, no inverted palm, missed handoff, open rein hand or visible knuckle penetration.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H21 review · 2026-12-16

Dev [#2546](https://github.com/kevinrhaas/chicago/pull/2546) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) cover carrying and seated drivers. The separate rider solve leaves all 15 finger joints unchanged in 3,008 hand samples. T-4393 improves free gestures but leaves rider-pose.js unchanged. T-4393 is a separate candidate at this review.

The [held grip](https://github.com/kevinrhaas/chicago-evidence/tree/17ca4d4d1f49ab3ee798f78014cf2cffb9adef96/evidence/people-8c-2026-12-16/grip) and [60 Hz release experiment](https://github.com/kevinrhaas/chicago-evidence/tree/17ca4d4d1f49ab3ee798f78014cf2cffb9adef96/evidence/people-8c-2026-12-16/grip-next) are independent CPU prototypes. The revised path cleared all 384 sampled rein crossings. During planned contact the p95 palm clearance was 3.80 mm at LOD1 and 3.63 mm at LOD2. The experimental glove fit removed the adjacent finger crossings on Charles Nelson but leaves folds within the glove. The reins were supported during pickup. Test unsupported leather, handoff, self-contact and the visual result before integration.

**Remaining work**

Add grip sockets, curl, thumb opposition and wrist limits for reins, tools and baskets. Check hoe orientation and hip rest. Measure pickup through release at 60 Hz, p95 palm error below 10 mm, no inversion, missed handoff or penetration.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h21--t-4307) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H21 progress · 2026-12-21

PR [#3129](https://github.com/kevinrhaas/chicago/pull/3129) merged into dev (squash 8ccce8aa). Riders' hands now close on their reins (new `rein-grip.js`): fingers wrap the slanted rein within Napier's joint limits, the thumb presses it onto the index finger, the palm turns in with the thumb up (75 % of the twist in the forearm), and the rein runs from the bit over the index finger into the fist. The hands take up the reins over 0.35 s once seated. At the dev merge it was joined with dev's new arena salute: the saluting right hand still gets the rein hold while it is raised.

**Evidence**

- `tools/test_rein_grip.mjs` (gated): 15 riding bodies × lod1 and lod2 through pickup, walk, trot and release at 60 Hz on CPU skinning. 10,860 held hand-frames; palm-to-rein p95 6.15 mm (was 28–34 mm under the palm's skin); 0 inverted palms, 0 open rein hands, 0 missed handoffs; 159,152 checks.
- `test_riding.mjs` passes on the merged head (reins end at a grip socket within 2 mm).

**Still open**

- No rendered or device views; no owner visual review.
- Not covered: cloth and sleeve fitting in the shader, glove folds, finger-to-finger contact, the rein's free end, and release on getting down (still dropped at once).
- The saluting hand stays closed in the rein hold while raised; check in the visual review.
- Tools, baskets and the hoe are untouched (human-actions.js has its own power grip).
- H26 seating can use `pose.grip.socket(s)` / `path(s)`; not wired there.

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:46 PM CT): H21 rein grip merged to dev (#3129); visual review still open

## H21 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3202 (squash 75d0e2ab). Riders no longer drop the reins in one frame when they get down: over 0.9 s the hands open and each rein slides out past the fingertips onto the horse's neck, and the rider stays up until it is let go. Tool hands no longer jump 57–595 mm in one frame when work is let go; they ease out with the body. New gated test_tool_grip; test_rein_grip extended.

Still open: tools are still far from the palm-contact standard (palm error up to 47 mm, fingers off the handle, inverted palms on the axe and pestle, finger joints jumping up to 111° per frame on a hold switch), reported with --strict; fixing it changes how every tool looks, so it needs a look decision. Also open: before/after views and visual review.

**Released 2026-12-23** (claim of run 12/21/2026, 11:29:35 PM CT): H21 rein release merged into dev as #3202; tool palm contact needs a look decision

## H21 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

No browser check exists for rein or tool contact. The task strips in H32 drew every tool without a page error, which says nothing about grip.

Open: tool palm contact needs Kevin's look decision and then code; reins need visual review.
