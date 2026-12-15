---
id: T-4293
title: People H07 — Prepare a person before the camera arrives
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
claimed_by: run 12/15/2026, 9:54:27 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-15T15:54:28.462Z
decision: null
decision_answer: null
---

## H07 · Prepare a person before the camera arrives

P0 · Streaming · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Existing approach harness can count stand-in seconds. Confirm the cost and visible impact of loading on target hardware. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_people_ready.mjs#L1-L20). Recheck current dev. Reuse [T-3553 P3](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3553-finish-people-s-clothing-no-breakthrough-in-moti.md).

**Work** — Predict approach from camera velocity, route and selected host. Schedule coarse geometry, final cloth, face, textures and shader warmup in nearest-visible order. Cancel stale builds. Own late cast readiness from T-3553 P3. Door visibility and step heights have separate owners.

**Start in** [humans.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/humans.js).

**Acceptance**

- [ ] Warm 1904 walk has zero stand-in seconds inside 10 m and at least 99% requested detail inside 20 m. Report cold first-ready time and p95 queue depth. No visible host arrives after speech starts.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
