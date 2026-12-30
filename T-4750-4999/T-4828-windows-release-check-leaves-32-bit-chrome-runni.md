---
id: T-4828
title: Windows release check leaves 32-bit Chrome running after a slow first launch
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

## Observed on the Windows release check

On dev a0a7a2985, run tools/pc_32bit_check.mjs with --runs 1904x3,1871x2 and a fresh Chrome for Testing 159.0.8154.112 win32 profile. On the 8 GB Vostro 3681 with UHD 630 the process started at 16:02:26 CT. The tool exited with “nothing answers on port 9223” after 30 seconds. By 16:03:11 the same process was answering on that port. The next run would refuse the occupied port. This failure precedes scene navigation.

## Acceptance

Allow a slow first launch with a bounded wait. Refuse an existing browser and verify the launched process before touching storage. Clean up only the launched browser on failure. Cover a delayed response, timeout and ownership mismatch. Retain the scene checks and the virtual memory warning threshold.
