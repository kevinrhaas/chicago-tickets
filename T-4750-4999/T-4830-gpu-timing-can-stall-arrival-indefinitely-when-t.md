---
id: T-4830
title: GPU timing can stall arrival indefinitely when the window stops receiving animation frames
state: open
epic: META
requested_by: steward
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-30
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

## Reproduction

Found during T-4829 investigation on dev a0a7a2985. In renderers/web/js/device-profile.js, timeDraw starts a WebGL timer query and awaits a frame without a timeout. If a covered window stops receiving animation frames, the loop cannot recheck the deadline. This is a separate code-level finding. It does not establish the cause of the Windows readiness timeouts.

Using the dev benchmark with a mock timer-query context, requestAnimationFrame returning a handle without a callback and a 60 ms budget, the watchdog still fired at 500 ms with no result. With a deadline timer the same case completed, cancelling both pending frames and deleting both queries. A paused event loop can still delay timers.

## Acceptance

When timers run but animation frames stop, settle the pending wait at the pass deadline, release the GL queries and leave unavailable measurements unset. Preserve completed measurements and the non-query path. Add regression coverage.
