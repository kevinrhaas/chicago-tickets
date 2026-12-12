---
id: T-4146
title: The 1871 4-4-0 runs without smoke from its stack while a detached grey blob hangs in the sky above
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
claimed_at: 2026-12-11T13:31:23.234Z
decision: null
decision_answer: null
group: T-4142,T-4143,T-4146
---

The 1871 4-4-0 runs without smoke from its stack while a detached grey blob hangs in the sky above.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

PR 2801 built the period 4-4-0 with every wheel turning, and the rods and wheels do move. Running on the Illinois Central trestle, though, the stack gives no plume. A separate grey smoke blob floats high above the train and does not follow it.

## Scenes

### 1. Trip cbq-in-133 on the Illinois Central trestle, four seconds beside the engine: no plume from the stack, and a detached blob in the sky.

Camera: Film, 4 s, camera riding beside the engine of trip cbq-in-133 on the Illinois Central trestle, about e 1296, n -857.

![Trip cbq-in-133 on the Illinois Central trestle, four seconds beside the engine: no plume from the stack, and a detached blob in the sky.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/f_train_strip.jpg?raw=true)

**Acceptance:** a running engine trails a plume from its stack that starts at the stack, streams back with the train's speed and the wind and thins out, with no smoke detached from the engine. Film before/after beside the engine.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4141, T-4142, T-4143, T-4144, T-4145, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2841](https://github.com/kevinrhaas/chicago/pull/2841), 2026-12-11)

The exhaust is now a continuous column instead of one puff thrown high per beat:
- 16 puffs a second, laid along the stack's path through each frame.
- Each keeps 85 % of the engine's velocity and loses it to drag, then rises slowly, widening and thinning over 4 to 6 s.
- The beats thicken the column, and their sounds are unchanged.

Puffs are aged against the frame's end, and an engine's first frame near the eye lays none, so no stray puff is left hanging. Wood-burners smoke thicker and wider. Liberty L-1871-engine-plume-4146; test_trains_1871 passes.

Film beside cbq-in-133 on the IC trestle, 4 s at 12 fps, before left, after right; frames 0, 6, 13, 20, 26, 33, 40, 47:

![Trestle film](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4146_trestle_film.jpg?raw=true)

Videos: [before](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4146_trestle_before.mp4?raw=true) · [after](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4146_trestle_after.mp4?raw=true). Wood-burner (mc-out-127) after: ![](https://github.com/kevinrhaas/chicago-evidence/blob/e1ce5e77371f0b965e78e7ecb53f5192a801dc48/evidence/walk-1871-fixes-2026-12-11/T-4142/t4146_wood_burner_after_strip.jpg?raw=true)
