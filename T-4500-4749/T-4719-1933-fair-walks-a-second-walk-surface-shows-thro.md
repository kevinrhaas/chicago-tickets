---
id: T-4719
title: 1933 fair walks: a second walk surface shows through the paving as you walk (owner iPad, dev, 2026-12-28)
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2026-12-28
pr: 3442
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T14:44:43Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

1933 fair walks: a second walk surface shows through the paving as you walk (owner iPad, dev, 2026-12-28).

**Acceptance:** walking the two places in the owner's pictures (Leif Eriksen Drive by Chrysler Motors; the Burlington locomotive walk), no second surface shows through the walk in any frame of a walking camera, on drawn pictures and not Node alone. Other ground pieces near the walks go to T-4720.

## Evidence (2026-12-28)
- Owner's iPad screenshots: evidence/T-4719/owner-ipad-leif-eriksen-1933.png, evidence/T-4719/owner-ipad-walk-loco-1933.png.
- Cause: two flat layers a centimetre apart are drawn in height order near the eye and in polygon-offset order from about 8 m on. The Greyhound lanes over Leif Eriksen Drive's tan band, and the Burlington apron over the walk, were pulled toward the eye less than the layer under them, so they showed only in a band at the walker's feet and the lower layer won beyond it.
- Fix, PR kevinrhaas/chicago#3442: fair-buses-1933.js gives the lanes their own material with LANE_DEPTH_OFFSET; rail-display-1933.js lays the apron at WALK_LIFT-0.01; fair-walks.js exports WALK_DEPTH_OFFSET. New tools/test_fair_walk_showthrough_t4719.mjs; the 1893 lighting test now reads the walks' offset from WALK_DEPTH_OFFSET.
- Node: lanes showing through Leif Eriksen 8229 → 0 m²; apron 49 → 0 m²; all fair-walk flips 728 → 679 m² (gate 700). 1933 phone memory unchanged.
- Pictures: build server runs 52292516081 (fix) and 52292570034 (dev before). Independent reviewer: the locomotive walk is clean tan in every frame, the apron still drawn: fixed. On Leif Eriksen the reviewer saw the grey lanes now drawn over the tan everywhere, ending in a hard diagonal edge near the viewer; my own look at the same frames is that this is the lanes' real edge, drawn steadily where the buses run, with no flicker frame to frame. The owner should judge whether the grey lane surface itself is right.

**Released 2026-12-28** (claim of run 12/28/2026, 5:39:12 AM CT): no reason given
