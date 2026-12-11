---
id: T-4149
title: During the 1871 Great Fire people idle and walk calmly, buildings stand whole and lit behind the front, and nobody reaches the Sands: make the crowd flee and the burnt fronts fall
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2850
claimed_by: claude 1871 walk fixes 12/11/2026, 9:54:16 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T22:11:00Z
claimed_run: null
claimed_at: 2026-12-11T15:54:22.497Z
decision: null
decision_answer: null
---

During the 1871 Great Fire people idle and walk calmly, buildings stand whole and lit behind the front, and nobody reaches the Sands: make the crowd flee and the burnt fronts fall.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

The rulings say burnt buildings collapse in pieces, and each jaunt stop shows what its words say at its hour. In the free fire roam, though, people stand about or stroll past burning buildings. Crosby's Opera House at 03:00 is a solid black front with people idling in front of it. Field & Leiter is intact with lit windows at 05:30. At 10:00 on Monday morning the Sands, where thousands sheltered, are empty. St Paul's at 23:15 has bare or burnt trees while the church and street are untouched. One woman by the Sherman House has an orange blob for a head.

## Scenes

### 1. Crosby's Opera House, 03:00: an intact black front, with people standing in front of it and one man running.

Camera: e 770, n -400, eye height, bearing 0°, 1871-10-09 03:00 (fire roam).

![Crosby's Opera House, 03:00: an intact black front, with people standing in front of it and one man running.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_crosbys_0.jpg?raw=true)

### 2. Sherman House, 02:10: a calm crowd; the woman in front has an orange blob head.

Camera: e 560, n -284, eye height, bearing 343°, 1871-10-09 02:10 (fire roam).

![Sherman House, 02:10: a calm crowd; the woman in front has an orange blob head.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_sherman_343.jpg?raw=true)

### 3. Field & Leiter, 05:30: whole, with lit windows (check this against the model's burn time).

Camera: e 832, n -402, eye height, bearing 39°, 1871-10-09 05:30 (fire roam).

![Field & Leiter, 05:30: whole, with lit windows (check this against the model's burn time).](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_fieldleiter_38.jpg?raw=true)

### 4. The Sands, Monday 10:00: no refugees.

Camera: e 1438, n 838, eye height, bearing 18°, 1871-10-09 10:00 (fire roam).

![The Sands, Monday 10:00: no refugees.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_sands_18.jpg?raw=true)

### 5. St Paul's, 23:15: burnt trees beside an untouched church.

Camera: e -266, n -1560, eye height, bearing 40°, 1871-10-08 23:15 (fire roam).

![St Paul's, 23:15: burnt trees beside an untouched church.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_stpauls_40.jpg?raw=true)

### 6. Ogden house, 14:00: burnt ground as black blobs.

Camera: e 616, n 1400, eye height, bearing 3°, 1871-10-09 14:00 (fire roam).

![Ogden house, 14:00: burnt ground as black blobs.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/x_ogden_3.jpg?raw=true)

**Acceptance:** in the fire roam, people near the fire front hurry away from it carrying bundles, with wagons and carts loaded, and nobody idles beside a burning building. A building whose burning_by time has passed shows as a smoking ruin with fallen pieces, not a whole black or lit volume. The Sands, the lake shore and Lincoln Park fill with refugees from about 03:00 on Monday. Trees burn with their buildings. Every person's head is a head. Before/after at these stops and times.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4145, T-4146, T-4147, T-4148, T-4150.

## Done (PR [#2850](https://github.com/kevinrhaas/chicago/pull/2850), 2026-12-11)

In the fire roam:
- **People flee.** A jaunt stop's people, where the fire is on their street, watch about 5 s and then hurry off along the street away from it, in at a front. The street's fleeing groups play beside them. Townspeople whose home or work the fire reaches within 2 h leave their everyday round, without any drawn figure popping.
- **Refugees.** The Sands, the beach and Lincoln Park fill with refugees, holding bundles and beds, from about 03:00 Monday. The Sands crowd is at the water's edge from 07:00 to 13:00 (Tree, Andreas v2 p.744).
- **Broken shells.** Named stone shells past their catch are broken off and roofless, with fallen stone at their feet. Reopening the roam no longer shows St Paul's whole.
- **Trees** within 14 m of a named building burn with it.
- **Heads.** Staged figures in a cook's or maid's body wear an 1871 townsperson's dress, so the orange-blob head cloth is gone.
- **Paperwork.** Liberty L-1871-fire-refuges-4149; test `tools/test_fire_refuges.mjs`.

Field & Leiter at 05:30 is correct per its burning_by 08:00. Ogden at 14:00 is in the authored spared radius.

Before (left) and after (right):

![Crosby's 03:00](https://github.com/kevinrhaas/chicago-evidence/blob/e02b18a0ebf82c9f68678fe0e148b3e5e914af51/evidence/walk-1871-fixes-2026-12-11/T-4149/crosbys_0.jpg?raw=true)
![Sherman 02:10](https://github.com/kevinrhaas/chicago-evidence/blob/e02b18a0ebf82c9f68678fe0e148b3e5e914af51/evidence/walk-1871-fixes-2026-12-11/T-4149/sherman_343.jpg?raw=true)
![Field & Leiter 05:30](https://github.com/kevinrhaas/chicago-evidence/blob/e02b18a0ebf82c9f68678fe0e148b3e5e914af51/evidence/walk-1871-fixes-2026-12-11/T-4149/fieldleiter_38.jpg?raw=true)
![The Sands 10:00](https://github.com/kevinrhaas/chicago-evidence/blob/e02b18a0ebf82c9f68678fe0e148b3e5e914af51/evidence/walk-1871-fixes-2026-12-11/T-4149/sands_18.jpg?raw=true)
![St Paul's 23:15](https://github.com/kevinrhaas/chicago-evidence/blob/e02b18a0ebf82c9f68678fe0e148b3e5e914af51/evidence/walk-1871-fixes-2026-12-11/T-4149/stpauls_40.jpg?raw=true)
![Ogden 14:00](https://github.com/kevinrhaas/chicago-evidence/blob/e02b18a0ebf82c9f68678fe0e148b3e5e914af51/evidence/walk-1871-fixes-2026-12-11/T-4149/ogden_3.jpg?raw=true)
