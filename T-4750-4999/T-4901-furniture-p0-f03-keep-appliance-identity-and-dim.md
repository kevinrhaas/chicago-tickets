---
id: T-4901
title: Furniture P0 F03 — Keep appliance identity and dimensions through fallback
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

[Furniture handover](../FURNITURE-HANDOVER.md#proposed-tickets) · Modeling and viewer · After T-4899

- **Work.** Give the 1933 procedural refrigerator a pale enamel body, raised compressor, feet and correctly placed handle. Align its origin and bounds to the approved detailed asset. Audit the sideboard’s 1.60 × 1.00 × 0.55 m slot against the detailed 1.40 × 2.265 × 0.578 m bounds (width × height × depth). Check for a mirror or upper section before resizing. Resolve missing `glb.size` on the 1871 parlor chair, center table, sofa and stove.

## Acceptance

- [ ] Verify that forced 404, timeout and manual simplification all show a recognizable appliance with each dimension within 5% of its approved target. Retry restores detail without a jump or overlap. Verify wall clearance and tabletop heights in context. Record sources and flag estimated dimensions.

Use the [review protocol](../FURNITURE-HANDOVER.md#review-protocol). Record the build, test conditions, results, links to evidence and any unresolved gaps here. December figures are the original baseline. Recheck them before work starts.

## 1 January 2027 · [PR #3548](https://github.com/kevinrhaas/chicago/pull/3548)

The PR replaces the 1933 cabinet fallback at all 11 refrigerator placements. The new model has four legs, latch, raised compressor and a pale body. Its width, height and depth match the 0.731 × 1.620 × 0.793 m envelope within 1 mm in the V8 geometry test. The 1904 wooden icebox is unchanged.

Recorded missing 1871 bounds from GLB POSITION maxima minus minima, in metres rounded to 1 mm. The parlor chair measures 0.500 × 1.072 × 0.668, center table 0.944 × 0.771 × 0.945, sofa 1.678 × 1.298 × 0.700 and stove 0.931 × 1.358 × 0.706. These are mesh dimensions. All 301 detailed IDs now have a size in the PR.

Keep the 1904 sideboard’s current height. Its mirror and crest explain the 2.265 m overall height, and the fit formula preserves scale. Triangle sections sampled across the front give a top at 1.102–1.106 m and a clear strip of roughly 0.11 m. The 1.00 m procedural top is lower. A 0.12 m clock and 0.25 m crockery footprint would exceed the clear strip. Check actual prop and mirror conflicts in the 65 indexed rooms before revising placement. Forced failures, retry framing, surfaces and clearances still need rendered evidence.

## Merged to dev · 1 January 2027

[PR #3548](https://github.com/kevinrhaas/chicago/pull/3548) landed as [84aefa4796](https://github.com/kevinrhaas/chicago/commit/84aefa4796467f68d179fad8c28cf9016e04b214). [All eight gate parts, the 32-bit browser room and the final gate passed](https://github.com/kevinrhaas/chicago/actions/runs/53168190051) on `e6578257e5`.

The 1933 refrigerator fallback now matches the detailed dimensions and retains the enamel body, legs, latch and compressor. Four 1871 models gained measured bounds. The earlier wooden icebox and 1904 sideboard scale were preserved.

**Still open.** Record paired fallback and retry views in the kitchen, including forced 404 and timeout cases. Verify the sideboard’s wall clearance, mirror and tabletop props in the actual rooms.
