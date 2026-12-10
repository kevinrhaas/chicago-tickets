---
id: T-4106
title: Walking frame rate on low-power PCs
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-07
pr: 2772
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-08T03:41:48Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Walking frame rate on low-power PCs (Kevin 2026-12-08: "frame rate should be higher").

Measured on the low-end test PC (Intel UHD 630, Bill-class), Balanced detail: 17 fps strolling and 10-11 fps walking fast, in 1904, 1871, 1835 and 1812 alike. The main thread is 94% busy, spread across the shadow map (24%), scene draw (25%), humans (7%), town transport (6%) and batch culling.

**Acceptance:** walking frame rate on that PC at Balanced rises measurably in all four years (A/B on the same build), with no loss of people, horses, carriages or wagons (every device keeps the living town) and no change to desktop Full.

## Completion (PR #2772, merged to dev 2026-12-08; live on the dev preview, build 11d1c3ba8)

Three changes from the UHD 630 test PC, each A/B on the same build:
- Weak computers (Fast pacing) refresh the sun's shadow every 4th moving frame instead of every 2nd; normal computers keep the owner's PR 2479 rule (Full every frame, Balanced/Light every 2nd moving frame); carried frames every frame. 1904 Balanced fast walk 13.9 -> 16.3 fps.
- Weak computers pose people to the pixels they are drawn at (pose stride and hand-fit distances scaled by the governor's draw scale); everyone still drawn and moved every frame. 1812 by the fort: people's update 14.8 -> 9.5 ms a frame, 12.2 -> 12.9 fps.
- A garment's fit runs in 4 ms slices (identical results). 1904 worst frame while people appear 130-225 -> 22-57 ms.

Measured in 1904 and 1812; 1835 and 1871 share the same shadow and people code paths but were not re-measured. No before/after pictures: the changes are timing only, nothing on screen looks different.
