---
id: T-4177
title: 1871 critic shots: a blank red box fills the gap downtown and the Court House view is swallowed by an awning
state: done
epic: TOWN
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-12
closed: 2026-12-13
pr: 2902
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-13T11:59:20Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Kevin asked (Dec 13) to lift the 1871 streets toward 8 of 10 on the critic's scale, and to start with this one.

The Dec 12 critic run (`tools/critic_shots.mjs --published --no-mask --viewport mobile`, 1871 stations) scored the streets 4.6. Two frames are broken outright:
- `downtown`: a blank, untextured red box fills the gap between facades.
- `sunday_court_house`: the camera sits under a dark awning that covers the top third of the frame, and the Court House reads flat and murky.

**Acceptance:** the red box is either the building it stands for, drawn as one, or gone; the Court House station frames the Court House from the street with no awning or wall over the lens (as T-4143 did for State and Madison). Both shown in fresh critic frames on the PR.
