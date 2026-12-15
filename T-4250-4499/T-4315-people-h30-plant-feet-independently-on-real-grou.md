---
id: T-4315
title: People H30 — Plant feet independently on real ground
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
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
