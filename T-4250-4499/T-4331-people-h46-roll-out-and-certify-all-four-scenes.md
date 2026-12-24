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

## H46 review · 2026-12-16

Dev [#2974](https://github.com/kevinrhaas/chicago/pull/2974), [#2993](https://github.com/kevinrhaas/chicago/pull/2993) and [#3005](https://github.com/kevinrhaas/chicago/pull/3005) provide reusable checks. The export audit found 35 bodies at four levels. T-4393 adds focused comparisons without four-era certification. T-4393 is a separate candidate at this review.

**Remaining work**

After H45, verify every body and level and sample every role in motion. Sign off 1812, 1835, 1871 and 1904 on target hardware with 1280×800 and 390×780 pairs. Check weaker devices, counts, rights and newer shared scenes. Publish exceptions and rollback settings.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h46--t-4331) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## 1871 review · 22 December 2026

For 1871, reuse the T-4315 planted-foot and T-4323 lighting captures and the six review items in T-4504. Check the merged [people batch](https://github.com/kevinrhaas/chicago/pull/3173) for nearby faces, hair under hats, group walking, seated riders and hand-to-rein contact in a populated scene. Link each remaining issue back to its existing people ticket. A passing browser run alone cannot certify appearance or device frame times. Keep the other three years and H45 prerequisite intact.

[Citywide review](../evidence/1871-photo-review-2026-12-22/README.md)

## H46 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run: H45 has to pass first.

Open: also needs a phone and sign-off per era.
