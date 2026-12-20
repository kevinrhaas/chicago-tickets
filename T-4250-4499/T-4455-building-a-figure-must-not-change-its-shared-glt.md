---
id: T-4455
title: Building a figure must not change its shared GLTF source
state: claimed
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-20
closed: null
pr: null
claimed_by: run 12/20/2026, 7:08:28 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T13:08:29.091Z
decision: null
decision_answer: null
group: T-4291,T-4293,T-4305,T-4312,T-4455,T-4456
---

Building a figure must not change its shared GLTF source.

Found while working T-4325 (People H40, PR #3091). Two runs of `tools/test_human_stalls.mjs` on the same parsed GLTFs diverge from frame 1, while runs on fresh parses are deterministic. So building a figure writes into pieces of the shared GLTF it was cloned from, and the next figure built from that source starts from a changed copy. Find which build step writes to the source (`humans.js` build phases: clone, variation, looks, measure, hair, dress, finish) and make it work on the clone.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

- [ ] Building any number of figures from one parsed GLTF leaves that GLTF's bytes, bone transforms and morph weights unchanged, checked by a gate test.
- [ ] Two runs of the busy-street test on the same parsed GLTFs give the same per-frame digest as two runs on fresh parses.
- [ ] Figures already on dev look the same: visible IDs, poses and morphs match dev's per-frame digest, or each difference is explained.
