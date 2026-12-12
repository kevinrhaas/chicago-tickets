---
id: T-4148
title: The 1871 Great Fire is flat flame cards and round smoke discs, and from the air at 2:30 it is a scatter of small fires: make the fire read as the photographs and accounts describe
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2846
claimed_by: claude 1871 walk fixes 12/11/2026, 7:31:58 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T00:13:10Z
claimed_run: null
claimed_at: 2026-12-11T13:32:11.203Z
decision: null
decision_answer: null
---

The 1871 Great Fire is flat flame cards and round smoke discs, and from the air at 2:30 it is a scatter of small fires: make the fire read as the photographs and accounts describe.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

The fire ticket ("fire front, flames, smoke, glow, char and ash") is done, and the Court House stop's floating flames were fixed. Walking the free fire roam at the times below, though, the flames are flat billboard cards stuck on walls and roofs, and the smoke is round, soft-edged discs. At 02:30, over the Court House, the South Side shows scattered small flames, not the solid sheet of fire the accounts describe. Times are the ones I chose in the fire roam, not the jaunt stops' own.

## Scenes

### 1. Tribune building, 04:30: two flat flame cards on a wall.

Camera: e 683, n -498, eye height, bearing 141°, 1871-10-09 04:30 (fire roam).

![Tribune building, 04:30: two flat flame cards on a wall.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_tribune_140.jpg?raw=true)

### 2. Over the Court House at 02:30, 120 m up: scattered small flames and round smoke discs.

Camera: e 580, n -408, 120 m up, bearing 317°, pitch -15°, 1871-10-09 02:30 (fire roam).

![Over the Court House at 02:30, 120 m up: scattered small flames and round smoke discs.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_air_316.jpg?raw=true)

### 3. Parmelee's stables, 00:30: flame cards.

Camera: e 213, n -950, eye height, bearing 142°, 1871-10-09 00:30 (fire roam).

![Parmelee's stables, 00:30: flame cards.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_parmelee_141.jpg?raw=true)

### 4. O'Leary barn, 21:45: flame cards.

Camera: e -311, n -1962, eye height, bearing 347°, 1871-10-08 21:45 (fire roam).

![O'Leary barn, 21:45: flame cards.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_barn_347.jpg?raw=true)

### 5. Water works, 03:30: smoke as round blurred discs.

Camera: e 1090, n 1100, eye height, bearing 53°, 1871-10-09 03:30 (fire roam).

![Water works, 03:30: smoke as round blurred discs.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_waterworks_53.jpg?raw=true)

**Acceptance:** flames are volumetric or layered so that no flat card edge shows from any side; they rise from windows, roofs and the gaps between buildings and light their surroundings. Smoke is a continuous dense column that leans with the south-west wind, not discs. From the air at 01:30–03:00 the burning district reads as a continuous fire front with burnt ground behind it. Before/after at these stops and times.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4145, T-4146, T-4147, T-4149, T-4150.

## Done (PR [#2846](https://github.com/kevinrhaas/chicago/pull/2846), 2026-12-11)

Flames are now two or three crossed, offset sheets, each its own fire (two on Light). Their feet are rounded and their edges fade before the card ends, so no card edge shows from any side. Near the eye they cast an orange wash on the wall behind. Frame buildings also burn at their corners, in the gaps between buildings. From the air the flame budget goes to the blocks alight further off, drawn on their biggest buildings.

Smoke is one leaning column per fire: a ribbon with billows rising through it, dark off the flames and lit orange from below, leaning north-east on the south-west gale. The round puffs stay only over fires within about 45-165 m. Burnt lots are soot-black with embers. Lots still burning get a bed of fire seen from the air, so the burning blocks join up into one front with black ground behind it.

The fire map's timing is unchanged, so the jaunt stops still show what their words say. Liberty: L-1871-fire-look-4148.

On acceptance: the layered flames and the leaning columns are met. From the air at 01:30-03:00 the front is far denser and joined by the burning ground. At 120 m it still reads as dense clumps of flame more than one unbroken sheet.

Before on the left, after on the right:

![Tribune 04:30](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/x_tribune_140.jpg?raw=true)
![Court House 120 m up 02:30](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/x_air_316.jpg?raw=true)
![Parmelee's stables 00:30](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/x_parmelee_141.jpg?raw=true)
![O'Leary barn 21:45](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/x_barn_347.jpg?raw=true)
![Water works 03:30](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/x_waterworks_53.jpg?raw=true)
![Court House 120 m up 01:30](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/x_air0130_316.jpg?raw=true)
![Court House 120 m up 03:00](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/x_air0300_316.jpg?raw=true)
![Court House 400 m up 02:30](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/ov_air_316.jpg?raw=true)
![Phone, Light, 390x780, after](https://github.com/kevinrhaas/chicago-evidence/blob/046d61d2e8e66d721ba9121abec43ccc84acd92b/evidence/walk-1871-fixes-2026-12-11/T-4148/phone_light_390x780_after.jpg?raw=true)
