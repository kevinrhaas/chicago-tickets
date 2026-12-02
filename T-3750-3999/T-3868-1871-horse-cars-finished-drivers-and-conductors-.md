---
id: T-3868
title: 1871 horse cars finished: drivers and conductors drawn, the pole inside the team, no crowding at the State Street stub, Cottage Grove and Sedgwick lines on their streets
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-30
pr: 2519
claimed_by: run 11/29/2026, 9:46:03 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T19:42:36Z
claimed_run: null
claimed_at: 2026-11-29T15:46:04.146Z
decision: null
decision_answer: null
---

The owner, 2026-11-29, after the four 1871 leftover PRs (2463, 2469, 2470, 2472) merged in batch 2473 and their remaining gaps were listed: "Ok fix them then".

Gaps left by T-3844 (PR 2470, 1871 horse railways):

- The car drivers and conductors are never drawn: their `createActor` figures towed by the car stay pending (lod -1), so the reins end in the air where the driver's hand should be. Draw them on the platforms; the driver holds the reins and walks through the car at a line end, the conductor the other way.
- The pole (T-3806's black bar between the pair) sticks out past the leaders' heads: end it at the hames/neck yoke.
- At the State Street stub at Lake the dwell (67.5 s) is longer than the 60 s headway, so the next car reaches the stub while the last still stands. Fit the timetable so a following car waits back at a turnout and never overlaps.
- Cottage Grove and Sedgwick (north of Division) lines are not laid because the 1871 context street plan lacks those streets and houses stand on their courses. Carry the streets in the plan where the 1869-71 maps show them (with a source), then lay the lines on them; if the plan cannot carry them without evidence, record why.

**Acceptance:** each item shown before/after on desktop 1280x800 and phone 390x780 near a stop; drivers visible on every car at the stops; no overlapping cars over a whole timetable period (test); gate green.

## Completion pictures (PR #2519, merged to dev in batch #2555; before is dev, after is the PR)

Driver and conductor aboard, State and Lake:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6973984e0ebfccad58a70fcabdc29f34bf12bca5/evidence/1871-streets/T-3868/crew_state_lake-desktop.jpg?raw=true" width="900">

Cottage Grove Avenue line:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6973984e0ebfccad58a70fcabdc29f34bf12bca5/evidence/1871-streets/T-3868/cottage_grove-desktop.jpg?raw=true" width="900">

The pole ends at the neck yoke:
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6973984e0ebfccad58a70fcabdc29f34bf12bca5/evidence/1871-streets/T-3868/bridle_close-desktop.jpg?raw=true" width="900">

Sedgwick Street (since the lap onto dev it runs on T-3896's platted street):
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6973984e0ebfccad58a70fcabdc29f34bf12bca5/evidence/1871-streets/T-3868/sedgwick-desktop.jpg?raw=true" width="900">

## Follow-up reported 2026-12-02

The owner saw intermittent skin flashing through the rear rider’s jacket when moving behind the car. Tracked in T-3962.
