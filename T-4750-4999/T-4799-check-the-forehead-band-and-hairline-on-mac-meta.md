---
id: T-4799
title: Check the forehead band and hairline on Mac Metal and finish remaining defects
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-4722
opened: 2026-12-29
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Check the forehead band and hairline on Mac Metal and finish remaining defects.

Piece 2 of 2 of T-4722. Chicago people and weather held the parent while separating the local renderer change from independent hardware review. The parent retains the original evidence and acceptance criteria. The implementation is grouped with T-4724.

**Acceptance**

Keep the original T-4722 acceptance in full. Compare Isabella in all three lights and John in daylight on the review stage and Mac Metal. No dotted row or pale band may remain. Resolve any residual defects before closing.

## Progress note, 2027-01-02

Mac Metal pictures of dev (https://github.com/kevinrhaas/chicago-evidence/tree/012fd8c2b931374a927708447c0ccd1e865be945/evidence/unreal-2026-12-26/faces-4799-4801) showed John's sideburn with a pale dotted row and single pale pixels in Isabella's strands. The page behind the canvas was showing through at every strand's edge, because the strand's alpha was stored in the canvas. Fixed in https://github.com/kevinrhaas/chicago/pull/3592: 452 see-through pixels on John and 3,492 on Isabella, now 0.

Before (left) and after (right), John's sideburn above and Isabella's brow below:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/8e4f08bc45845212669575bb140915fbe06a7365/evidence/T-4799/aa.png?raw=true" width="840">

Still open: repeat the Mac pictures once the fix is on dev. The pale band under John's hat brim is not skin colour. It is the part of the brow that the hat's shadow misses, and no more time is being spent on shadows.

**Released 2027-01-02** (claim of Finish street realism 1/2/2027, 7:05:43 AM CT): fix is in PR 3592; the Mac pictures repeat once it is on dev
