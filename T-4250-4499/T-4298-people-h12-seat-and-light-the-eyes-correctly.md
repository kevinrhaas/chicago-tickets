---
id: T-4298
title: People H12 — Seat and light the eyes correctly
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

## H12 · Seat and light the eyes correctly

P1 · Character art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4295. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Full detail portraits show hard hair edges, low eye contrast, broad flat materials and angular costume seams. See the paired audit plates. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/human-skin.js#L1791-L1809). Recheck current dev. Reuse [T-3836](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3836-realistic-human-eyes-visible-pupils-natural-eyel.md).

**Work** — Fit cornea, iris depth, sclera shading, tear line and lid contact. Derive catchlights from actual light sources. Include spectacles, lashes and hat occlusion. 

**Start in** [human-skin.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/human-skin.js).

**Acceptance**

- [ ] At 1 m and 3 m across nine gaze targets, no iris clipping or light leaks. Lids close completely. Catchlights track moving light and neither pupil disappears in normal shade.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
