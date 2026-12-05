---
id: T-4011
title: Set a slower indoor Walk speed in Places and remember the visitor’s choice
state: claimed
epic: PIPELINE
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: Codex Places 12/4/2026, 5:43:09 PM CT
blocked_on: null
needs_bake: false
closed_at: null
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
