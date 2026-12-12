---
id: T-4155
title: 1871 IC rail yard and ball-ground approach flicker: ground pieces laid doubled at one height
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-12
pr: 2863
claimed_by: run 12/11/2026, 3:06:11 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-12T08:22:10Z
claimed_run: null
claimed_at: 2026-12-11T21:06:12.172Z
decision: null
decision_answer: null
---

1871 IC rail yard and ball-ground approach flicker: ground pieces laid doubled at one height.

Kevin, 2026-12-11, dev 1871, about 173 ft up near Lake Street and Michigan Avenue looking SSE: "some pixley flickering on the rail area on the left and a square area on the right", "when you walk or fly".

**Acceptance:** no drawn ground in 1871 or 1904 is laid twice at one height (the cause of depth flicker), no ground is lost doing it, and a gate step holds both.

## Done (PR #2863)
Cause: drawn ground polygons overlapping in one depth-writing draw at one height (yard ways' cinders over the breakwater fill and depot grounds; the ball ground's approach road over the depot grounds; 145 pairs citywide in 1871, 5 in 1904). groundSoup now cuts each lower polygon round the solid ones laid over it; the stock-yard outline generator no longer folds at corners. Gate step `tools/test_ground_overlaps.mjs`: 0 m² laid twice in 1871 and 1904.

Before / after from Kevin's viewpoint. Bottom row: ground tinted blue additively, brighter = laid twice.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4b0f2b9b6406a91c7843f35c278e6cbda9b330d2/evidence/T-4155-1871-ic-yard-flicker/desk.png?raw=true" width="900">

Phone, 390×780:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4b0f2b9b6406a91c7843f35c278e6cbda9b330d2/evidence/T-4155-1871-ic-yard-flicker/phone.png?raw=true" width="640">

