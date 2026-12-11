---
id: T-4152
title: Riding over bridges: the horse car's Behind view under the Clark Street bridge, and the switching engine's stack through the State Street viaduct
state: claimed
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-11
closed: null
pr: null
claimed_by: run 12/11/2026, 2:14:58 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-11T20:14:59.893Z
decision: null
decision_answer: null
---

Kevin, 2026-12-11, on dev 1871 (?interiors=1): "on a horse car on behind view and we crossed a bridge and it got weird, if there are elevation changes like that on the rail lines please deal with them" (N. Clark St. car, near Clark and South Water streets, over the Clark Street bridge; screenshot: the eye down among the piers under the deck). And at North State and North Water streets: "i saw this smokestack just penerate the walkway as i came over it and it was going backwards? i suppose they did that?"

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Aboard a horse car, an omnibus or a train (transit-ride.js), the view from behind hangs from the deck or street the car runs on, never the ground under it (the river under a bridge), and on a street car stays under the strut between a swing bridge's trusses; a test with a car on a deck over water.
- Every train way and switching run that passes under a viaduct clears its underside with the tallest stack and a margin (test_viaduct_walk_1871.mjs); the State Street viaduct raised to clear the North Water Street engine (L-1871-state-viaduct-3869 updated).
- The switching engine running tender-first: checked, deliberate (it shuttles back and forth on its spur), answered to Kevin.
- Before/after pictures on the Clark Street bridge and at the viaduct, inline in the PR and the close.
