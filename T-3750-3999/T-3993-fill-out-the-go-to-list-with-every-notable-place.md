---
id: T-3993
title: Fill out the Go to list with every notable place in each year
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-04
pr: 2661
claimed_by: run 12/4/2026, 12:33:48 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-04T08:22:46Z
claimed_run: null
claimed_at: 2026-12-04T06:33:49.387Z
decision: null
decision_answer: null
---

Fill out the Go to list with every notable place in each year.

Kevin, 2026-12-04: "I want to make sure that we have all of the notable stops in the go to list, like the [tunnel] entrances, and other general ones like the docks north of the River, the train station, etc" ("runner" was a typo for tunnel).

Audit (Home > Go to lists viewpoints, corners, the scene's structure records, people, firms and photo views):
- 1812, 1835 and 1904: every jaunt stop and every notable record is already a row (fort, houses, bridges, piers, lighthouse, wharves' stores, the 16th Street station, the monument).
- 1871 (and the After the fire roam, same scene) misses everything drawn by layers rather than structure records: the river tunnels' entrances and Washington Street's foot-passage stairs, the Lake Tunnel shaft and the crib, the swing bridges, the docks on both banks and the lumber slips, the piers and breakwater, the Michigan Southern, Union and Kinzie Street depots and the freight houses, the parks, and the skyline landmarks (churches, mills, works, stock yards).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- A generated per-scene places file lists each of those as a Go to row with a short name, kind line and glyph, under the Places filter and All.
- Every row's stand is on dry modelled ground or a deck, outside every building footprint (structure records, the 1871 city's lots, landmark footprints), facing the place; a gate step re-derives the file and refuses a stand in a wall or the water.
- Go to (walk, fly and instantly) arrives at a tunnel entrance, a depot, the north-bank docks and a bridge outside buildings, desktop and phone, with before/after pictures.

## Completion (PR #2661)

Go to now lists 100 more places in 1871 and Sinai Temple in 1904. They appear under Places and All, each with its own icon:
- Every tunnel entrance: both ends of LaSalle Street and Washington Street, Washington Street's two foot-passage stairs, and the Lake Tunnel shaft.
- The depots and freight houses.
- The docks on each bank, including "Docks north of the river" at Cass and Water Streets.
- All 22 swing bridges.
- The lumber slips, piers, parks, churches, mills and works.

Every stand is on dry ground or a deck, clear of every footprint. A building is seen from across its street. A gate step re-derives the list and refuses any stand that is in a wall or in the water.

The water crib is not a row. It lies beyond the ground Go to can route over, so you reach it from the Lake Tunnel shaft, by the cage and the ride out.

Checked in the published app on desktop and phone:
- All 100 places resolve, and every arrival lands outside.
- A walked ride and a flown ride both arrive.
- No page errors.

Before and after, searching "tunnel":

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b893f358e2207d7c3ff051b6d7de2cbf214bd1c7/goto-places-T-3993/goto-tunnel-before-after.jpg?raw=true" width="900">

After, searching "dock" and "station":

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b893f358e2207d7c3ff051b6d7de2cbf214bd1c7/goto-places-T-3993/goto-docks-stations-after.jpg?raw=true" width="900">

Arrivals:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b893f358e2207d7c3ff051b6d7de2cbf214bd1c7/goto-places-T-3993/goto-arrivals-after.jpg?raw=true" width="900">

Phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b893f358e2207d7c3ff051b6d7de2cbf214bd1c7/goto-places-T-3993/goto-phone-after.jpg?raw=true" width="500">
