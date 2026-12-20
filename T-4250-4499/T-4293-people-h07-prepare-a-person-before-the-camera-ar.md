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
claimed_by: run 12/20/2026, 7:08:28 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T13:08:29.091Z
decision: null
decision_answer: null
group: T-4291,T-4293,T-4305,T-4312,T-4455,T-4456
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

**Released 2026-12-15** (claim of run 12/15/2026, 9:54:27 AM CT): Apple M5 Max, Chromium 153, Metal, dev 6b51c2c1a9 with the local host guard and fixture. Two continuous 139 s Prairie walks at Full 2560x1440. First lap reached all ready at 1.303 s, 98.66% requested detail inside 20 m, p95 queue 1. Warm lap reached 99.70%, p95 queue 0, zero stand-in seconds inside 10 m. No page errors. People-Mac/readiness/report.json and checks/test_jaunt_hosts.log. Focused host test passed. Actual speech timing across tours, the timeout path in-world, predictive prefetch and integration remain open.

## H07 review · 2026-12-16

The earlier local Prairie fixture reached 99.70% requested detail inside 20 m and zero warm stand-in seconds inside 10 m. [#2986](https://github.com/kevinrhaas/chicago/pull/2986) and [#2999](https://github.com/kevinrhaas/chicago/pull/2999) shipped preparation changes. The prototype result predates both.

**Remaining work**

Repeat the route on the shipped worker path, including real speech start and timeout. Measure queue depth, cold readiness, camera prediction and stale cancellation. H36 owns door occlusion.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h07--t-4293) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
