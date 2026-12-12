---
id: T-4140
title: 1871 grass where cinders, quays and streets belong, and a lush spring green in a drought October: dry the city's grass and take it off working ground
state: done
epic: FLORA
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2854
claimed_by: claude 1871 walk fixes 12/11/2026, 9:54:00 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T03:06:28Z
claimed_run: null
claimed_at: 2026-12-11T15:54:22.311Z
decision: null
decision_answer: null
---

1871 grass where cinders, quays and streets belong, and a lush spring green in a drought October: dry the city's grass and take it off working ground.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

T-4117 made the weather a dry summer before the fire, but the ground still looks like May: bright green lawns and trees everywhere. Grass also grows where the rulings say it must not: on working ground, between the quays and buildings, under tracks and over the residential grid north of the river.

## Scenes

### 1. Go to › "residential streets north of the river": open grassland with a rail track laid on the grass; no streets or houses.

Camera: e -772, n 1062, eye height, bearing 90°, Sunday 1871-10-08 16:00.

![Go to › "residential streets north of the river": open grassland with a rail track laid on the grass; no streets or houses.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/north_res_90.jpg?raw=true)

### 2. Old City Cemetery: a track runs over the cemetery grass with no roadway.

Camera: e 470, n 2870, eye height, bearing 186°, Sunday 1871-10-08 16:00.

![Old City Cemetery: a track runs over the cemetery grass with no roadway.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/cemetery_186.jpg?raw=true)

### 3. North Chicago Rolling Mill: grass around a heavy works.

Camera: e -960, n 2095, eye height, bearing 271°, Sunday 1871-10-08 16:00.

![North Chicago Rolling Mill: grass around a heavy works.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/rolling_mill_271.jpg?raw=true)

### 4. Chapin & Foss lumber yard: a grass field in the working yard.

Camera: e -46, n -1094, eye height, bearing 28°, Sunday 1871-10-08 16:00.

![Chapin & Foss lumber yard: a grass field in the working yard.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/lumber1_28.jpg?raw=true)

### 5. Great Central Depot: grass strip in front of the depot, with odd tan box walls.

Camera: e 1130, n -125, eye height, bearing 85°, Sunday 1871-10-08 16:00.

![Great Central Depot: grass strip in front of the depot, with odd tan box walls.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/great_central_85.jpg?raw=true)

### 6. Washington Square: bright spring green in October 1871.

Camera: e 616, n 1400, eye height, bearing 3°, Sunday 1871-10-08 16:00.

![Washington Square: bright spring green in October 1871.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/wash_sq_3.jpg?raw=true)

### 7. Union Park: the same.

Camera: e -2087, n -279, eye height, bearing 271°, Sunday 1871-10-08 16:00.

![Union Park: the same.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/union_park_271.jpg?raw=true)

**Acceptance:** 1871 grass and leaves read as early October after a dry summer: browned, thin and dusty grass, trees beginning to turn, with the green kept to watered gardens and parks. No grass on yards, quays, docks, tracks or works ground. The "residential streets north of the river" place shows streets and houses. No track runs over grass without a roadbed. Before/after at the cameras below.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4141, T-4142, T-4143, T-4144, T-4145, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2854](https://github.com/kevinrhaas/chicago/pull/2854), 2026-12-11)

- **Drought:** a dated drought spell (drought-1871, 7 July to 31 October, at full strength from 29 September) drives a new season uniform. On those days, in 1871 only:
  - Open ground, the sward and the city's grass go to straw, hay and dust with bare patches.
  - Prairie plants go to straw.
  - Leaves dull and turn earlier (0.76 on 8 October).
- **Parks stay greener:** park grass is marked watered and rasterised into a terrain mask, so the parks and Court House Square's new lawn keep a duller green.
- **Worked ground:** each works and gas works now stands in cinders, and each lumber yard in bark, sawdust and earth (the derived ground works_yards_1871). Streets cross them as lanes, and yards stop at the top of a river bank. The Great Central Depot's fill runs to Michigan Avenue.
- **North residential place:** "residential streets north of the river" now opens on Superior Street between Clark and Dearborn (E 630 N 987, facing east).
- **Not done:** the North Chicago horse railway's track still crosses the west side of the old City Cemetery's graves. Clearing them needs the cemetery model rebuilt, and its web derivative's KTX2 encoder runs only on Linux. Rerouting the road east ran it through the LaSalle Street school. This is recorded in L-1871-dry-grass-4140.
- **Trees:** they change only modestly.

Before (left) / after (right), Sunday 8 Oct 1871, 16:00, eye height:

![north residential, as given](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_north_res.jpg?raw=true)
![north residential, new stand on Superior Street](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_north_res_anchor.jpg?raw=true)
![old City Cemetery (track not fixed)](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_cemetery.jpg?raw=true)
![North Chicago Rolling Mill](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_rolling_mill.jpg?raw=true)
![lumber yard](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_lumber1.jpg?raw=true)
![Great Central Depot](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_great_central.jpg?raw=true)
![Washington Square (watered, kept greener)](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_wash_sq.jpg?raw=true)
![Union Park](https://github.com/kevinrhaas/chicago-evidence/blob/d546d812f03aa6afff95c8c68e4d07bc6c2dc324/evidence/walk-1871-fixes-2026-12-11/T-4140/sbs_union_park.jpg?raw=true)
