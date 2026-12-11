---
id: T-4152
title: Riding over bridges: the horse car's Behind view under the Clark Street bridge, and the switching engine's stack through the State Street viaduct
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-11
closed: 2026-12-11
pr: 2857
claimed_by: run 12/11/2026, 2:14:58 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T22:52:09Z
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
- Added by Kevin the same afternoon: on a double-ended State St. car going back, the Behind view stood in front of the team ("you should be able to know which way the car is going"); and at North Water and Dearborn, "lamp posts in the middle of the train tracks ... and we run into them", and "small flickering of the border edge of the train". Acceptance: the Behind view follows the way the car or train goes and swings round smoothly at a line's end (a test); no lamp or pole on any track, refused by the laying's check; the flicker's cause found and fixed with a test.

## Done (2026-12-11), PR 2857

- **Behind view over bridges.** The chase eye hung from the terrain under the car (the river bed, -3 m) and dropped under the Clark St bridge deck. Seats now give the car's own height; a street car's view stays under the lowest truss strut. Horse cars and rails now run on the bridge decks (they were 4 cm under the planks).
- **Which way it goes.** Seats give the travel direction: a double-ended horse car on its back leg, or a train backing, is followed from behind the way it moves, swinging round smoothly at the line's end (test_transit_ride.mjs).
- **State St viaduct.** Crest raised 7.75 to 8.8 m; the underside now clears the 4.46 m stack by about 0.4 m. test_viaduct_walk_1871.mjs checks every train way under a viaduct. The engine running tender-first is deliberate: it shuttles on its spur.
- **Lamps and poles off every track.** The furniture laying reads the switching engines' tracks too, steps a corner lamp back along its walk or leaves it out, and refuses any lamp or pole on a track (also in the gate). 6 fewer gas lamps and 17 fewer poles citywide.
- **Train edge flicker.** The tender's tank top lay in one plane with its side walls' tops, so the two surfaces fought along each rim. The top now sits between the walls; test_trains_1871.mjs checks that no car has two surfaces in one plane facing up.

**Clark St bridge, Behind view: before / after**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/clark-bridge-behind-1-desktop-before.jpg?raw=true" width="440"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/clark-bridge-behind-1-desktop-after.jpg?raw=true" width="440">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/clark-bridge-behind-2-desktop-before.jpg?raw=true" width="440"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/clark-bridge-behind-2-desktop-after.jpg?raw=true" width="440">

**State St car going back: before (your screenshot) / after**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/state-car-going-back-behind-kevin-before.jpg?raw=true" width="440"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/state-car-going-back-behind-desktop-after.jpg?raw=true" width="440">

**State St viaduct over the switching engine: before / after**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/viaduct-under-deck-desktop-before.jpg?raw=true" width="440"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/viaduct-under-deck-desktop-after.jpg?raw=true" width="440">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/viaduct-on-deck-desktop-before.jpg?raw=true" width="440"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/viaduct-on-deck-desktop-after.jpg?raw=true" width="440">

**Lamps on the North Water St track, from above: before / after**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/lamps-on-tracks-before-after.png?raw=true" width="700">

**Tender rim, before (your screenshot: the light dashed line along the tank's rim).** A still can't show a flicker gone; the new test fails on the old shape and passes now.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f6b2ac3d4a7acd985722b5fb726ebeae42a8e526/evidence/T-4152-ride-views-bridges/kevin-tender-rim-flicker-before.jpg?raw=true" width="700">
