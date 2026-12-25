---
id: T-4310
title: People H25 — Give skirts, aprons and tails weight
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-24
pr: 3234
claimed_by: run 12/24/2026, 12:38:17 PM CT
blocked_on: null
needs_bake: true
closed_at: 2026-12-25T02:22:14Z
claimed_run: null
claimed_at: 2026-12-24T18:38:19.171Z
decision: null
decision_answer: null
---

## H25 · Give skirts, aprons and tails weight

P1 · Simulation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-3553, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P6](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Add damped, collision-aware panels or baked correctives for hanging garments. Preserve authored rest drape. Test stairs, turns, benches, acceleration and raised arms. Own the dynamic cloth component of T-3553 P6, including the coachman’s underarm in motion.

**Start in** [human-skirt.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skirt.js).

**Acceptance**

- [ ] At three update rates no sustained visible penetration, hem hovering or explosive recovery during 20 repeated transitions per role. p95 hem divergence under 2 cm for the same motion.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H25 review · 2026-12-16

Dev [#1979](https://github.com/kevinrhaas/chicago/pull/1979), [#2133](https://github.com/kevinrhaas/chicago/pull/2133) and [#2171](https://github.com/kevinrhaas/chicago/pull/2171) cover leg clearance, apron fastenings and walking hems. T-4393 addresses Frances’s upper sleeve only. T-4393 is a separate candidate at this review.

**Remaining work**

Run 20 transitions per role at three rates across stairs, turns, benches, acceleration and raised arms. Include the coachman’s underarm. Preserve rest drape with p95 hem divergence below 2 cm and no sustained penetration, hovering or unstable recovery.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h25--t-4310) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H25 progress · 2026-12-21

Merged into dev as [#3134](https://github.com/kevinrhaas/chicago/pull/3134) (squash 87f72c70). In `human-skirt.js`, a leg now opens hanging cloth no faster than 3 m/s, a still leg inside a swinging bell stops the swing instead of opening the cloth, and sitting down or standing up blends the skin weights over 0.4 s instead of switching in one frame.

**Evidence:** `tools/qa_human_cloth_weight.mjs`, gated as seven per-role steps (`--check --repeats 4`). On dev before the change, a raised knee came 2–16 cm through skirts and coats and stayed there, and sit/stand made the hem jump 20–35 cm. After: seven roles, five transitions, 20 repeats at 30, 60 and 120 Hz; p95 hem divergence under 2 cm (worst 1.90 cm); no leg through the cloth for 0.1 s or longer except the case below; hem back within 1 cm in at most 1.4 s. CPU skinning only.

**Still open (so this stays open):**
- The Potawatomi man's breechcloth on stairs and the bench: 4–5.3 cm at the knee, reported but not gated.
- The coachman's underarm with raised arms is not measured.
- No device or GPU run, and no matched before/after views in motion.
- `human-skirt.js` `depth()` is also changed by H29 (#3116, not merged).

**Released 2026-12-21** (claim of run 12/20/2026, 9:12:53 PM CT): H25 merged into dev as #3134; progress recorded; breechcloth case and visual/GPU review still open

## H25 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3203 (squash 2b570533). The 1812 Potawatomi man's breechcloth is now gated like every other hanging garment: over 20 repeats at 30, 60 and 120 Hz there are no sustained penetrations (dev had the knee 3.9–5.3 cm through it on stairs and the bench). Fixes are in human-skirt.js: edge-sampled rest surface for under-layers, waist-bone turn accounted for in solve(), OPEN_MS limiting real speed, still-leg stop on every coat ray.

Still open: the coachman's underarm with the arms raised sideways (236 mm² at LOD0, bound 8 mm²) needs corrective shapes rebuilt in the GLB; no GPU or device run; views in motion and visual review.

**Released 2026-12-24** (claim of run 12/21/2026, 11:29:44 PM CT): H25 breechcloth merged into dev as #3203; coachman underarm needs a GLB rebuild

## H25 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: the coachman's underarm needs a GLB rebuild, then visual review.

## H25 coachman's underarm · 2026-12-24

In review as kevinrhaas/chicago#3234. No GLB rebuild needed: a shoulder corrective is worked out per parse for the skin a close-cut coat covers (livery coat, 1812 regulars' coats; LOD0/1) and laid on each person's varied body after variation. `qa_human_underarm_raise.mjs`: LOD0 worst 236 → 4 mm² (now gated, `--check`), LOD1 108 → 36 mm² (the one left is jaw skin under the standing collar).

Before (left) and after (right), close up at the armpit:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/491cece0fa793eab85e393b4156875c83a649f16/evidence/T-4310/cb.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/491cece0fa793eab85e393b4156875c83a649f16/evidence/T-4310/ca.png?raw=true" width=400>

Desktop and phone, arms raising:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/491cece0fa793eab85e393b4156875c83a649f16/evidence/T-4310/dk.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/491cece0fa793eab85e393b4156875c83a649f16/evidence/T-4310/ph.png?raw=true" width=400>

Still open: the grey wedge at the pit past about 70° (the coat folding over itself); no GPU or device run.

## H25 round 2: skin under sleeves · 2026-12-25

In review as kevinrhaas/chicago#3269. The same fault remained on other bodies: skin behind the armpit of Philip Peck's tailcoat from a walking arm swing, on the shoulders of the 1904 boys' jackets with arms forward, and at Mattie Williamson's shoulder standing still. The hidden-skin cull kept the skin of the arm and round the pit under a sleeve; it is now left out (`human-drape.js` `SHOULDER`), on every body and level. `test_human_drape.mjs` counts the upper arm's skin left under a sleeve: 28 to 130 triangles per arm before, none after.

In each picture the top row is before and the bottom row after.

Philip Peck, desktop and phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/19cfd4dcd92b8ec56e09d35de722cc5094ecf21d/evidence/T-4310/pd.png?raw=true" width=560> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/19cfd4dcd92b8ec56e09d35de722cc5094ecf21d/evidence/T-4310/pp.png?raw=true" width=360>

The 1904 teen boy, desktop and phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/19cfd4dcd92b8ec56e09d35de722cc5094ecf21d/evidence/T-4310/bd.png?raw=true" width=560> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/19cfd4dcd92b8ec56e09d35de722cc5094ecf21d/evidence/T-4310/bp.png?raw=true" width=360>

Mattie Williamson, the cook, desktop and phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/19cfd4dcd92b8ec56e09d35de722cc5094ecf21d/evidence/T-4310/md.png?raw=true" width=560> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/19cfd4dcd92b8ec56e09d35de722cc5094ecf21d/evidence/T-4310/mp.png?raw=true" width=360>

Still open: the 1904 driver's shirt sleeve opens at the waistcoat's armhole on forward raises of 90° and more; Patrick Mahoney's shirt tears near the top of the shoulder at 135°; no GPU or device run.
