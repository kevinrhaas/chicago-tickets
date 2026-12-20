---
id: T-4326
title: People H41 — Audit draw calls, mesh levels and memory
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
claimed_by: run 12/19/2026, 7:51:56 PM CT
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T01:51:57.116Z
decision: null
decision_answer: null
---

## H41 · Audit draw calls, mesh levels and memory

P1 · Performance · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — 35 non-fixture LOD0 exports share 56 joints and three face targets. 32 have only idle and walk embedded. Runtime layers add behaviour. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/human_export.py). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Investigate higher LOD3 triangle counts for Bardwell and the anonymous driver. Compare skinning, batch count and material cost. Share immutable geometry, pack textures and track GPU allocations.

**Start in** [human_export.py](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/human_export.py).

**Acceptance**

- [ ] Regeneration report covers all 140 non-fixture files. Each coarser level costs less or has a measured exception. A ten-loop route plateaus within 5% after warmup and duplicate uploads are counted.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H41 review · 2026-12-16

The export inventory covers all 140 non-fixture GLBs. Only the driver and Bardwell grow from LOD2 to LOD3, by 1,287 and 1,170 triangles. Both retain LOD0 shirts and trousers through human_garment_retention.py. Both still use nine primitives and nine materials. Skinned vertex counts also rise, even as file sizes fall.

**Remaining work**

Preserve the garment fit. Measure GPU time and upload reuse before changing the retained pieces. Run ten loops, count duplicate uploads and verify that memory plateaus within 5%.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h41--t-4326) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
