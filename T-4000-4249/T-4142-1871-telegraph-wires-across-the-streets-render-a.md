---
id: T-4142
title: 1871 telegraph wires across the streets render as thick black bars and beams: make them thin sagging wires that fade with distance
state: done
epic: RENDERING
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
claimed_at: 2026-12-11T13:31:23.233Z
decision: null
decision_answer: null
group: T-4142,T-4143,T-4146
---

1871 telegraph wires across the streets render as thick black bars and beams: make them thin sagging wires that fade with distance.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

Looking down a street, the wire spans that cross it merge into one solid dark beam, like a footbridge across every block. From the air they are thick black lines down every street centre. The fire-alarm wires radiating from the Court House are drawn the same way.

## Scenes

### 1. Lake Street: the wire spans read as a dark bridge across the street.

Camera: e 650, n -110, eye height, bearing 90°, Sunday 1871-10-08 16:00.

![Lake Street: the wire spans read as a dark bridge across the street.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/lake_st_90.jpg?raw=true)

### 2. Randolph: the same beam across the far block.

Camera: e 700, n -255, eye height, bearing 90°, Sunday 1871-10-08 16:00.

![Randolph: the same beam across the far block.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/randolph_90.jpg?raw=true)

### 3. Madison: wires as a solid bar.

Camera: e 760, n -537, eye height, bearing 90°, Sunday 1871-10-08 16:00.

![Madison: wires as a solid bar.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/madison_90.jpg?raw=true)

### 4. Downtown from 700 m: black lines along the street centres.

Camera: e 700, n -500, 700 m up, bearing 0°, pitch -89.9°, Sunday 1871-10-08 16:00.

![Downtown from 700 m: black lines along the street centres.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/top_dt_0.jpg?raw=true)

**Acceptance:** telegraph and fire-alarm wires are drawn sub-pixel thin with a visible sag, thin out and fade with distance instead of merging into a beam, and are not visible as lines from the air at 700 m. Before/after at the cameras below.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4143, T-4144, T-4145, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2841](https://github.com/kevinrhaas/chicago/pull/2841), 2026-12-11)

Each wire is now drawn as a real 6.5 mm wire. It is blended by the share of a pixel it covers at its distance, so it is a dark thread near the eye and thins to nothing farther off. It fades out between 110 and 240 m, so the far bundles no longer stack into a beam, and nothing shows from 700 m up. Spans sag 2.2 % of their length instead of 1.4 % (0.9 m in a 40 m span). The same applies to the Court House fire-alarm wires and the 1904 trolley wires. Liberty L-1871-wire-draw-4142. Before left, after right:

![Lake St](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4142_lake.jpg?raw=true)
![Randolph](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4142_randolph.jpg?raw=true)
![Madison](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4142_madison.jpg?raw=true)
![From 700 m](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4142_top.jpg?raw=true)
