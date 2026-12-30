---
id: T-4830
title: GPU timing can stall arrival indefinitely when the window stops receiving animation frames
state: done
epic: META
requested_by: steward
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3510
claimed_by: Codex Windows QA
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T23:20:03Z
claimed_run: null
claimed_at: 2026-12-30T22:49:19.525Z
decision: null
decision_answer: null
---

## Reproduction

Found during T-4829 investigation on dev a0a7a2985. In renderers/web/js/device-profile.js, timeDraw starts a WebGL timer query and awaits a frame without a timeout. If a covered window stops receiving animation frames, the loop cannot recheck the deadline. This is a separate code-level finding. It does not establish the cause of the Windows readiness timeouts.

Using the dev benchmark with a mock timer-query context, requestAnimationFrame returning a handle without a callback and a 60 ms budget, the watchdog still fired at 500 ms with no result. With a deadline timer the same case completed, cancelling both pending frames and deleting both queries. A paused event loop can still delay timers.

## Acceptance

When timers run but animation frames stop, settle the pending wait at the pass deadline, release the GL queries and leave unavailable measurements unset. Preserve completed measurements and the non-query path. Add regression coverage.

## Local tests on 30 December 2026

Regression coverage on the patched code passed both cases. Withheld frames caused both timer queries to be released and their callbacks cancelled. Available measurements still returned finite positive results. The independent V8 reproduction on the original dev source failed its watchdog.

A separate real Win32 Chrome check was inconclusive for cancellation. The real program setup consumed about 471 ms against a 300 ms test budget, so no animation frame was requested. The control used about 906 ms of a 1,000 ms budget and returned no finite readings. No conclusion about the scene failures follows from this check.

## In review

[PR #3510 into dev](https://github.com/kevinrhaas/chicago/pull/3510) includes the fix and focused regression coverage in the gate. The Windows scene retests are tracked separately in T-4829 and T-4831.
