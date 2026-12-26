---
id: T-4313
title: People H28 — Fix confirmed landing and release errors
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3201
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-24T14:48:37Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H28 · Fix confirmed landing and release errors

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4290, T-4312. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Near gait passes the planted-foot unit checks. A separate 8 mm proximity window also counts movement at contact boundaries. Validate by phase. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_walk_strip.html#L231-L275). Recheck current dev. Reuse [T-3904](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3904-keep-planted-human-shoes-grounded-through-walkin.md).

**Work** — For confirmed cases only, match foot velocity before impact and roll over the current pivot through release. Preserve cadence, leg reach and world-space turns. Retain the current solver where it passes.

**Start in** [human-gait.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-gait.js).

**Acceptance**

- [ ] No visible sweep at landing in slow replay. Loaded sole drift at most 10 mm per stance and p95 penetration at most 5 mm on flat ground. Document any false positives from the old proximity metric.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H28 review · 2026-12-16

H28 has partial coverage from PR [#3005](https://github.com/kevinrhaas/chicago/pull/3005). On T-4393 the worst LOD0 shoe depth falls from 5.4 to 0.3 mm at 120 Hz, and 30 Hz peak shoe rotation falls from 20.39° to 14.62°. These are separate CPU probes. T-4393 is a separate candidate at this review.

**Remaining work**

Use H04 reviewed events and H27 references. Measure per-stance drift at most 10 mm, p95 penetration at most 5 mm and visible sweep during slow replay. Record false positives.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h28--t-4313) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

### H04 handoff · 2026-12-16

Start with [C1174 and the priority list](https://github.com/kevinrhaas/chicago-evidence/tree/1b50fc36b9cb861ee2a9e12b1bb872b1c6a8ba30/evidence/people-8c-2026-12-16/H04-Metal-QA) and [matched examples](https://github.com/kevinrhaas/chicago-evidence/tree/1b50fc36b9cb861ee2a9e12b1bb872b1c6a8ba30/evidence/people-8c-2026-12-16/T4393-Metal-comparison). The original right heel of potawatomi_man_1812 travelled 45.07 mm at frames 55–56 at 30 Hz. With the T-4393 candidate those samples sit 1.71 and 1.39 mm above the ground. It can still move within the 8 mm search band without being planted. The fitted left shoe can reach 2.53 mm below the plane. Check visible landing and toe-off against H27 footage. Report total stance drift and the penetration distribution separately. Preserve the tested loaded contact.

### Paired visual review · 16 December 2026

Two agents reviewed [eight clip pairs](https://github.com/kevinrhaas/chicago-evidence/tree/8c70bab09c7ae38daa2b32065cc8fa6a31b85276/evidence/people-8c-2026-12-16/contact) independently. Both saw better rear toe clearance in seven visible examples, clearest in C0805. Mary’s skirt hides both shoes in C1333. Neither review established sustained planted drift. Check the low passing swing and sharp toe hinge with a second angle and movement reference before changing stance. These are observations from the #3015 comparison, with human review outstanding.

## H28 progress · 2026-12-21

Merged into dev as PR [#3114](https://github.com/kevinrhaas/chicago/pull/3114) (squash 82bd25ed). Node evidence only, so the ticket stays open.

**Done**

- human-gait.js eases each heel onto its planted spot and lifts each toe off it, so the foot no longer sweeps at landing.
- New tools: `human_landing_metrics.mjs`, `qa_human_landing.mjs --check` (gated in check.sh) and `test_human_landing_metrics.mjs`. comparison.json re-derived.
- 18 straight CPU walks at 30, 60 and 120 Hz: every stance within 10 mm drift, p95 penetration within 5 mm, landing and release sweeps within 10 mm. Sweeps over 10 mm went from 200 of 255 to none.
- The old 8 mm proximity window: 78 flagged segments, 77 confirmed defects and 1 false positive (a release sweep).

**Remaining**

- Stance drift at corners is still 100 to 197 mm (the gait's nudge compensation while turning). Reported, not gated. See H29 (T-4314), which changes the corner walk.
- Slow replay in a real browser and phone, with matched before and after views, as the acceptance asks.

**Released 2026-12-20** (claim of run 12/20/2026, 5:05:28 PM CT): H28 partial: #3114 merged (landing eased, straight walks within limits, gated); corner drift and slow-replay visual review remain

## H28 progress · 2026-12-24

Merged into dev as #3201 (squash c1dd4203), after dev's own two reds (tour approach #3218, maid hand #3219) were fixed.

- Corner landings: the landing spot and the shoe's heading are held in the world from 0.85 of the swing and settled from 0.95, only at corners (weight `cornerW` from the body's turn rate, the walk's skew from its heading, fading over 2 s). Straight walks, stairs and steady curves are dev's path (`cornerW` 0).
- Worst landing sweep on the 90° corner route: 4.4 mm (59.8 mm before). Worst corner stance drift 8.4 mm against the 10 mm limit (child, 120 Hz). p95 penetration ≤ 2.5 mm. The old 8 mm proximity window flags 5 segments, all false positives (motion under the limit).
- `qa_human_landing.mjs --check` now gates 18 straight and 18 corner CPU walks.
- Passed locally on the final head: qa_human_landing --check, motion_reference_compare --check, qa_people_motion_cpu --check, test_tool_grip, test_human_stalls, test_tour_approach --quick; earlier on this branch: ground_trace (314), gait, bearing, test_motion_reference_compare, motion regression.

Still open (Node evidence only, so not closed):
- Slow replay in a real browser and on a phone; matched before/after clips for a human look (`node tools/qa_human_landing.mjs --out DIR` writes the report and replay links).
- Corners of other shapes (gentle bends, winding paths) are only partly weighed by `cornerW`; only the 90° corner is gated.

**Released 2026-12-24** (claim of run 12/21/2026, 11:29:48 PM CT): Corner landing merged into dev (#3201); browser and phone replay still to do

## H28 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

`qa_human_landing.mjs --check` **passes** on current dev: 18 straight and 18 corner walks within 10 mm drift, 5 mm p95 penetration and 10 mm sweeps. This is a CPU check. The slow browser replay was not judged.

Open: slow replay needs a person, and a phone.

## H28 closed · 2026-12-26

Closed on Kevin's decision (2026-12-26, "Yes" to closing merged people tickets and moving what is left to the device-check ticket). Merged into dev as #3114 and #3201. Straight and 90 degree corner walks land within the ticket's 10 mm drift and 5 mm penetration limits, held by a gate check.

No before and after pictures of this change were ever made: it was measured in Node only. They are on the list in T-4504.

**Not done here, moved to [T-4504](../T-4500-4749/T-4504-people-review-check-six-merged-people-changes-by.md):** the checks by eye and on devices, and the small leftovers. The acceptance boxes above are not ticked for those.
