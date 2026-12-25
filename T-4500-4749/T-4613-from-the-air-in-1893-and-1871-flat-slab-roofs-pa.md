---
id: T-4613
title: From the air in 1893 and 1871: flat slab roofs, palm-like trees, heavy haze and a patterned lake
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3278
claimed_by: run 12/24/2026, 11:37:05 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T05:37:07.248Z
decision: null
decision_answer: null
---

From the air in 1893 and 1871: flat slab roofs, palm-like trees, heavy haze and a patterned lake.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **71-06:** 1871 roofs seen from the air are flat slabs, many in bright crimson, and street trees read as palms. The haze is heavy and the clouds vanish.
- **71-11:** the lake shows a regular checker ripple pattern from the air, and straight-edged darker patches off Lake Park and the North Side.
- **93-13:** young trees are thin low-detail saplings that read as palms from above, each with a brown smudge under the trunk. 1893 roofs are flat grey or orange slabs.
- The 1933 haze (33-09) is being changed in PR 3258 and is not part of this ticket.

## Scenes

### 1. 1871 over the Court House: crimson slab roofs under grey haze

Camera: e 600, n -700, 220 m up, bearings 0°, 45°, 315°, 90°, pitch -25°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_a01_air_centre.jpg?raw=true" width=840>

### 2. 1871 over the lake front: patterned water with straight-edged patches

Camera: e 1500, n -500, 200 m up, bearings 270°, 300°, 240°, 330°, pitch -22°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_a05_air_lake.jpg?raw=true" width=840>

### 3. 1893, north end: slab roofs and palm-like trees

Camera: e 4215, n -10560, 140 m up, bearings 0°, 90°, 180°, 270°, pitch -40°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_x01_air_57th.jpg?raw=true" width=840>

### 4. 1893, Court of Honor from the air

Camera: e 4480, n -12045, 170 m up, bearings 60°, 90°, 120°, 150°, pitch -22°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_x02_air_court.jpg?raw=true" width=840>

**Acceptance:** From 150 to 250 m up, roofs show their material (tar and gravel, shingle, tin, skylights) in period colours, trees read as broadleaf crowns, clouds stay in the sky and the far city fades without a grey wall. The lake has no repeating pattern or straight-edged patches. Same cameras before and after.

The rest of this audit's tickets: T-4611, T-4612, T-4614, T-4615, T-4616, T-4617, T-4618, T-4619, T-4620, T-4621, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion (2026-12-25, PR 3278)

From 150 to 250 m over 1871 the far city now fades into a pale haze that meets the sky and the clouds stay in view. The tin roofs of the business district are dull red, brown and green instead of bright crimson. The lake has no repeating checker. The 1871 street trees and the 1893 fair's young trees read as leafy crowns from above.

The red and green roof paints follow National Park Service Preservation Brief 4, which says tin roofs "were kept well-painted, usually red" and names a green as an alternative; it names no Chicago building. The shares of each paint, the brown, the soot, the haze's behaviour from the air, the wave pattern and the tree layers are ours and are recorded as four liberties.

In each picture the left of a pair is before and the right is after, from the same camera. Seen on dev 0eddacc with the branch (086db53) laid over it, Apple M5 Max (Metal), 1600×900, detail full. The "before" of the two level views was taken on the branch before the haze change; every other "before" is the unmodified dev build.

**1871, level view north from 220 m: haze and clouds**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/03_1871_level_view_north_haze_and_clouds.jpg?raw=true" width=840>

**1871, the business district from 220 m** (the ticket's first camera)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/01_1871_business_district_north_220m.jpg?raw=true" width=840>

**1871, east to the lake** (roofs, lake pattern, haze)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/02_1871_east_to_the_lake_220m.jpg?raw=true" width=840>

**1871, roofs and street trees close**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/05_1871_roofs_and_street_trees_close.jpg?raw=true" width=840>

**1871, level view south**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/04_1871_level_view_south_haze_and_clouds.jpg?raw=true" width=840>

**1871, from over the lake at 200 m** (the ticket's second camera)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/06_1871_from_over_the_lake_200m.jpg?raw=true" width=840>

**1893, the state buildings from 140 m** (the ticket's third camera)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/07_1893_state_buildings_140m.jpg?raw=true" width=840>

**1893, young trees close**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/08_1893_young_trees_close.jpg?raw=true" width=840>

**1893, the Court of Honor from 170 m**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f4293917e154908d0eaa7d61a124d06bdf29daf0/evidence/T-4613/09_1893_court_of_honor_170m.jpg?raw=true" width=840>

Checked as well: 1871 at 22:30 from the air (the haze change is off at night), both years from the walk, and a phone-size view of 1871 at light detail. `tools/check.sh` and the smoke could not run on this Mac; CI on the pull request is the proof.

Left open:

- Roofs do not yet show skylights (none is recorded for any building), and the 1893 state buildings' plain grey and orange roofs are unchanged.
- The basin inside the Lake Park breakwater still shows a straight-edged paler patch; that water belongs to T-4630.
- Trees about 600 m away and beyond are fuller but still ragged, and phones keep their far crowns as they were.
- 1933 is not changed, as the ticket says.
