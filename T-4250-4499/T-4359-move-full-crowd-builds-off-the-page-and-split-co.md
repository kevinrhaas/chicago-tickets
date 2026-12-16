---
id: T-4359
title: Move Full crowd builds off the page and split cold pedestrian startup work
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-16
pr: 2999
claimed_by: run 12/15/2026, 6:24:14 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-16T11:11:00Z
claimed_run: People Linux cold arrivals
claimed_at: 2026-12-16T09:37:54.102Z
decision: null
decision_answer: null
group: T-4359,T-4370
---

Move Full crowd builds off the page and split cold pedestrian startup work.

## Acceptance

Continue from #2978. Move Full shared geometry and animation texture builds
into available clothing workers and keep a bounded fallback. Attribute the
218 ms startup sample with matched cold browser probes. Separate model parse
starts and person table work where they block the page. Compare callback
maxima and time to the three ready bodies. Retain all person records, 105
body digests, clothing, cancellation and walking continuity. Run the Linux
gate and review the published scenes. Report remaining whole-page stalls.
Keep T-4325 open for the sustained hardware budget and Mac review.

## Active comparison

The Linux run remains active through the four gate parts. Six Chromium
trials of the worker-only version had 20 long tasks, the worst 218 ms.
Reading the appearance table off the page and separating model starts
reduced that to eight, worst 112 ms. The first full run found timing
failures for interior windows and 1871 street population. Rechecking on
dev 36a2da398c with its T-4360 street selection and T-4361 shoulder samples.
These Linux CPU timings do not measure Metal frame presentation.

## Combined check

On 36a2da398c the six fresh runs had seven long page tasks, worst 131 ms,
and 18 successful worker deliveries. Part 2 passed. Parts 1 and 3 had
intermittent drape, lighting, doorway and street selection timing failures.
The run continues with T-4370 on the same crowd code.

On dev 290db7f8a5, all 105 parent tier hashes and all 35 dressed bodies matched including heels and shoulders. Six fresh runs delivered 18 worker bodies. Worst task 144 ms, worst delivery 13.7 ms. All 240 synthetic crossings and both fair camera checks passed. Testing the complete tree c5bccf713dc7. Part 2 passed. Rechecking lighting and State Street timing with less CPU contention after part 4.

Combined parts 2, 3 and 4 passed. State Street passed at 358.1 ms on rerun. Part 1 passed every check on Node 22 except the T-4072 lighting timing test. This also passed once in isolation on Node 24, but two reproduction tests require Node 22. Continuing on Node 22 and checking in Ubuntu CI.

## Merged to dev in #2999

The final four-part Linux run passed on Node 22. The hosted branch
and PR gates passed all eight parts, 32-bit room, portable humans,
moving-frame rerun and upload checks. The published smoke covered both
viewports with zero page errors. Mobile part 9 had one inherited shadow
sensitivity failure. The original and proposed pedestrian code both
measured 2 against a threshold of 4. No test limit was changed.
The combined run still contained a 144 ms page task. Use T-4325 for
hardware profiling. Verify presentation on Metal before sign-off.

Commit bd4b5a5c25135080553540559a3c39635a303dd8.

## Post-merge comparison

With Chromium on Linux, six fresh starts per build, then six in the
reverse order, on bd4b5a5c25 against its parent 6297f9ed96. All 36
candidate bodies arrived via workers. Worst shared build callback
82.8 to 13.6 ms. Callbacks over 50 ms went from six to zero. Long page
tasks went from nine to three, worst 82 to 55 ms. Median time to the
third body went from 2.20 to 2.12 s. This loader probe has no street
render. Earlier heavier runs still saw longer whole-page stalls.
