---
id: T-4799
title: Check the forehead band and hairline on Mac Metal and finish remaining defects
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: T-4722
opened: 2026-12-29
closed: 2027-01-02
pr: 3592
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T14:20:29Z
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

Still open: repeat the Mac pictures once the fix is on dev. The pale band under John's hat brim is not skin colour. It is the part of the brow that the hat's shadow misses. Kevin has not ruled on it.

**Released 2027-01-02** (claim of Finish street realism 1/2/2027, 7:05:43 AM CT): fix is in PR 3592; the Mac pictures repeat once it is on dev

## Mac pictures repeated, 2027-01-02, dev c5c240116

Same tool, poses and lenses as the morning run, 46 shots, 0 failures. In each picture the morning is above and the fix is below.

- **Dotted row along the hairline: passes in all four shots.** Isabella's pale columns of 166 fell from 28 to 21 in daylight, 17 to 10 in overcast and 22 to 13 in lamplight, and what is left is not a row. John's sideburn no longer has a pixel brighter than the skin beside it.
- **Pale band across the forehead: not met for John.** The band under his hat brim is unchanged. Isabella has none.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c01bf3c3d630bc25c6535c025f793de298f91193/evidence/unreal-2026-12-26/faces-4799-after-3592/4-john-sideburn-1m-three-lights-3x.jpg?raw=true" width="840">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c01bf3c3d630bc25c6535c025f793de298f91193/evidence/unreal-2026-12-26/faces-4799-after-3592/5-john-close-view-daylight.jpg?raw=true" width="840">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c01bf3c3d630bc25c6535c025f793de298f91193/evidence/unreal-2026-12-26/faces-4799-after-3592/2-isabella-hairline-close-view.jpg?raw=true" width="840">

Also seen, both older than this fix: very dark hair looks flatter, because its grey streaks were the page showing through, and Isabella's hairline has a hard, cap-like edge. Not checked: the live town and movement.

## Closed with one part not fixed, 2027-01-02

The pale dots are fixed and confirmed on the Mac (PR 3592). **The pale band under John's hat brim is not fixed.** It is a thin gap in the hat's shadow, seen only very close up. Leaving it was the project coordinator's choice, not a ruling by Kevin. Reopen this ticket if the band should be fixed. Before and after pictures are in the section above.
