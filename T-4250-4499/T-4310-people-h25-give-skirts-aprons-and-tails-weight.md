---
id: T-4310
title: People H25 — Give skirts, aprons and tails weight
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
claimed_by: run 12/20/2026, 9:12:53 PM CT
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: 2026-12-21T03:12:54.253Z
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
