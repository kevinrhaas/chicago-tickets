---
id: T-4900
title: Furniture P0 F02 — Repair the Windsor and Meeks chair geometry
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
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

[Furniture handover](../FURNITURE-HANDOVER.md#proposed-tickets) · Asset artist · After T-4899

**Current scope.** [PR #3264](https://github.com/kevinrhaas/chicago/pull/3264) already retired the broken drawn armchair. Verify the museum replacement and recover saved reviews and links to the old ID. Preserve the new side chair without adding arms. Check the Meeks independently.

- **Work.** Compare the retired model and replacement, check historical support for the side chair and fix stale links and saved reviews. Inspect the Meeks pierced crest and mottled turquoise seat against [AIC 36520](https://www.artic.edu/artworks/36520). Preserve intentional holes and carving.

## Acceptance

- [ ] Verify that the new seat, back and spindles join without visible gaps from every angle, old links reach the new chair, legs sit on the ground plane, the crest openings survive simplification and no triangles flicker in a slow orbit. Attach close-ups at both scales, update thumbnails and content hashes and verify stable IDs and unchanged placement counts.

Use the [review protocol](../FURNITURE-HANDOVER.md#review-protocol). Record the build, test conditions, results, links to evidence and any unresolved gaps here. December figures are the original baseline. Recheck them before work starts.

## 1 January 2027 · [PR #3548](https://github.com/kevinrhaas/chicago/pull/3548)

Compared the December index with current dev by plan, room index, quantity and room kind. All 1,172 Windsor placements across 721 rooms and 360 plans carried over to AIC 78379. The PR resolves retired bookmarks and saved reviews to this chair and explains the replacement. Verify the source comparison and the rear view on both devices.

The [Meeks chair](https://www.artic.edu/artworks/36520) occurs 350 times in the Crosby auditorium and twice in the theatre saloon. Its mesh has 15,758 faces, 7,108 exact welded positions, one edge-connected component, no open edges and less than 0.8 mm variation between the feet. Preserve the pierced carving and blue fabric. Missing normals cause flat shading in the bundled loader. A 40° smoothing trial retained the corner positions and UVs, with no inverted normals, but cost about 119 ms in V8 and an extra 362,184 geometry bytes. It is excluded from this PR. Next, bake the normals offline, compare moving highlights and inspect the underside before updating media stamps and thumbnails.

## Merged to dev · 1 January 2027

[PR #3548](https://github.com/kevinrhaas/chicago/pull/3548) landed as [84aefa4796](https://github.com/kevinrhaas/chicago/commit/84aefa4796467f68d179fad8c28cf9016e04b214). [All eight gate parts, the 32-bit browser room and the final gate passed](https://github.com/kevinrhaas/chicago/actions/runs/53168190051) on `e6578257e5`.

Old 1835 Windsor links and saved entries now open the museum replacement. The Meeks chair retains its full catalog dimensions. In the walk, the rendered chair and its clearance calculation use the plan height as a uniform scale limit. This fixes the two end seats that crossed Crosby’s rear wall by 44 mm. The overlap check and all 350 parquet seat checks passed.

**Still open.** Inspect the Windsor joints and the Meeks crest, underside, fabric and moving highlights. Compare the proposed offline normals trial against the current render before deciding whether to ship it.
