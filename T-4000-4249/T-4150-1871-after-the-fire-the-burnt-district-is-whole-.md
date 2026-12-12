---
id: T-4150
title: 1871 after the fire: the burnt district is whole black buildings with lit windows and pale blotches on the ground: make it the photographed field of standing walls and rubble
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-12
pr: 2855
claimed_by: claude 1871 walk fixes 12/11/2026, 9:54:24 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T09:38:14Z
claimed_run: null
claimed_at: 2026-12-11T15:54:26.002Z
decision: null
decision_answer: null
---

1871 after the fire: the burnt district is whole black buildings with lit windows and pale blotches on the ground: make it the photographed field of standing walls and rubble.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

The after-fire roam was built (Wednesday 11 October on a day clock, crowds coming and going through fronts). From the air at 10:00, though, most burnt blocks are whole black building volumes with their roofs and some lit windows. The ruins are flat black cut-out walls. Large pale blotchy discs lie on the burnt ground, and sightseers walk as on any day.

## Scenes

### 1. Over the burnt district at 10:00 on Wednesday, 60 m up: whole black volumes with roofs, rather than shells and rubble.

Camera: e 600, n -200, 60 m up, bearing 200°, pitch -18°, Wednesday 1871-10-11 10:00 (after-fire roam).

![Over the burnt district at 10:00 on Wednesday, 60 m up: whole black volumes with roofs, rather than shells and rubble.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/a_air_200.jpg?raw=true)

### 2. South Branch: pale blotchy discs on the burnt ground.

Camera: e 28, n -392, 8 m up, bearing 228°, pitch -25°, Wednesday 1871-10-11 10:00 (after-fire roam).

![South Branch: pale blotchy discs on the burnt ground.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/a_coal1air_228.jpg?raw=true)

### 3. State Street: one side of the street stands whole and black beside the other side's cut-out shells.

Camera: e 838, n -300, eye height, bearing 180°, Wednesday 1871-10-11 10:00 (after-fire roam).

![State Street: one side of the street stands whole and black beside the other side's cut-out shells.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/a_state_180.jpg?raw=true)

### 4. Toward the Court House: the Court House and the fronts along the street stand whole, roofed and black, and sightseers stroll as on any day.

Camera: e 586, n -440, eye height, bearing 0°, Wednesday 1871-10-11 10:00 (after-fire roam).

![Toward the Court House: the Court House and the fronts along the street stand whole, roofed and black, and sightseers stroll as on any day.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/a_court_0.jpg?raw=true)

**Acceptance:** from the air and from the street, the burnt district matches the post-fire photographs: roofless masonry shells and standing chimneys and walls with sky through the windows, brick and stone rubble piles, ash and charred timber, and frame districts burnt to the ground. No whole roofed black volume and no lit window remains in the burnt area. No pale disc artifacts lie on the ground. Before/after at the cameras below.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4145, T-4146, T-4147, T-4148, T-4149.

## Done (PR [#2855](https://github.com/kevinrhaas/chicago/pull/2855), 2026-12-11)

The after-fire roam alone (`engine.setAfter`, set and cleared by main.js; the fire night is unchanged) now draws the ruins from the LoC photographs of the days after (3b04890 Court House, 3b04876 Washington & LaSalle, 3b04887 Field & Leiter's):
- Named structures whose walls stood are roofless shells, cut in the shader, ragged between 0.6 and 1.0 of the eave, with sky through every opening. No lit window is left.
- Fewer blocks stand whole (1 in 8) and more walls are down (9 in 20). Kits with no wall parts, and far-tier ruins and landmarks, lose their roof or lid.
- The burnt ground is fine soot, ash and chips with no pale discs. Rubble is paler and higher, with charred beams.

The shares are reconstructed, in liberty L-1871-after-fire-ruins-4150. Left over: Smith & Nixon's Hall (a dressed landmark) keeps its brick tone and glass, though it is cut open. The sightseers' behaviour in scene 4 is unchanged here; the crowd is another group's.

Before on the left, after on the right:

![a_air_200](https://github.com/kevinrhaas/chicago-evidence/blob/ce4a821b628757b0272f9303d43f7bad34996692/evidence/walk-1871-fixes-2026-12-11/T-4150/T-4150_a_air_200_before_after.jpg?raw=true)
![a_coal1air_228](https://github.com/kevinrhaas/chicago-evidence/blob/ce4a821b628757b0272f9303d43f7bad34996692/evidence/walk-1871-fixes-2026-12-11/T-4150/T-4150_a_coal1air_228_before_after.jpg?raw=true)
![a_state_180](https://github.com/kevinrhaas/chicago-evidence/blob/ce4a821b628757b0272f9303d43f7bad34996692/evidence/walk-1871-fixes-2026-12-11/T-4150/T-4150_a_state_180_before_after.jpg?raw=true)
![a_court_0](https://github.com/kevinrhaas/chicago-evidence/blob/ce4a821b628757b0272f9303d43f7bad34996692/evidence/walk-1871-fixes-2026-12-11/T-4150/T-4150_a_court_0_before_after.jpg?raw=true)
