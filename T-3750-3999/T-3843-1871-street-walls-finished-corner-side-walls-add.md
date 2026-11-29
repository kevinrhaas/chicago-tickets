---
id: T-3843
title: 1871 street walls finished: corner side walls, added fronts in the furniture lay, legible signs on the phone, McVicker's headroom
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
closed: 2026-11-29
pr: 2463
claimed_by: run 11/28/2026, 9:09:59 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-29T06:36:21Z
claimed_run: null
claimed_at: 2026-11-28T15:10:00.267Z
decision: null
decision_answer: null
---

1871 street walls finished: corner side walls, added fronts in the furniture lay, legible signs on the phone, McVicker's headroom.

The owner, 2026-11-28, after the 1871 street PRs merged ("Each PR lists its small leftovers"): "Go ahead and fix those then".

Leftovers of T-3804 (PR 2436), the 1871 downtown street walls.

- Corner side walls round the stops are still stand-in kit walls: give the exposed side and party walls of corner and taller fronts real brick, windows where the period views show them, and returns of the front's cornice.
- The 95 fronts T-3804 added live only in data/context/1871/street_walls.json: feed them to tools/lay_1871_street_furniture.py so lamps, hydrants, boxes and goods keep clear of their doors and lie along them as along the rest.
- Directory signs (T-3803) are too small to read on the phone (390x780) at the stops: raise the near lettering's size or texel density on the light tier without breaking the wall-board rule (boards 0.155 m proud, in front of the trim).
- McVicker's stop reads 1.257M light triangles against the 1.305M ceiling: win back headroom (around 100k) without visible loss near the stop.

**Acceptance:** Each item done and shown before/after at its stop on desktop 1280x800 and phone 390x780; McVicker's light reading at or under 1.20M; gate green.

## Completion (PR 2463)

Corner side walls are finished as second fronts or brick party walls, the added fronts are fed to the furniture lay, the near signs are larger on the phone, and McVicker's light reading is 1.169M triangles (was 1.329M).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b454ac4bac8673a28ac1835762c4056e9e09481a/evidence/1871-streets/T-3843/T-3843-Corner-LakeClark-desktop.jpg?raw=true" width="900">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b454ac4bac8673a28ac1835762c4056e9e09481a/evidence/1871-streets/T-3843/T-3843-StJames-mobile.jpg?raw=true" width="600">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b454ac4bac8673a28ac1835762c4056e9e09481a/evidence/1871-streets/T-3843/T-3843-Corner-StateMadison-desktop.jpg?raw=true" width="900">
