---
id: T-4611
title: Shadows turn saturated blue on pale paving and near black on walls in 1893, 1933 and 1871
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3272
claimed_by: run 12/24/2026, 10:10:16 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T04:10:17.795Z
decision: null
decision_answer: null
---

Shadows turn saturated blue on pale paving and near black on walls in 1893, 1933 and 1871.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **93-06, 33-10:** shadows on pale paving render a saturated teal blue. At building bases and in alleys they read as water or a missing material.
- **71-02:** shaded walls turn deep navy or almost black, so half of every street loses its brick and stone. The Court House's north front, the corner blocks on LaSalle Street and the river warehouses all show it.
- All three years share the fault, so it is probably one lighting or ambient term and not three art problems.

## Scenes

### 1. 1893, beside the Music Hall: the shadow on the paving is bright blue with a hard edge

Camera: e 5150, n -11960, eye height, bearings 60°, 80°, 100°, 120°, pitch 8°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_x08_musichall.jpg?raw=true" width=840>

### 2. 1893, the passage beside the Casino: the shaded ground reads as water

Camera: e 5160, n -12140, eye height, bearings 60°, 80°, 100°, 120°, pitch 8°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_x09_casino.jpg?raw=true" width=840>

### 3. 1933, Avenue of Flags: blue shadows at the foot of every wall

Camera: e 1985, n -2330, eye height, bearings 180°, 90°, 270°, 0°, pitch 5°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1933_w02_avenue_flags_n.jpg?raw=true" width=840>

### 4. 1871, LaSalle and Randolph: the shaded side wall is near black

Camera: e 452, n -60, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_x_lasalle_tunnel.jpg?raw=true" width=840>

### 5. 1871, Court House square: shaded fronts go navy with black windows

Camera: e 586, n -399, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_d_court_house_front.jpg?raw=true" width=840>

### 6. 1871, river mouth: a warehouse wall is pure black

Camera: e 1600, n 60, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_c33_start_river_mouth.jpg?raw=true" width=840>

**Acceptance:** A shaded patch of paving reads as a darker tone of the same material, not blue. A shaded brick or stone wall keeps its texture and colour. Shown from these cameras before and after in all three years, by day and in the late afternoon; the phone view stays within its budgets.

The rest of this audit's tickets: T-4612, T-4613, T-4614, T-4615, T-4616, T-4617, T-4618, T-4619, T-4620, T-4621, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion (2026-12-24, PR 3272)

The blue was the fill light, not the materials. The sky's fill on an upward white card measured blue over red 4.2, bluer than any real daylight (the daylight scale ends near 2.8), so every shadow on pale paving drew teal and shaded walls in 1871 drew navy. The 1871, 1893 and 1933 scenes now draw that fill at the colour of 12,000 K daylight (blue over red 2.0) at the same brightness. The sky a visitor sees, the sun, the night and every surface colour are unchanged; 1812, 1835 and 1904 are untouched. The figure is a reconstruction, recorded as liberty L-skylight-colour-4611.

In each picture the left of a pair is before and the right is after, from the same camera on the same build.

**1893, 10:30** (Court of Honor plaza, the passage beside the Casino, the Electricity Building)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/065e55e936b64f60c022027a12724fc8dd2b418c/evidence/T-4611/1893_morning.jpg?raw=true" width=840>

**1933, 10:30** (Avenue of Flags, its south end, the Midway)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/065e55e936b64f60c022027a12724fc8dd2b418c/evidence/T-4611/1933_morning.jpg?raw=true" width=840>

**1871, 16:00** (La Salle Street tunnel, Court House, Tremont House, West Side)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/065e55e936b64f60c022027a12724fc8dd2b418c/evidence/T-4611/1871_1600.jpg?raw=true" width=840>

**Late afternoon, 17:15**: 1893, then 1933

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/065e55e936b64f60c022027a12724fc8dd2b418c/evidence/T-4611/1893_1715.jpg?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/065e55e936b64f60c022027a12724fc8dd2b418c/evidence/T-4611/1933_1715.jpg?raw=true" width=840>

**Phone, 390x780, light detail**: 1893, then 1871. Triangles and draw calls are the same before and after (1893: 1,288,699 and 104; 1871: 1,008,936 and 766).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/97ec1ab6341b74d548c6132b2bd9811fdc225670/evidence/T-4611/phone_1893.jpg?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/97ec1ab6341b74d548c6132b2bd9811fdc225670/evidence/T-4611/phone_1871.jpg?raw=true" width=840>

Still open, and carried by other tickets: a few 1871 walls stay near black in shade because their own textures are that dark (T-4626, T-4630). 1871 as a whole now reads warmer, most of all on its dirt streets, because that scene's sky supplies most of its light.
