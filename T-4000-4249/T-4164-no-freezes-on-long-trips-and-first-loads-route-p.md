---
id: T-4164
title: No freezes on long trips and first loads: route planning off the frame, weak-PC 1871 load stalls, jaunt starts and 1812 group set-offs
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-12
pr: 2885
claimed_by: run 12/12/2026, 10:05:45 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T04:58:26Z
claimed_run: null
claimed_at: 2026-12-12T16:05:46.070Z
decision: null
decision_answer: null
---

No freezes on long trips and first loads: route planning off the frame, weak-PC 1871 load stalls, jaunt starts and 1812 group set-offs.

Filed on the owner's word, 2026-12-12 (thread "List unfinished leftovers from past work"): "Ok yes please file all these tickets you have in the doc put them in queue and start working them in parallel". Each item below was named as left undone by an earlier PR or ticket. The codes match the list [Leftovers from past work](https://claude.ai/artifact/S7eugtfigqrQd6rYgyThQi).

## Items

- **F2** Route-planning freezes on long trips: 1871 Go to 1 to 3.4 s, 1812 ~3 km walks 2.4 to 2.8 s, far Follow 1.5 to 2.8 s (source: PRs 2545, 2585, 2490)
- **F3** Weak-PC 1871 load: one 3.5 to 3.9 s stall, storefront stalls 1.8 to 2.5 s, first-frame shader links 2 to 3.5 s; first 1835/1812 jaunt on a fresh browser ~5 s (source: PRs 2839, 2490)
- **F6** Jaunt route window: one hitch when a jaunt starts; phone walks over ~1.9 km are flown, not walked (source: PR 2285)
- **F7** 1812 groups setting off together plan in one frame: a 0.7 to 1.0 s hitch about once a minute (source: PR 2227)

## Notes

Measure on the Bill-class PC recipe (UHD 630, the 32-bit browser check) before and after. Route planning sliced across frames or moved to a worker; a phone jaunt walk over ~1.9 km is walked, not flown.

Re-check each item on today's dev before starting, and drop any a later PR already did (say so here). Items with a source above: read that PR's or ticket's own words first.

**Acceptance:** every item above is done on dev and visible, with before and after pictures rendered in the PR body and in this ticket's completion note; or, where one truly cannot be done (no source found, a spend not approved), this ticket says why, item by item. One review round, then ship: anything still left is listed here, not filed as a new ticket (owner, 2026-11-15).

## Completion (PR #2885)

- **F2 done.** Go to, Follow and jaunt legs are planned off the frame in 20 ms slices; "Finding the way to …" shows meanwhile. 1812 Lee's place to the fort: 7.8 s freeze on dev, 0.05 s now; 1871 Go to on a phone 1.3 s to 0.22 s. On the UHD 630 PC: Lake Park 1.34 s on dev, 0.37–0.51 s now; Bridgeport walks worst 0.19–0.30 s.
- **F6 done.** Walks longer than one planned stretch (1.9 km phone, 2.9 km computer) go on foot in stages instead of flying. The 1812 first jaunt went from 1.32 s to 0.46–0.72 s; what is left there is tree planting, not routes.
- **F7 not reproduced on dev** (8 clock jumps of 40 s, worst task 0.15 s). Townspeople's long ways are found off the frame anyway.
- **F3 done in part.** The 0.9 s confidence read and 0.2 s street registration are gone from the 1871 first frame. The "8–10 min load" on the UHD 630 PC came from the test's own launch flags; with normal flags dev is ready in 220–290 s, this branch 216–275 s, and T-4107's shader link width 2 stays (204 s mean against 232 s with it off). The lost graphics were D3D's shader compiler running out of stack on the after-fire broken-tops cut (PR 2855): fire night and the after-fire roam both lost the picture on dev; both are clean on the PC now (fire night 3 of 3, roam 2 of 2).

Longest stall, dev and this change:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a97d31f6b5572ea5a80577cacf5dca2e732d20d7/evidence/T-4164/stalls.png?raw=true" width="640">

1871 phone, a 4.7 km walk: flown on dev, walked in stages now:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a97d31f6b5572ea5a80577cacf5dca2e732d20d7/evidence/T-4164/walk.png?raw=true" width="360">

After-fire roam, dev (left) and this change (right), the same broken tops:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a97d31f6b5572ea5a80577cacf5dca2e732d20d7/evidence/T-4164/ruins-dev.png?raw=true" width="420"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a97d31f6b5572ea5a80577cacf5dca2e732d20d7/evidence/T-4164/ruins.png?raw=true" width="420">

**Left (no tickets):** on the UHD 630 PC, starting the fire night and opening the after-fire roam each still freeze for 33–37 s while their shaders compile (the same on dev); 1812's first jaunt keeps a 0.46–0.72 s tree-planting task; the first walk after an 1871 boot can wait several seconds while the town is still loading (not a freeze).
