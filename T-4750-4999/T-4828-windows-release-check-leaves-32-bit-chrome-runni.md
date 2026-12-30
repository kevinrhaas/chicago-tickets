---
id: T-4828
title: Windows release check leaves 32-bit Chrome running after a slow first launch
state: done
epic: META
requested_by: steward
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3509
claimed_by: Codex Windows QA
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T23:29:45Z
claimed_run: null
claimed_at: 2026-12-30T22:49:17.231Z
decision: null
decision_answer: null
---

## Observed on the Windows release check

On dev a0a7a2985, run tools/pc_32bit_check.mjs with --runs 1904x3,1871x2 and a fresh Chrome for Testing 159.0.8154.112 win32 profile. On the 8 GB Vostro 3681 with UHD 630 the process started at 16:02:26 CT. The tool exited with “nothing answers on port 9223” after 30 seconds. By 16:03:11 the same process was answering on that port. The next run would refuse the occupied port. This failure precedes scene navigation.

## Acceptance

Allow a slow first launch with a bounded wait. Refuse an existing browser and verify the launched process before touching storage. Clean up only the launched browser on failure. Cover a delayed response, timeout and ownership mismatch. Retain the scene checks and the virtual memory warning threshold.

## Additional evidence from the five cold loads

The first 1904 attempt had no renderer samples. All four unresponsive visits were also written as crashed because the checker reused the crash flag for missed probes. After the 1871 failure, the checker had printed its final JSON and exited, yet the dedicated Chrome process and its GPU process remained. Stopping the test browser released about 2 GB on the host.

The local change waits for a sampler reading on the blank page, excludes that reading from every peak, records the last responding boot phase and distinguishes missed readiness probes from crash events. It checkpoints each visit, verifies ownership at start and bounds the wait for the child to exit after Browser.close. Neither the two-probe failure limit nor the ten-minute scene limit changed.

## Isolated launch verification, 30 December 2026

The patched launcher connected to the owned Chrome for Testing 159.0.8154.112 Win32 process in 71 seconds on this PC. This clears the original 30-second failure and fits the bounded 120-second wait. A follow-up process check found no Chrome remaining. The 25 initial disk cooldown samples and 15 more after Chrome exited had all shown 0% idle. The isolated test did not navigate to a scene.

## In review

[PR #3509 into dev](https://github.com/kevinrhaas/chicago/pull/3509) includes the fix and focused regression coverage in the gate. The Windows scene retests are tracked separately in T-4829 and T-4831.
