---
id: T-4306
title: People H20 — Improve shoulders, wrists and weight-bearing joints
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

## H20 · Improve shoulders, wrists and weight-bearing joints

P1 · Rigging · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288, T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — 35 non-fixture LOD0 exports share 56 joints and three face targets. 32 have only idle and walk embedded. Runtime layers add behaviour. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_export.py). Recheck current dev. Reuse [T-3903](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3903-natural-carrying-thumbs-and-seated-driver-finger.md).

**Work** — Add pose-space correctives or twist support for arms, shoulders, pelvis and knees while preserving the 56-joint contract for existing exports. Align skin, gloves and sleeve weights. 

**Start in** [human_export.py](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/human_export.py).

**Acceptance**

- [ ] Compare wrist twist, reach overhead, lifting, kneel, sit and stride extremes across builds. No collapsed joint, shoulder spike or skin hole in all reference poses. Existing clips and lower levels still bind.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
