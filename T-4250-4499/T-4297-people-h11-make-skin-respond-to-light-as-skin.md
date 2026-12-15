---
id: T-4297
title: People H11 — Make skin respond to light as skin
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

## H11 · Make skin respond to light as skin

P1 · Look development · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4295, T-4296. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3881](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3881-moderate-photographic-skin-mottling-and-join-fac.md).

**Work** — Author calibrated albedo, micro-normal, roughness and thickness data. Compare energy-bounded diffusion and ear transmission options. Carry the same colour model into neck, hands and ears. 

**Start in** [human-skin.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skin.js).

**Acceptance**

- [ ] Paired light sweep in overcast, backlight and warm lamplight shows no hard jaw boundary, wax sheen or fixed shadow. Approve several complexions and ages with cost measured against 05.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
