---
id: T-4143
title: The 1871 arrival on "State Street at Madison, looking north" faces a wall from under an awning: frame the view the photo frames
state: done
epic: TOWN
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-12
pr: 2841
claimed_by: claude 1871 walk fixes 12/11/2026, 7:31:10 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T12:34:24Z
claimed_run: null
claimed_at: 2026-12-11T13:31:23.234Z
decision: null
decision_answer: null
group: T-4142,T-4143,T-4146
---

The 1871 arrival on "State Street at Madison, looking north" faces a wall from under an awning: frame the view the photo frames.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

The default arrival is the first picture anyone sees of 1871. It lands under an awning facing across Madison. The top third of the frame is the flat olive underside of the awning and a diagonal cheek beam, with a building filling the rest. The awning underside has no fabric texture, and the cheek is a flat slab.

## Scenes

### 1. The arrival as it lands: awning underside and a cheek beam across the top third, a building front across Madison.

Camera: The default arrival: Go to › "State Street at Madison, looking north" (anchor sunday_state_street), exactly as it lands, e 862, n -536.

![The arrival as it lands: awning underside and a cheek beam across the top third, a building front across Madison.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/t0.jpg?raw=true)

**Acceptance:** Go to › "State Street at Madison, looking north", and the first arrival, land on the walk or the crossing looking north up State, with the street, the fronts and the traffic in view and no awning underside or frame in the shot. Before/after.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4144, T-4145, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2841](https://github.com/kevinrhaas/chicago/pull/2841), 2026-12-11)

The anchor sunday_state_street moved from e 862, n -540 (under the awnings on Madison's south walk, east of State) to the north-west corner of the crossing, e 828, n -512. It looks north up State (bearing 4, pitch 2): the west walk and its people, the roadway and horse-car tracks, both rows of fronts and the wires. I tried the south-west corner first, but the Madison Street cars stand across State there and fill the frame. Go to and The Last Sunday's State Street stop use this anchor. The Go to places, the lots' input hash and the ground reading were re-derived. Note: the bare scene spawn (e 900, n -534, used when nothing picks a start) is unchanged. It has no awning in shot, but it looks across Madison, not up State. The Free roam default is the Court House. Before left, after right:

**Before** (the arrival as the walkthrough found it):

![The arrival as it lands: awning underside and a cheek beam across the top third, a building front across Madison.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/t0.jpg?raw=true)

**After:**

![State and Madison](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4143_state_madison.jpg?raw=true)
