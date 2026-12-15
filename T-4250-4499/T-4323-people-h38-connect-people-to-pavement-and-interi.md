---
id: T-4323
title: People H38 — Connect people to pavement and interiors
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

## H38 · Connect people to pavement and interiors

P1 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4291, T-4297, T-4309. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-4030](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-4000-4249/T-4030-people-horses-and-wagons-catch-lamp-window-and-f.md).

**Work** — Check sun, sky, lamp, window and fire exposure on moving skin and cloth. Improve foot contact shadows, hat occlusion and indirect colour. Match actor and crowd lighting at transitions. 

**Start in** [figure-light.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/figure-light.js).

**Acceptance**

- [ ] A continuous route from sun through shade into lamp light preserves eyes, skin hue, dark folds and a grounded shoe. No detached shadow, lit underside or abrupt shadow cutoff in matched views.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
