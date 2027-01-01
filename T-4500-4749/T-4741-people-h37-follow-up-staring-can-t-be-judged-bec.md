---
id: T-4741
title: People H37 follow-up: staring can't be judged because the State Street camera sits inside a building
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2027-01-01
pr: 3546
claimed_by: run 1/1/2027, 7:32:06 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-01T15:46:38Z
claimed_run: null
claimed_at: 2027-01-01T13:32:07.645Z
decision: null
decision_answer: null
---

People H37 follow-up: staring can't be judged because the State Street camera sits inside a building.

Split out of T-4322 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Round 11 review saw two walkers looking at the camera; rounds 12-13 could not judge because the state-street-passing-1871 camera sits inside a building.
#3406 cut glances at the visitor from 35% to 6% in Node only.

**Acceptance:** the state-street-passing-1871 camera is moved to the street, and its frames show no walker holding a stare at the camera.

**[PR 3546](https://github.com/kevinrhaas/chicago/pull/3546) verification**

The observer and camera now use the mapped west sidewalk north of Madison. The old easting of 821.3 was inside a shop. At 826.5 east and −502 north the wall is 3.45 m away, with the next 30 m clear of storefronts. The change is confined to the review tools.

[Before and ten new frames](../evidence/T-4741/) · [Gaze samples](../evidence/T-4741/gaze-4741.json)

10 frames, 0 shot failures. October 1 at 3:30 PM, Full, 960 × 600, seed 3654. The camera follows the sidewalk with a 30° lens. Six walking figures contributed 20 half-second samples in the horizontal field of view within 18 m, before occlusion. The single glance to the visitor at frame 02 ended by frame 03. The separate group test passed all 44 checks. Some remote figure assets failed to load on localhost and some name labels overlap. Use this sequence for camera and gaze review only.
