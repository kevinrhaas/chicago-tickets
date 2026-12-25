---
id: T-4637
title: 1933 checks and phone round 10: the red 1933 tests green and gated, Light under its triangle figure
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3286
claimed_by: run 12/24/2026, 10:25:32 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T04:25:32.805Z
decision: null
decision_answer: null
---

1933 checks and phone round 10: the red 1933 tests green and gated, Light under its triangle figure.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Owner ask (Kevin, 2026-12-25 04:07Z)

"Keel going" (keep going), after "Keep going" (2026-12-24 22:57Z) and "Keep at it and work 10 streams in parallel" (18:30Z), on the thread that has been filling out 1933 since 2026-12-18. Standing asks from that thread: the focus is the fairgrounds and the area around them; cars and round things must not look blocky; every solid surface has a texture; people, cars and boats are core on every device.

## Scope and acceptance

Stream 9 of ten in round 10 (streams 1 to 5 work the walkthrough audit's T-4623 and T-4624). The 1933 tests that are red on dev (fair districts, Nash, paving data) pass and run in the gate; the phone's Light tier is under its triangle figure at every measured stand; the 1933 phone-memory path has a committed test. The stream starts with its own short look on a phone and a desktop, takes the worst things first, and lists what it leaves with the reason. Nothing is added that a photograph on file contradicts. Before and after pictures, at least half at phone size, go in the completion note.

## Completion note (2026-12-25, PR #3286)

- Three checks that had been red on dev are repaired and now run in the gate: the paving data, the Nash tower clearances and the fair districts. Each pin was moved with the change that moved it named.
- A new check covers the phone path that lets the page's copy of the shapes go: 220 MB falls to 0 in a simulated upload, and 204 taps, 13 walks and the map still work.
- Far tiles are drawn without pieces smaller than half a pixel. A phone at the arrival draws 1,056,326 triangles, against 1,381,944 at the start of the round and 1,439,280 with the new work and no trim. All ten stands are under the 1,305,000 figure. A desktop at the arrival falls from 4.01 to 3.21 million.
- The view should look the same: at most 10 of 304,200 pixels change at any phone stand.
- The routes check found two walks blocked by this round's new terrace and pool. Both are rerouted, and all 301 routes pass.

![Arrival at the North Entrance, phone](https://github.com/kevinrhaas/chicago-evidence/blob/9a19ce55d6f0dff04f1f29c100aaf6e64c2b6ea7/evidence/T-4637/s1.jpg?raw=true)

![Avenue of Flags, phone](https://github.com/kevinrhaas/chicago-evidence/blob/9a19ce55d6f0dff04f1f29c100aaf6e64c2b6ea7/evidence/T-4637/s2.jpg?raw=true)

**Left, with the reason:** No real iPhone was measured: the counts come from a test renderer. Smaller number formats for the shapes and the Moulton house's 60 MB of surface pictures are left. The trim is one 1933-only line in a file every year shares.

Each picture is before on the left and after on the right.
