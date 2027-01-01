---
id: T-4901
title: Furniture P0 F03 — Keep appliance identity and dimensions through fallback
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2027-01-01
closed: null
pr: null
claimed_by: steward/furniture-p0
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2027-01-01T14:32:01.000Z
decision: null
decision_answer: null
group: T-4899,T-4900,T-4901,T-4902
---

[Furniture handover](../FURNITURE-HANDOVER.md#proposed-tickets) · Modeling and viewer · After T-4899

- **Work.** Give the 1933 procedural refrigerator a pale enamel body, raised compressor, feet and correctly placed handle. Align its origin and bounds to the approved detailed asset. Audit the sideboard’s 1.60 × 1.00 × 0.55 m slot against the detailed 1.40 × 2.265 × 0.578 m bounds (width × height × depth). Check for a mirror or upper section before resizing. Resolve missing `glb.size` on the 1871 parlor chair, center table, sofa and stove.

## Acceptance

- [ ] Verify that forced 404, timeout and manual simplification all show a recognizable appliance with each dimension within 5% of its approved target. Retry restores detail without a jump or overlap. Verify wall clearance and tabletop heights in context. Record sources and flag estimated dimensions.

Use the [review protocol](../FURNITURE-HANDOVER.md#review-protocol). Record the build, test conditions, results, links to evidence and any unresolved gaps here. December figures are the original baseline. Recheck them before work starts.
