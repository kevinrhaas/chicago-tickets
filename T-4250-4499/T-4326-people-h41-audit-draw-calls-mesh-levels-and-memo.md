---
id: T-4326
title: People H41 — Audit draw calls, mesh levels and memory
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

## H41 progress · 2026-12-20

[PR #3090](https://github.com/kevinrhaas/chicago/pull/3090) merged into dev. It adds the measurement half; nothing in the figures changed yet.

- `tools/human_lod_cost_report.mjs --check` costs all 140 non-fixture GLBs and is in the gate. Every coarser level costs less, except the driver and Bardwell LOD3. Those two are measured exceptions in `data/humans/lod-cost-exceptions.json`.
- `tools/human_upload_ledger.mjs` runs ten laps past all 35 figures with a modelled GPU. Memory levels off within 0.00% after the warm-up lap, and no picture is held twice. 2,768 identical geometry buffers (15.07 MiB) are held twice, and 81.12 MiB is uploaded again each lap after PARK_S.

**Still open:** share identical immutable geometry in `createHumanAssets` (index, uv, skinIndex, skinWeight). Decide whether the re-upload churn is acceptable on phones. Lower the driver and Bardwell LOD3 garments through a new admitted retention recipe that keeps the fit. Measure GPU time per level in a real browser. The ledger does not run the cloth, variation, hair or hat passes.

**Released 2026-12-19** (claim of run 12/19/2026, 7:51:56 PM CT): Measurement half merged in PR #3090; geometry sharing, LOD3 garment reduction and in-browser GPU timing remain

## H41 progress · 2026-12-24

Merged into dev as #3216 (squash 40cb762c), after dev's own two reds (tour approach #3218, maid hand #3219) were fixed.

- Figures' identical geometry streams (index, uv, skinIndex, skinWeight) are now shared across sources once a source is parsed and worked as cloth (`renderers/web/js/human-shared-geometry.js`). Positions, normals and morph targets stay per source. Every figure reads the same bytes as before.
- `human-variation.js` is unchanged from dev (the historical photo-face library pins it). Varied copies are tracked in `human-shared-geometry.js` instead (`sourcesOf`, `noteVariedCopies`, `variedCopiesOf`, `forgetVariedCopies`).
- Upload ledger, 35 figures, 10 laps, full tier: identical geometry held twice 2,768 / 15.07 MiB → 511 / 3.52 MiB; resident 201.52 → 189.96 MiB; uploads per lap 99.30 → 87.39 MiB. Balanced and light drop too (5.6 and 3.2 MiB). 0 stale bindings, 0 MiB resident after everyone is let go. The duplicates left are normals, a few positions and one morph set.
- Passed locally on the final head: test_human_upload_ledger, test_human_preparation_memory, test_human_cloth_worker, test_photo_appearance, test_scene_persons_table, test_human_stalls, test_human_lod_park, qa_people_motion_cpu --check, qa_human_landing --check.

Still open (Node evidence only, so not closed):
- Whether the ~81 MiB per lap of re-upload churn after PARK_S is acceptable on phones (device measurement and an owner decision).
- Lowering the driver and Bardwell LOD3 garments (needs a GLB rebuild and a fit review).
- GPU time per level and 1871 phone/shared memory in a real browser; matched before and after views in motion.

**Released 2026-12-24** (claim of run 12/24/2026, 12:21:17 AM CT): Geometry sharing merged into dev (#3216); phone churn decision and browser checks still to do

## H41 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

`human_fixture.mjs` **passes** on Metal: 288 GLBs opened at desktop and phone sizes. The ten-lap memory route and GPU time per level were not run in the browser.

Open: a phone measurement and Kevin's decision on re-uploads; driver and Bardwell LOD3 need a GLB rebuild.

## H41 phone memory · 2026-12-26

Measured in the light (phone) tier, in Node on a cloud machine, not on a phone: 23.6 MiB of people data resident, and 7.23 MiB sent again over a 269 s lap. That is small, so `PARK_S` stays at 180 s and there is no choice for the owner to make on re-uploads.

Left: a real phone, and the driver and Bardwell LOD3 rebuild.

## H41 · can Blender do the rest? · 2026-12-27 (Mac, Blender 4.5.3)

Yes, and the shirt alone is enough. LOD3 draws the full LOD0 shirt and trousers on the driver and Bardwell. Thinning them in Blender, measured against the full piece standing and seated (hips and knees at 88°); nothing was published:

| Piece | Triangles | Standing, worst | Seated, worst |
|---|---|---|---|
| Bardwell's shirt | 5,896 to 1,648 | 2.6 mm | 5.2 mm |
| Driver's shirt | 5,936 to 1,662 | 2.4 mm | 4.9 mm |
| Bardwell's trousers | 2,717 to 1,629 | 2.3 mm | 15.1 mm |
| Driver's trousers | 2,707 to 1,623 | 1.6 mm | 10.3 mm |

Thin the shirts and leave the trousers: seated, the trousers move too far. LOD3 then costs about 9,430 triangles for Bardwell and 9,360 for the driver, against 12,509 and 12,348 at LOD2, so both exceptions in `lod-cost-exceptions.json` can go.

The work: a new admitted recipe for `human_garment_retention.py` (its four outputs are pinned by digest with browser receipts), and a seated picture of each man.

Still left after that: a real phone.

**Released 2026-12-27** (claim of run 12/27/2026, 12:17:59 PM CT): Blender trials done: both are feasible; weights and the driver/Bardwell shirt rebuild are left
