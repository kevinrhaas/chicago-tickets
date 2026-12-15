---
id: T-4294
title: People H08 — Prove a close-up head and outfit together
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
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H08 · Prove a close-up head and outfit together

P0 · Character art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3881](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3881-moderate-photographic-skin-mottling-and-join-fac.md).

**Work** — Build one improved John and Mary pair behind a switch. Correct eyelid rims, dark sockets, facial hair roots, neck continuity, collars and shoulder edges together in Blender and the web scene. This ticket owns the paired prototype and approval footage. Keep detailed feature implementation with its downstream tickets.

**Start in** [human-skin.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skin.js).

**Acceptance**

- [ ] Blind review at 1.5 and 3 m in sun and shade prefers the candidate in at least 8/10 comparisons. No collar holes, separate jaw line, floating hair or lost identity. Attach a turntable and talking shot.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
