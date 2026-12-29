---
id: T-4722
title: People H11 follow-up: pale dotted line along Isabella's hairline and a light band across the forehead
state: split
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2026-12-29
pr: null
claimed_by: Chicago people and weather 2026-12-29T20:32:06.289Z
blocked_on: null
needs_bake: false
closed_at: 2026-12-29T20:45:57.314Z
claimed_run: null
claimed_at: 2026-12-29T20:32:06.289Z
decision: null
decision_answer: null
---

People H11 follow-up: pale dotted line along Isabella's hairline and a light band across the forehead.

Split out of T-4297 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Seen in every independent review from round 10 to 13 (skin/isabella-daylight, -overcast, -lamplight; hair/*) and confirmed real in the Mac check of 12/27 on Metal 1x, 2x and software drawing.
The light diagonal forehead band was first seen on John in daylight (round 9, skin/john-daylight) and is still listed in rounds 12-13.
Tried: #3393 made the cap edge one colour (Node edge p90 0.451 -> 0.147), #3411 (round 12) and #3433's CAP_EDGE bias (round 13); none changed the drawn pictures, so the Node measure does not match the scene.

**Acceptance:** in the review shots skin/isabella-* (all three lights) and skin/john-daylight, and on a Mac Metal render, no dotted hairline row and no pale band across the forehead.
