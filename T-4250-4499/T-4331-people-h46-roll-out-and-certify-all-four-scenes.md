---
id: T-4331
title: People H46 — Roll out and certify all four scenes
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

## H46 · Roll out and certify all four scenes

P2 · Release QA · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4303, T-4304, T-4305, T-3553, T-4310, T-4311, T-4315, T-4316, T-4317, T-4319, T-4321, T-4322, T-4324, T-4326, T-4327, T-4328, T-4330. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3553](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Apply approved changes to the remaining eligible assets and variants. Run 1812, 1835, 1871 and 1904 with weak desktop and phone comparisons. Reconcile open people evidence with the ticket board. Compile release evidence from the owners of individual changes. Reuse the 1280×800 and 390×780 in-scene pairs for T-3553. The original four audit routes are the approval set. Check shared-renderer compatibility on newer scenes where applicable.

**Start in** [qa_people_motion_t3553.mjs](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/qa_people_motion_t3553.mjs).

**Acceptance**

- [ ] Every body and level covered by automated checks, each role sampled in motion and each era signed off on target hardware. Include 1280×800 and 390×780 scene pairs. No dropped people or new rights gaps. Publish exceptions and rollback settings.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
