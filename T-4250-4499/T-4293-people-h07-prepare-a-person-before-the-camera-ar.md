---
id: T-4293
title: People H07 — Prepare a person before the camera arrives
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-26
pr: 3232
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-26T09:15:39Z
claimed_run: null
claimed_at: null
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

**Released 2026-12-15** (claim of run 12/15/2026, 9:54:27 AM CT): Apple M5 Max, Chromium 153, Metal, dev 6b51c2c1a9 with the local host guard and fixture. Two continuous 139 s Prairie walks at Full 2560x1440. First lap reached all ready at 1.303 s, 98.66% requested detail inside 20 m, p95 queue 1. Warm lap reached 99.70%, p95 queue 0, zero stand-in seconds inside 10 m. No page errors. People-Mac/readiness/report.json and checks/test_jaunt_hosts.log. Focused host test passed. Actual speech timing across tours, the timeout path in-world, predictive prefetch and integration remain open.

## H07 review · 2026-12-16

The earlier local Prairie fixture reached 99.70% requested detail inside 20 m and zero warm stand-in seconds inside 10 m. [#2986](https://github.com/kevinrhaas/chicago/pull/2986) and [#2999](https://github.com/kevinrhaas/chicago/pull/2999) shipped preparation changes. The prototype result predates both.

**Remaining work**

Repeat the route on the shipped worker path, including real speech start and timeout. Measure queue depth, cold readiness, camera prediction and stale cancellation. H36 owns door occlusion.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h07--t-4293) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H07 progress · 2026-12-20

- PR #3104 merged into dev (cf735b8e): new `js/human-approach.js` ranks the people build queue by the camera's predicted path (in view first, closest approach within 2.5 s, tour hosts brought forward). On Full and Balanced the next nearer level of an approached person is prepared ahead (at most three, only while the queue is quiet); stale queued builds are dropped and stale running ones give up their turn. Light prepares nothing extra.
- Node model, cold lap at 60 Hz: requested detail inside 20 m 98.83% → 99.69%, stand-in inside 10 m 0 s, queue p95 1. At 3× build cost 94.38% → 97.30%. Gated: `test_people_approach.mjs --quick`, `test_human_approach.mjs`.
- Still open: tours don't yet feed `setRoute`/`setHosts` (real speech timing); Mac and weak-PC reruns of `measure_people_ready.mjs`; matched before/after views in motion; memory held by prepared levels on Full and Balanced (unmeasured against the 1,275 MB shared ceiling); door occlusion (H36). Acceptance not met; claim released.

**Released 2026-12-20** (claim of run 12/20/2026, 7:08:28 AM CT): Approach-ranked build queue merged in #3104; hardware readiness, tour speech timing and memory still open

## H07 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3200 (squash 8880d9d6). Jaunts now feed the people build queue: new tour-approach.js passes each leg's route and the next stop's first host to setRoute/setHosts, and the speaker is prepared at the nearest level within 6 s of speaking. In the Node model the speaker is ready 4.2–6.0 s before speech (was 0.7–3.4 s, and in the gated 30 Hz run 0.37 s after speech started). Levels prepared ahead peak at 52 MB on Full and 27 MB on Balanced on a cold lap (Node geometry only). New gated test_tour_approach.

Still open: Mac and weak-PC reruns, the in-world timeout path, device memory against the 925/1275 MB ceilings, before/after views in motion, door occlusion (H36).

**Released 2026-12-23** (claim of run 12/21/2026, 11:29:30 PM CT): H07 tours feed merged into dev as #3200; hardware reruns and views remain

## H07 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**Prairie passes, 1871 does not.** Prairie warm walk, three 62 s runs at Full: after the first 5 s, 712 of 712 person-seconds inside 20 m were at the requested detail and none were stand-ins. Everyone was first ready at 5.5, 3.0 and 4.0 s; queue p95 was 11, 7 and 7. In 1871 on the deployed dev site, after the fire at Clark and Washington, seconds 20 to 40 averaged 0.3 whole street walkers inside 20 m against 14.3 still drawn as coarse crowd bodies, 4.3 of those waiting for their figure. Local build counters over the same view show 83 cancelled builds and 25 still queued, which suggests builds are dropped before they finish; the cause is not confirmed. `probe_roam_people_1871.mjs` always reports 0 whole figures there because it does not count street walkers, so that tool needs a fix too.

Open: 1871 readiness needs code. Real speech timing, the timeout path, device memory and a weak PC were not tested.

## H07 progress · 2026-12-26

Merged into dev in batch kevinrhaas/chicago#3335 (merge commit 2a3e2169c) as #3232. The 1871 street crowd's whole walkers near the eye are now guests of the people layer (humans.js guest/unguest). They are ranked and prepared ahead by the same approach planner as the layer's own figures. Modelled fire night at Clark and Washington: walkers in view at the requested detail went from 11% to about 45% (38.5% in the quick gate run). `tools/test_walkers_ready_1871.mjs --quick` is in the gate. Node model only, not a device reading.

Still open: a Mac browser re-run at 1871 to measure people coming in whole near the camera.

**Released 2026-12-26** (claim of run 12/24/2026, 12:29:33 PM CT): H07 1871 walkers prepared ahead merged into dev in batch #3335; Mac browser re-run remains

## H07 closed · 2026-12-26

Closed on Kevin's decision (2026-12-26, "Yes" to closing merged people tickets and moving what is left to the device-check ticket). Merged into dev as #3104, #3200 and #3232. People are now queued and prepared as the camera approaches, on tours and in the 1871 crowd. In the Node model of the fire night, near walkers at the requested detail went from 11% to about 45%. The original 99% target was not shown to be met on a real device.

No before and after pictures of this change were ever made: it was measured in Node only. They are on the list in T-4504.

**Not done here, moved to [T-4504](../T-4500-4749/T-4504-people-review-check-six-merged-people-changes-by.md):** the checks by eye and on devices, and the small leftovers. The acceptance boxes above are not ticked for those.

## H07 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, Metal, headed Chromium 159, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27).

**Prairie: close, one 62 s run. 1871: still far short.** This ticket stays closed; what is left is on [T-4504](../T-4500-4749/T-4504-people-review-check-six-merged-people-changes-by.md).

- **Prairie 1904:** 239 person-seconds inside 20 m were ready, 1 coarse, 3 stand-in and 2 waiting. All six of those fell in the first 5 s. Everyone was first ready at 3 s; queue p95 was 9.
- **1871 after the fire, Clark and Washington:** in seconds 20 to 40, 16.1 of about 41 people inside 20 m were whole figures at the requested detail, 39%. Another 2.6 were whole at a lower detail and 22.4 were still coarse. In the first 10 s it was 14%. The Node model said about 45%.
- **Correction to the 24 December note above:** "0.3 whole street walkers against 14.3 coarse" was wrong. It read `crowd.sample()`, which lists only people still drawn by the crowd, so a walker drawn whole drops out of the count. `probe_roam_people_1871.mjs` now counts them properly, and its picture shows them.

![1871 after the fire](https://github.com/kevinrhaas/chicago-evidence/blob/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27/hardware/h07-1871.jpg?raw=true)
