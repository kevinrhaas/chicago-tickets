---
id: T-4370
title: Keep 1893 fair visitors visible when they reach open promenade ends
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-16
pr: 2999
claimed_by: run 12/15/2026, 10:51:11 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-16T11:11:00Z
claimed_run: People Linux cold arrivals
claimed_at: 2026-12-16T09:37:54.102Z
decision: null
decision_answer: null
group: T-4359,T-4370
---

Keep 1893 fair visitors visible when they reach open promenade ends.

## Acceptance

On a real 1893 promenade, keep the same visitor fully present through
both ends of a walk, from a still and moving eye. No reset larger than
one step. Preserve the 237 walks, accessible ground, hours and wardrobe.
Keep the doorway fades on other routes. Verify turns and handoffs on Metal.

The owner saw women appear in open space. A Linux simulation at 30 Hz
reproduced a zero draw weight and a 23.34 m reset in both views on
fair1893-walk-15-0. The same visitor on the trial return path stayed at
full weight with a largest step of 4.06 cm. Visual confirmation remains.

## Merged to dev in #2999

The combined crowd regression checked both camera paths on the day-dress
visitor near the South Canal. The minimum simulated weight stayed at 1,
and each step remained within 4.06 cm at 30 Hz. The regression checked
the return paths of all 237 visitors. The full local and hosted gates
passed. Review both ends of fair1893-walk-15-0 on Metal, especially
close handoffs and foot contact during the turn, alongside T-4318.

Commit bd4b5a5c25135080553540559a3c39635a303dd8.
