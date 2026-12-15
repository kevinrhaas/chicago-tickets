---
id: T-4327
title: People H42 — Protect motion under changing GPU load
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

## H42 · Protect motion under changing GPU load

P1 · Performance · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287, T-4291, T-4325. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Use rolling frame-time headroom to stage optional detail changes with cooldown. Preserve the speaker and moving bodies. Expose real render dimensions, pose rate and governor transitions. 

**Start in** [frame-governor.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/frame-governor.js).

**Acceptance**

- [ ] Repeat dense entry, fast turn and idle at fixed and adaptive settings. No rapid quality oscillation, low-frequency facial poses, silently reduced population or unlabeled upscaling. Meet the chosen display target.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
