---
id: T-4318
title: People H33 — Keep gait and appearance through handoffs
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

## H33 · Keep gait and appearance through handoffs

P1 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4289, T-4293, T-4314. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — The middle crowd advances 181.25 mm per sample at default pace. On four adult meshes the near-ground surface retreats only about 90 mm. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/crowd.js#L530-L532). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Transfer contact foot, phase, pace, heading, outfit, carried items and ground height between actor, shared mesh and card. Blend by projected size with hysteresis. Reconcile dev overlap slots. 

**Start in** [crowd-walkers.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/crowd-walkers.js).

**Acceptance**

- [ ] Cross both boundaries in both directions twenty times, including camera reversal. Zero lost or doubled frames, outfit changes or reversed steps. At near handoff foot phase difference under 5% of cycle and root error below 5 cm.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
