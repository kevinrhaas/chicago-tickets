---
id: T-4902
title: Furniture P0 F04 — Establish performance and loading budgets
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

[Furniture handover](../FURNITURE-HANDOVER.md#proposed-tickets) · Web performance · Start alongside T-4899

- **Work.** Record cold and warm timings on a named midrange phone and desktop for the 1933 list, refrigerator, kitchen and New Jersey parlor. Log first useful image, ready-to-orbit time, decoded textures, peak memory, draws, triangles and frame times. Repeat ten object–room round trips, including aborted fetches and loss of WebGL context.

## Acceptance

- [ ] Verify that browsing the grid fetches no full GLBs, cancelled loads never replace the active model, recovery works and resource counts plateau. Proposed phone targets at 10 Mbps and 80 ms latency are a usable preview within 2 s, detailed refrigerator within 4 s and p95 orbit frames ≤33 ms after warm-up. Report misses. Keep the existing 1.5 MiB per-file cap and city mobile gates from [T-4126](../T-4000-4249/T-4126-interiors-fit-the-furniture-under-the-phone-s-60.md).

Use the [review protocol](../FURNITURE-HANDOVER.md#review-protocol). Record the build, test conditions, results, links to evidence and any unresolved gaps here. December figures are the original baseline. Recheck them before work starts.

## 1 January 2027 · [PR #3548](https://github.com/kevinrhaas/chicago/pull/3548)

The [measurement tool](https://github.com/kevinrhaas/chicago/blob/0cf8cbcb565504aeb17726efb282b95f80de31ce/chicago/4d/tools/measure_architecture_loading.mjs) checks the grid, ten kitchen, refrigerator and parlor visits, ready times, zoom frame intervals, resource counts, forced 404s, cancellation, timeout, retry and WebGL recovery. The PR caps stalled furniture fetches at 15 seconds and preserves the camera on retry. V8 simulations covered the request lifecycle. The procedural kit rebuilt at 28.17 MiB including duplicate buffers and texture allowances against a 40 MiB cap. Largest mesh was 950 triangles. The refrigerator uses 458.

After publication run `node tools/measure_architecture_loading.mjs https://dev.chicago.polecat.live/4d/dev/walk/architecture/` from `chicago/4d` and repeat with `--mobile`. Record a separate physical phone run with network and memory traces. Neither the simulated viewport nor a V8 geometry check supplies that evidence.

## Merged to dev · 1 January 2027

[PR #3548](https://github.com/kevinrhaas/chicago/pull/3548) landed as [84aefa4796](https://github.com/kevinrhaas/chicago/commit/84aefa4796467f68d179fad8c28cf9016e04b214). [All eight gate parts, the 32-bit browser room and the final gate passed](https://github.com/kevinrhaas/chicago/actions/runs/53168190051) on `e6578257e5`.

The viewer now cancels obsolete requests, limits stalled furniture fetches to 15 seconds, retries in place, releases resources and redraws after WebGL recovery. The measurement tool covers ten round trips and failure recovery.

**Still open.** Attach the cold and warm desktop and physical phone traces, resource counts, memory, transfer and frame timings. Compare them with the proposed targets. A simulated viewport cannot establish physical phone performance.
