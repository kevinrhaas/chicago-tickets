---
id: T-4534
title: 1871: Check for visible detail changes on a continuous walk from State and Madison to the river
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: 2026-12-25
pr: 3262
claimed_by: run 12/24/2026, 12:10:59 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T08:46:06Z
claimed_run: null
claimed_at: 2026-12-24T18:11:00.938Z
decision: null
decision_answer: null
---

1871: Check for visible detail changes on a continuous walk from State and Madison to the river.

**Acceptance**

- Record the populated published city continuously from State and Madison to the State Street bridge and back. Start on native Light at 390 × 780 and compare Full at 1280 × 800. Repeat through a warm detail switch. Include actual shop signs, people and vehicles in frame. Use the [T-4486 street circuit](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/T-4486/README.md) and [T-4488 fixed views](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/tiers-1871/README.md) as controls.
- Time-stamp any sign, façade, shadow, tree, horse or wheel that appears late, floats or changes abruptly. Check grade changes and moving traffic on a route where it actually runs. The original test found no driven round crossing the State bridge. Do not stage a fictitious crossing. Attach comparable clips, settings and a reproducible disposition for each finding. Reuse T-4315 and T-4323 for person-specific defects. T-4009 owns memory. Share the street poses with [T-4537](../T-4500-4749/T-4537-ultra-lighting-for-1871-and-1893-downtown-masonr.md) for masonry and window lighting. Keep the mobile check independent of Ultra.

[Citywide review](../evidence/1871-photo-review-2026-12-22/README.md)

## Completion (PR #3262)

Walked State and Madison to the State Street bridge's swing span and back on the published city: Light 390×780 out and back, Full 1280×800 out and back, and a warm switch (Light out, Full back). Seed 3654, 8 Oct 1871 at 16:00. Two kinds of pop were found on the still street, and both are fixed:

- Shop boards snapped between their blurred and sharp copies, 12 times across the walks. They now dissolve over 450 ms.
- Far telegraph poles jumped from one crossarm to five at about 60 m. Far poles now keep all five.

After the fixes, 23 flagged frames fell to 2, and both of those are a board mid-dissolve. Grade steps are eased by the walker. Nothing drives over the State bridge, so no crossing was staged. Carded-figure build waits go to T-4315 and T-4323, memory to T-4009, and the awning shading seam to T-4537. The findings table with timestamps, poses and dispositions is in docs/RESEARCH/T-4534/README.md. Clips and traces are in chicago-evidence evidence/T-4534/.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/643afc7611ecea6a034b3ff9eb1f4fa55bbefb6f/evidence/T-4534/chart.png?raw=true" width=400>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/643afc7611ecea6a034b3ff9eb1f4fa55bbefb6f/evidence/T-4534/board.png?raw=true" width=400>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/643afc7611ecea6a034b3ff9eb1f4fa55bbefb6f/evidence/T-4534/pole.png?raw=true" width=400>
