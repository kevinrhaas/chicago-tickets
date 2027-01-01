---
id: T-4902
title: Furniture P0 F04 — Establish performance and loading budgets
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

[Furniture handover](../FURNITURE-HANDOVER.md#proposed-tickets) · Web performance · Start alongside T-4899

- **Work.** Record cold and warm timings on a named midrange phone and desktop for the 1933 list, refrigerator, kitchen and New Jersey parlor. Log first useful image, ready-to-orbit time, decoded textures, peak memory, draws, triangles and frame times. Repeat ten object–room round trips, including aborted fetches and loss of WebGL context.

## Acceptance

- [ ] Verify that browsing the grid fetches no full GLBs, cancelled loads never replace the active model, recovery works and resource counts plateau. Proposed phone targets at 10 Mbps and 80 ms latency are a usable preview within 2 s, detailed refrigerator within 4 s and p95 orbit frames ≤33 ms after warm-up. Report misses. Keep the existing 1.5 MiB per-file cap and city mobile gates from [T-4126](../T-4000-4249/T-4126-interiors-fit-the-furniture-under-the-phone-s-60.md).

Use the [review protocol](../FURNITURE-HANDOVER.md#review-protocol). Record the build, test conditions, results, links to evidence and any unresolved gaps here. December figures are the original baseline. Recheck them before work starts.
