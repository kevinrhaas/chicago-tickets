---
id: T-4138
title: 1871 dirt streets and rail yards read as modern grey asphalt with car-tyre ruts: make them packed earth, mud and cinders
state: done
epic: GROUND
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2844
claimed_by: claude 1871 walk fixes 12/11/2026, 7:31:25 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T22:19:34Z
claimed_run: null
claimed_at: 2026-12-11T13:31:41.770Z
decision: null
decision_answer: null
group: T-4138,T-4137
---

1871 dirt streets and rail yards read as modern grey asphalt with car-tyre ruts: make them packed earth, mud and cinders.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

The standing brief says "dirt or cobble streets with plank walks, never grey brick". The Nicholson block on State, Clark, Randolph and Washington reads correctly. Dearborn, LaSalle, Van Buren and the yards read as a smooth grey road surface with soft, paired ruts like car tyres, and the yards look like a car park.

## Scenes

### 1. Dearborn at Madison, looking north: grey asphalt-like carriageway with soft, paired, car-like ruts.

Camera: e 700, n -560, eye height, bearing 0°, Sunday 1871-10-08 16:00.

![Dearborn at Madison, looking north: grey asphalt-like carriageway with soft, paired, car-like ruts.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/dearborn_mad_0.jpg?raw=true)

### 2. LaSalle at Washington: the same grey surface.

Camera: e 449, n -470, eye height, bearing 0°, Sunday 1871-10-08 16:00.

![LaSalle at Washington: the same grey surface.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/lasalle_wash_0.jpg?raw=true)

### 3. Van Buren: grey road with curved tyre-like ruts.

Camera: e 700, n -1100, eye height, bearing 90°, Sunday 1871-10-08 16:00.

![Van Buren: grey road with curved tyre-like ruts.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/vanburen_90.jpg?raw=true)

### 4. Chicago & North-Western yard: the ground is fresh grey asphalt.

Camera: e 122, n 136, eye height, bearing 228°, Sunday 1871-10-08 16:00.

![Chicago & North-Western yard: the ground is fresh grey asphalt.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/coal_nw_228.jpg?raw=true)

### 5. North-Western freight house: the yard is a dark gravel car park.

Camera: e 160, n 118, eye height, bearing 83°, Sunday 1871-10-08 16:00.

![North-Western freight house: the yard is a dark gravel car park.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/nw_freight_83.jpg?raw=true)

### 6. Great Central Depot at Michigan and Lake: grey ground as smooth as a car park.

Camera: e 1130, n -125, eye height, bearing 85°, Sunday 1871-10-08 16:00.

![Great Central Depot at Michigan and Lake: grey ground as smooth as a car park.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/great_central_85.jpg?raw=true)

**Acceptance:** no 1871 street or yard at street level reads as asphalt. Dirt streets are brown or ochre packed earth, dusty in a dry October, with hoof-churned centres, horse droppings and narrow iron-tyre ruts; yards are cinders and ballast in black-brown with ties, spilled coal and puddle stains. Nicholson block and stone-flag surfaces are unchanged. Before/after at the cameras below.

The rest of this walk's tickets: T-4136, T-4137, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4145, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2844](https://github.com/kevinrhaas/chicago/pull/2844), 2026-12-11)

1871 dirt streets are now ochre packed earth: dusty, with hoof-churned centres, droppings, dried puddle stains and narrow iron-tyre grooves on a 1.52 m track instead of a broad car-tyre pair (`street-surfaces-1871.js`). Cinder yards are black-brown with ballast, spilled coal, puddle stains and stray ties (the 1871 grounds shader in `landmarks.js`). Nicholson block and stone flags are unchanged (the Clark pair). Liberty L-1871-street-dirt-4138.

Before (left) and after (right), at the ticket's cameras:

![dearborn](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4138/dearborn.jpg?raw=true)

![lasalle](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4138/lasalle.jpg?raw=true)

![vanburen](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4138/vanburen.jpg?raw=true)

![nw_coal](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4138/nw_coal.jpg?raw=true)

![nw_freight](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4138/nw_freight.jpg?raw=true)

![great_central](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4138/great_central.jpg?raw=true)

![clark](https://github.com/kevinrhaas/chicago-evidence/blob/bff5001f90083f86496f470e5b783d111f4925ed/evidence/walk-1871-fixes-2026-12-11/T-4138/clark.jpg?raw=true)
