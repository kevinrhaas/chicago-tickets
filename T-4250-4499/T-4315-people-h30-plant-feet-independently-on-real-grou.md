---
id: T-4315
title: People H30 — Plant feet independently on real ground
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
claimed_by: run 12/20/2026, 5:05:35 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T23:05:35.887Z
decision: null
decision_answer: null
---

## H30 · Plant feet independently on real ground

P1 · Animation · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4313. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Reproduce the named remaining item on current dev before repair. Skip any resolved part and add a regression test. [Audit source](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md). Recheck current dev. Reuse [T-3553 P3 P4 P9](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Probe heel and toe against planks, treads, slopes and moving decks. Adjust hips and ankle orientation with reach limits. Fix the Pullman courtyard drop and separate the 1812 runner destination from the overlook camera. Own the surface and destination portions of T-3553 P3/P4/P9.

**Start in** [humans.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/humans.js).

**Acceptance**

- [ ] Record routes in both directions. No airborne runner or sudden 23 cm drop. Loaded shoe gaps and penetrations below 10 mm p95 on supported surfaces. Preserve the far crowd at plank edges.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H30 review · 2026-12-16

H30 is partial. PR [#2993](https://github.com/kevinrhaas/chicago/pull/2993) samples stepped support and the gait suite covers a moving deck. T-4393 improves flat shoe height only. It still permits a brief 11.82 mm gap on an interpolated child walk. T-4393 is a separate candidate at this review.

**Remaining work**

Trace heel and toe on real treads, slopes, planks and decks both ways. Check Pullman’s 23 cm drop, the 1812 runner destination and far edge visibility. Report p95 gaps and penetration below 10 mm.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h30--t-4315) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
