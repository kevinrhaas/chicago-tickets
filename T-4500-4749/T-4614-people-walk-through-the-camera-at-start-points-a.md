---
id: T-4614
title: People walk through the camera at start points and stops, and fade in as checkerboard figures
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3276
claimed_by: run 12/24/2026, 10:10:10 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T09:19:44Z
claimed_run: null
claimed_at: 2026-12-25T04:10:11.901Z
decision: null
decision_answer: null
---

People walk through the camera at start points and stops, and fade in as checkerboard figures.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **93-08, 71-05:** the crowd walks straight through the camera. The Grand Basin starting point puts heads against the lens, and most 1871 and 1933 stops begin the same way.
- **93-04, 71-13:** people fade in as checkerboard ghost figures at mid-distance, in every 1893 crowd and now and then in 1871.
- **93-09:** crowd clones stand side by side: identical men in bowlers, near-identical women in white blouses and boaters.
- **93-10:** close up, several women have a bulging, muscular back and shoulders under the blouse, and a few figures stand with arms held out.
- Possible overlap: T-4293 (prepare a person before the camera arrives), T-4320 (anticipate other people), T-3553 (clothing). Whoever takes this should check those first and narrow it to what they leave open.

## Scenes

### 1. 1893 start point at the Grand Basin: heads against the lens

Camera: e 4800, n -11902, eye height, bearings 90°, 180°, 270°, 0°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_a_spawn.jpg?raw=true" width=840>

### 2. 1893 Midway: clones side by side, and bulging backs under blouses

Camera: e 4100, n -11100, eye height, bearings 270°, 0°, 180°, 90°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_m01_midway_e.jpg?raw=true" width=840>

### 3. 1933 Avenue of Flags: figures walk through the camera

Camera: e 1985, n -2330, eye height, bearings 180°, 90°, 270°, 0°, pitch 5°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1933_w02_avenue_flags_n.jpg?raw=true" width=840>

### 4. 1871 Tremont House start: walkers fill the view

Camera: e 699, n -106, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_c29_start_tremont_house.jpg?raw=true" width=840>

**Acceptance:** Nobody passes through the camera: walkers steer round the visitor and no start point opens with a head in the lens. Figures appear whole, never as a checkerboard. Two identical figures do not stand side by side. Shown at these four spots, with a ten-second clip at the Grand Basin start.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4615, T-4616, T-4617, T-4618, T-4619, T-4620, T-4621, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion (PR #3276, 2026-12-25)

**Done, in review until PR #3276 merges.** (1) Passers-by plan their way round the visitor at arm's length (1.5 m, was a brush past at 0.82 m), and on arriving at a start point, a jaunt stop or a Go to, anyone not yet seen within 1.5 m is set aside before the first frame, so no start opens with a head in the lens. (2) At the 1893 fair nobody stands half-dissolved any more: people fade fully out or in over 0.6 s, and the fade is a pattern-free grain that changes every frame instead of a checkerboard. (3) The fair's deal no longer puts two people of the same build and dress within 4 m of each other or beside their own companion (103 such pairs of 1,021 before, none now).

Measured at the Grand Basin start: nearest people on arrival 0.87 and 1.2 m before, 1.52 m after; over ten seconds standing still nobody came nearer than 1.44 m.

Each board: before (dev) on top, after below, the four bearings across.

**1. 1893 Grand Basin start**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/b1.png?raw=true" width="840">

Ten seconds there, after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/c1.gif?raw=true" width="640">

**2. 1893 Midway** (the checkerboard figures at mid-distance are gone)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/m1.png?raw=true" width="840">

Before, then after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/mb.png?raw=true" width="415"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/ma.png?raw=true" width="415">

**3. 1933 Avenue of Flags**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/f1.png?raw=true" width="840">

**4. 1871 Tremont House**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/t1.png?raw=true" width="840">

**On a phone** (Grand Basin, then Tremont House)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/p1.png?raw=true" width="415"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/7bae6b442c4c97f625afed4a5cd538cd4445388d/evidence/T-4614/p2.png?raw=true" width="415">

Left over, not done here: the bulging backs and arms held out in audit note 93-10 belong with the clothing work under T-3553. The fair still shows only its whole figures inside 14 to 23 m, so a person crossing that ring fades over 0.6 s. At the Avenue of Flags and the Tremont House nobody stood near enough in these shots for the pictures to differ; the rule there is held by tools/test_walker_bodies.mjs.
