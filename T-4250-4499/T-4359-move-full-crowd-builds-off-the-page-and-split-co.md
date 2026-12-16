---
id: T-4359
title: Move Full crowd builds off the page and split cold pedestrian startup work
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
claimed_by: run 12/15/2026, 6:24:14 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: People Linux cold arrivals
claimed_at: 2026-12-16T03:10:35.567Z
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
