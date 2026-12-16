---
id: T-4325
title: People H40 — Reduce animation stalls on busy streets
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

## H40 · Reduce animation stalls on busy streets

P1 · Performance · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Profile skeleton, variation, cloth, expression and preparation time separately. Pool scratch state, schedule jobs and move measured bottlenecks to workers where beneficial. Preserve interaction and near-pose frequency.

**Start in** [humans.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/humans.js).

**Acceptance**

- [ ] Attach CPU flame graphs and per-pass timings. Proposed people CPU p95 at most 3 ms on the reference 60 Hz route. Zero people-attributed tasks over 50 ms after warmup and unchanged visible IDs.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## 15 December 2026 · Shared-body work after T-4289

[T-4346, PR #2978](https://github.com/kevinrhaas/chicago/pull/2978) divides
the shared builds and primes the colour sampler. On an M5 Max with Node
22.24.0 the longest cold turn across two three-body batches fell from
98.75 ms (e799fbf62) to 10.35 ms (05960244a). The longest warm turn
across eight batches fell from 57.67 to 4.41 ms. All 105 digests matched.
In Chromium 153 Metal, generating both atlas mip chains once per row
kept 83,267,296 RGBA bytes identical across the three tiers.

Keep the full frame budget and hardware targets open. A 3 ms queue target
bounds neither an individual operation nor total people time. The first
Prairie Avenue colour pass fell below 2 ms in two prewarmed captures
under load. Other stalls and latency to nearby detail still need analysis.
Local results remain on the Mac under People-Next/cold and mips-boot.

## Metal follow-up · 15 December 2026

[PR #2978](https://github.com/kevinrhaas/chicago/pull/2978) landed as
96dcbbb5b. Two cold pairs per route on M5 Max Metal showed the longest
synchronous shared callback drop from 54.2 to 8.6 ms on Lake Street and
44.7 to 10.0 ms on Prairie. Outdoor totals were 1,560 and 171.
Median time until no shared bodies were waiting was 1.323 → 1.330 s and
2.176 → 2.415 s. Two transient stand-ins differed in one Lake sample.

One 1,172 ms Prairie submission gap ended before the first shared build.
Cloth-worker replies continued during the gap. Two more traced pairs had
worst gaps of 152.6–160.1 ms across both revisions. Cause still open.
On the 1871 Court House fire pan the Full profile includes the close-actor
build queue in 1,303 of 8,405 samples. Investigate that queue alongside
the town render before changing crowd size or quality. Local People-Next
holds the paired cold entries, profiles and frame timings.

## Mac follow-up in progress, 15 December 2026

T-4363 traced repeated cold waits on Prairie to the batched building ID
draw. Keeping its geometry and readback and passing the same ID as four
bytes cut the median longest Metal wait from 608.5 to 2.0 ms on arrival
and 348.2 to 1.8 ms on a turn in twelve interleaved tests. The submission
gaps still reached 167 ms. T-4360 covers the first 1871 street list and
eyelid fits. Keep the broader loading target open.

For the parallel T-4359 worker checks, the T-4361 shared body also returns
`shoulderFrames`, a nullable Float32Array with three coordinates for each
baked pose including rest. Carry it through the worker round trip. Dropping
it silently restores the height estimate for a shoulder bundle. Run the
loaded crossings with the worker result as well as the synchronous body.
