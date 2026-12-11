---
id: T-4141
title: 1871 downtown is nearly empty of people, horses and carriages on Sunday afternoon, and a walker strolls inside a moving train's clearance
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2847
claimed_by: claude 1871 walk fixes 12/11/2026, 7:32:11 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T19:52:38Z
claimed_run: null
claimed_at: 2026-12-11T13:32:13.002Z
decision: null
decision_answer: null
---

1871 downtown is nearly empty of people, horses and carriages on Sunday afternoon, and a walker strolls inside a moving train's clearance.

Found on Kevin's 1871 walkthrough of 2026-12-11. He asked for "a complete walkthrough of 1871 for as many streets as you can" and every place that "as an impartial observer looks off and not photographic correct or looks badly animated", filed as tickets with the pictures, nothing fixed yet. Seen on the dev preview (`/4d/dev/walk/?year=1871`), desktop, detail full, Apple M5 Max (Metal), 1600×900, fov 55. Positions are local metres (e east, n north); bearing 0° is north.

## What is wrong

The rulings make people, horses and carriages core on every device. At 16:00 on Sunday 8 October a fixed camera on State Street sees one or two people over four seconds; Dearborn, Randolph and Madison look the same. The crowd counter reads about 1003 far, 64 mid and 17 full actors. A Sunday is quieter than a weekday, but downtown still had churchgoers, strollers, hacks and horse cars. Separately, a walker follows the Fort Wayne freight track and the moving freight car passes through him.

## Scenes

### 1. State Street at 16:00, four seconds: one or two people in view, almost no vehicles.

Camera: Film, 4 s, fixed camera on State Street at e 835, n -440, height 2.2 m, bearing 0°, pitch -4°, 16:00 Sunday.

![State Street at 16:00, four seconds: one or two people in view, almost no vehicles.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/f_state_strip.jpg?raw=true)

### 2. Dearborn at Madison: nobody on the walks.

Camera: e 700, n -560, eye height, bearing 180°, Sunday 1871-10-08 16:00.

![Dearborn at Madison: nobody on the walks.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/dearborn_mad_180.jpg?raw=true)

### 3. Randolph: one figure in the whole street.

Camera: e 700, n -255, eye height, bearing 90°, Sunday 1871-10-08 16:00.

![Randolph: one figure in the whole street.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/randolph_90.jpg?raw=true)

### 4. Union Depot: a group of five men is seen once and is then gone.

Camera: Film, 4 s, fixed camera by the Union Depot at e -138, n -626, eye 1.7 m, bearing 17°.

![Union Depot: a group of five men is seen once and is then gone.](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/f_union_strip.jpg?raw=true)

### 5. Fort Wayne freight track: the walker keeps walking in the track clearance and the moving car overlaps him (frames 26 and 33).

Camera: Film, 4 s at 12 fps, camera following a walker beside the Pittsburgh, Fort Wayne & Chicago freight house, about e -79, n -788; frames 0, 6, 13, 20, 26, 33, 40, 47.

![Fort Wayne freight track: the walker keeps walking in the track clearance and the moving car overlaps him (frames 26 and 33).](https://github.com/kevinrhaas/chicago-evidence/blob/8e31c57460582e7631c6ea8b3a84ead7f6199bd7/evidence/walk-1871-2026-12-11/f_person_strip.jpg?raw=true)

**Acceptance:** at 16:00 on the scene's Sunday, a fixed camera on State, Clark, Randolph, Lake and Dearborn downtown sees a believable Sunday crowd: several people in every block face, with carriages, hacks and horse cars moving, without anyone popping in or out. No walker's path lies inside a railway track's clearance, and a person never overlaps a moving car or engine. Films before and after at the cameras below.

The rest of this walk's tickets: T-4136, T-4137, T-4138, T-4139, T-4140, T-4142, T-4143, T-4144, T-4145, T-4146, T-4147, T-4148, T-4149, T-4150.

## Done (PR [#2847](https://github.com/kevinrhaas/chicago/pull/2847), 2026-12-11)

- **People:** a Sunday street crowd on every 1871 street (`town-crowd-1871.js`): people walk 120-300 m stretches on the walks, door to door, by an hour table for a Sunday and a weekday, thickest downtown; light detail draws 0.6 of them, never none. At 16:00 every block face at the State, Dearborn, Randolph, Clark and Lake cameras has several people on every tier (State 97/93 full, 52/50 light).
- **Carriages:** hacks round the Court House square and by Randolph and Dearborn, and private carriages on the Sunday drive by Michigan Avenue, six on each round, drawn procedurally with a pair and a driver on the box; up to 6/4/3 built by tier, besides the horse cars.
- **Railways:** no stretch, day leg or stand lies within 2.6 m of a running track; a figure or crowd walker about to step into a moving car or engine waits for it to pass. Probe at the Fort Wayne freight house with the train passing: 0 people inside a car, 0 walking in clearance.
- Liberties `L-1871-street-crowd-4141`, `L-1871-hacks-4141`. Union Depot's "five men once, then gone" did not reproduce in either film.

State Street: ![State Street before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6c5ce40cbfbcc0bd0f7ccfa4eca267f305240275/evidence/walk-1871-fixes-2026-12-11/T-4141/state_before_after.jpg?raw=true)
Dearborn at Madison: ![Dearborn before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6c5ce40cbfbcc0bd0f7ccfa4eca267f305240275/evidence/walk-1871-fixes-2026-12-11/T-4141/dearborn_before_after.jpg?raw=true)
Randolph: ![Randolph before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6c5ce40cbfbcc0bd0f7ccfa4eca267f305240275/evidence/walk-1871-fixes-2026-12-11/T-4141/randolph_before_after.jpg?raw=true)
Clark: ![Clark before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6c5ce40cbfbcc0bd0f7ccfa4eca267f305240275/evidence/walk-1871-fixes-2026-12-11/T-4141/clark_before_after.jpg?raw=true)
Lake: ![Lake before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6c5ce40cbfbcc0bd0f7ccfa4eca267f305240275/evidence/walk-1871-fixes-2026-12-11/T-4141/lake_before_after.jpg?raw=true)
Union Depot: ![Union Depot before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6c5ce40cbfbcc0bd0f7ccfa4eca267f305240275/evidence/walk-1871-fixes-2026-12-11/T-4141/union_before_after.jpg?raw=true)
Fort Wayne freight house: ![Fort Wayne before/after](https://github.com/kevinrhaas/chicago-evidence/blob/6c5ce40cbfbcc0bd0f7ccfa4eca267f305240275/evidence/walk-1871-fixes-2026-12-11/T-4141/fortwayne_before_after.jpg?raw=true)
