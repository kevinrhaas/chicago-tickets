---
id: T-4346
title: Keep walking in stride while crowds load on cold streets
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-15
pr: 2978
claimed_by: run 12/15/2026, 3:47:42 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-15T23:28:56Z
claimed_run: People cold walks
claimed_at: 2026-12-15T21:47:43.207Z
decision: null
decision_answer: null
---

Keep walking in stride while crowds load on cold streets.

## Acceptance

Continue from #2974 with the matching T-4318 and T-4325 follow-up. On Full,
keep drawn stride error below 5% and root error below 5 cm through straight
handoffs. Require a single forward-moving body on every measured frame.
Check both controlled rates and a Metal display running at 120 Hz.

Break up simultaneous cold body builds without leaving pedestrians waiting
behind close rigs. Check arrival times and the slowest turns on the same
street. Retain counts, detail, garment simulation, animation data and card
images. Exercise cancellation, both published viewports, the full regression
gate and the PR checks before merging to dev.

Keep broader motion, device and sustained frame-budget requirements on
T-4318 and T-4325 open. The display refresh rate alone cannot establish
scene performance.
