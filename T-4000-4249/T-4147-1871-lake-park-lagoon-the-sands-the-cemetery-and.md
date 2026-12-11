---
id: T-4147
title: 1871 Lake Park lagoon, the Sands, the cemetery and close-up trees read as computer graphics: mirror water, creased sand, box tombstones and flat leaf cards
state: done
epic: GROUND
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2848
claimed_by: claude 1871 walk fixes 12/11/2026, 9:54:20 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T23:32:11Z
claimed_run: null
claimed_at: 2026-12-11T15:54:22.230Z
decision: null
decision_answer: null
---

1871 Lake Park lagoon, the Sands, the cemetery and close-up trees read as computer graphics: mirror water, creased sand, box tombstones and flat leaf cards.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

Lake Park itself was ruled "as photographed" (board fence, 172 trees), but some surfaces near it, and elsewhere, give the scene away. The lagoon is a mirror with a ruled straight edge. The Sands show sharp dark crease lines. The old City Cemetery's stones are plain untextured boxes and slabs. St James's church is blocky with flat black window holes. Tree foliage seen close or from the air is flat, hard-edged leaf cards.

## Scenes

### 1. Lake Park: the lagoon is a glass sheet with a ruled straight edge.

Camera: e 1250, n -900, 25 m up, bearing 200°, pitch -15°, Sunday 1871-10-08 16:00.

![Lake Park: the lagoon is a glass sheet with a ruled straight edge.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/lake_park_air_200.jpg?raw=true)

### 2. The Sands: sharp dark creases and seams in the sand.

Camera: e 1438, n 838, eye height, bearing 18°, Sunday 1871-10-08 16:00.

![The Sands: sharp dark creases and seams in the sand.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/sands_18.jpg?raw=true)

### 3. Old City Cemetery: tombstones are untextured boxes.

Camera: e 470, n 2870, eye height, bearing 186°, Sunday 1871-10-08 16:00.

![Old City Cemetery: tombstones are untextured boxes.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/cemetery_186.jpg?raw=true)

### 4. St James's church: blocky with flat black window holes.

Camera: e 1409, n -4656, eye height, bearing 316°, Sunday 1871-10-08 16:00.

![St James's church: blocky with flat black window holes.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/prairie_ave_316.jpg?raw=true)

### 5. West Side from the air: trees as flat hard-edged leaf cards.

Camera: e -1500, n -600, 20 m up, bearing 90°, pitch -10°, Sunday 1871-10-08 16:00.

![West Side from the air: trees as flat hard-edged leaf cards.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/west_air_90.jpg?raw=true)

**Acceptance:** the lagoon's water has ripple and murk and a natural shore; the Sands have no seam or crease lines; the cemetery's stones are carved and weathered markers of the period's shapes; St James has tracery and glazing; trees read as foliage masses close up and from the air. Before/after at the cameras below.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4145, T-4146, T-4148, T-4149, T-4150.

## Done (PR [#2848](https://github.com/kevinrhaas/chicago/pull/2848), 2026-12-11)

- **Lagoon** (`lagoon-1871.js`, lagoon only): murky, silt-brown water that reflects less of the sky, a moving ripple, a silty shelf and a wandering strip of bared mud along the bank. The made land's shore stone also reaches a height that varies along the shore, on every 1871 ground. Liberty: L-1871-lagoon-water-4147.
- **Sands**: the working ground is laid on the terrain's own triangle lines, so no dark creases show.
- **Cemetery**: the 96 headstones are tablets, obelisks, box tombs and table tombs in NPS Preservation Brief 48's period shapes, lettered and weathered. The head-boards are shaped boards. Liberty: L-old-city-cemetery-markers-4147.
  - Its web derivative waits on the branch's content build (KTX2 can't be encoded on the Mac).
- **St James and every context church**: traceried, glazed lancets and louvred belfries in place of black slots. Liberty: L-church-lights-4147.
- **Trees, all years** (`leaf-soft.js`): edge-on cards fade out, sprays are shaded toward the twig, and leaf rims are antialiased with multisampling.

Before is on the left in each pair.

![lagoon](https://github.com/kevinrhaas/chicago-evidence/blob/1ba0ff13ed18fd9c64aa0df028e1b98c0f4245f2/evidence/walk-1871-fixes-2026-12-11/T-4147/lake.jpg?raw=true)
![sands](https://github.com/kevinrhaas/chicago-evidence/blob/1ba0ff13ed18fd9c64aa0df028e1b98c0f4245f2/evidence/walk-1871-fixes-2026-12-11/T-4147/sands.jpg?raw=true)
![cemetery](https://github.com/kevinrhaas/chicago-evidence/blob/1ba0ff13ed18fd9c64aa0df028e1b98c0f4245f2/evidence/walk-1871-fixes-2026-12-11/T-4147/cemetery.jpg?raw=true)
![cemetery close](https://github.com/kevinrhaas/chicago-evidence/blob/1ba0ff13ed18fd9c64aa0df028e1b98c0f4245f2/evidence/walk-1871-fixes-2026-12-11/T-4147/cemetery-close.jpg?raw=true)
![st james](https://github.com/kevinrhaas/chicago-evidence/blob/1ba0ff13ed18fd9c64aa0df028e1b98c0f4245f2/evidence/walk-1871-fixes-2026-12-11/T-4147/st-james.jpg?raw=true)
![west side air](https://github.com/kevinrhaas/chicago-evidence/blob/1ba0ff13ed18fd9c64aa0df028e1b98c0f4245f2/evidence/walk-1871-fixes-2026-12-11/T-4147/west-side-air.jpg?raw=true)
![1904 trees](https://github.com/kevinrhaas/chicago-evidence/blob/1ba0ff13ed18fd9c64aa0df028e1b98c0f4245f2/evidence/walk-1871-fixes-2026-12-11/T-4147/1904-trees-air.jpg?raw=true)
