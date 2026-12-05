---
id: T-4011
title: Set a slower indoor Walk speed in Places and remember the visitor’s choice
state: done
epic: PIPELINE
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-05
pr: 2697
claimed_by: Codex Places 12/4/2026, 5:43:09 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-05T11:31:42Z
claimed_run: https://chatgpt.com/c/6b12eff7-2d54-83ea-936b-d2b0021800ec
claimed_at: 2026-12-04T23:43:16.432Z
decision: null
decision_answer: null
---

Set a slower indoor Walk speed in Places and remember the visitor’s choice.

**Acceptance.** Places starts at a slower indoor Walk pace. The Navigator's Move controls expose the value, adjustment and reset. Persist it across both rooms and reloads. Measure collision-aware keyboard, proportional controller and touch movement, keep immersive and historical settings scoped, and exercise controls without mouse capture.

The [recoverable implementation](https://github.com/kevinrhaas/chicago-evidence/blob/84fc06d3d8355f54ee27aeface4591ab3c0299f8/evidence/t4011-places-followup/working-99102bcb5a49.patch) is stacked on the public Navigator candidate at `0d5772e932`. A half-second full-input walk covered 0.60 m at the default 1.2 m/s and 1.45 m at 2.9 m/s. Both rooms passed setting access and persistence. The [browser receipt](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4011-places-followup/local-speed-receipt.md) distinguishes keyboard and emulated devices. The application PR awaits the project gates.

The follow-up now applies directly to merged Navigator dev `5dfbebe2af`. Both rooms passed desktop and emulated-touch movement, persistence, furniture and independent Blender readback on the new tree `80c7f574ae`. The [merged-dev patch and measured receipt](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4011-places-followup/merged-dev-speed.md) preserve this candidate.

The four release-tree partitions passed before [the application commit](https://github.com/kevinrhaas/chicago/commit/c79d7185c527e4f53416a9f8896c22f4e3bb97b4) was pushed to `steward/t4011-places-walk-speed`. A [combined-dev desktop and touch rehearsal](https://github.com/kevinrhaas/chicago-evidence/blob/main/evidence/t4011-places-followup/combined-dev-rehearsal.md) passed on both rooms. The repository pre-PR preflight and all exact-head renderer stages are separate release gates.

All 16 [exact-head renderer runs](https://github.com/kevinrhaas/chicago-evidence/blob/1b0df53e9ee9f75ca36ef453c6d882e30153765a/evidence/t4011-places-followup/exact-head-renderer.md) passed on `c79d7185c527e4f53416a9f8896c22f4e3bb97b4`. Both room doors also passed the [nested dev preview](https://github.com/kevinrhaas/chicago-evidence/blob/397dd2cc083f0dd1e12546496c4283d3d211cd18/evidence/t4011-places-followup/nested-preview.md) and a combined desktop/phone rehearsal with dev at `33af744a537d7fc7db0ba9803f3ab41b168ad6bf`. In the first full preflight, the historical human-drape check measured 411 ms against its 300 ms limit. The other 1,543 checks passed, as did the changelog and ID checks. A full rerun is required before opening the application PR.
