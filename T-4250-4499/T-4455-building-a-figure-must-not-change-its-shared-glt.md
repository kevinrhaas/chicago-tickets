---
id: T-4455
title: Building a figure must not change its shared GLTF source
state: done
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-20
closed: 2026-12-20
pr: 3102
claimed_by: run 12/20/2026, 7:08:28 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T23:03:52Z
claimed_run: null
claimed_at: 2026-12-20T13:08:29.091Z
decision: null
decision_answer: null
group: T-4455,T-4456
---

Building a figure must not change its shared GLTF source.

Found while working T-4325 (People H40, PR #3091). Two runs of `tools/test_human_stalls.mjs` on the same parsed GLTFs diverge from frame 1, while runs on fresh parses are deterministic. So building a figure writes into pieces of the shared GLTF it was cloned from, and the next figure built from that source starts from a changed copy. Find which build step writes to the source (`humans.js` build phases: clone, variation, looks, measure, hair, dress, finish) and make it work on the clone.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- [x] Building any number of figures from one parsed GLTF leaves that GLTF's bytes, bone transforms and morph weights unchanged, checked by a gate test.
- [x] Two runs of the busy-street test on the same parsed GLTFs give the same per-frame digest as two runs on fresh parses.
- [x] Figures already on dev look the same: visible IDs, poses and morphs match dev's per-frame digest, or each difference is explained.

## Done · 2026-12-20

PR [#3102](https://github.com/kevinrhaas/chicago/pull/3102) merged into dev (f2a371e9). Building and tearing down any number of figures leaves a readied parse's geometry, morph targets, userData, node transforms, binds and morph weights unchanged, gated by `tools/test_human_source_untouched.mjs` (140 figures, mutation-tested). The parse is readied once (blink targets, cornea normals) by its first build, and the test asserts those are the only bytes written. Two busy-street runs on shared parses match fresh parses over 90 per-frame digests (Node). Against dev, figures built from untouched parses are identical; on dev's own shared parses only the eye bones of 10 mis-fitted figures differ, each named by `test_human_stalls --base`. No device or visual review was needed by this ticket's acceptance and none was done.
