---
id: T-4022
title: Restore the controls sheet when Settings opens Guide on a cold visit
state: claimed
epic: RENDERING
requested_by: loop
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-05
closed: null
pr: null
claimed_by: 1871 business Guide acceptance 12/5/2026, 3:14:40 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T21:14:41.726Z
decision: null
decision_answer: null
---

Restore the controls sheet when Settings opens Guide on a cold visit.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The exact desktop content acceptance on PR #2683 fails at Settings Show the controls (T-2661).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Reproduction and acceptance

On exact draft b169d2272302b85625fa5307669b0322980cde35, desktop stages 11–12 passed 36 assertions and failed the Settings → Look → Show the controls assertion. Guide was open, the active backend was pointerlock and the historical drawer panel was visible, but no controls sheet had appeared. The mobile job passed. [Desktop job](https://github.com/kevinrhaas/chicago/actions/runs/47563401348/job/145816662253) · [Mobile job](https://github.com/kevinrhaas/chicago/actions/runs/47563401348/job/145816662164).

The initial controls sheet currently waits for the full Guide module graph and construction of the teacher and reference sections. On an earlier exact hosted 375a5f6 desktop, independent observation measured 262,690 ms from the Settings button click to the first controls node. Preserve the current source of control rows, live backend changes, manually selected scheme, keyboard focus, accessibility and later reference sections. Confirm desktop and touch through the normal Settings entry, controller behavior and return to Inspect before settlement. Keep the original hosted acceptance unchanged.
