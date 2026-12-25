---
id: T-4619
title: 1893 Midway rides and shows: the Ferris Wheel car, the Ice Railway, Buffalo Bill's arena, the balloon park and the empty lots
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3291
claimed_by: run 12/25/2026, 3:41:12 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T09:41:13.657Z
decision: null
decision_answer: null
---

1893 Midway rides and shows: the Ferris Wheel car, the Ice Railway, Buffalo Bill's arena, the balloon park and the empty lots.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **93-66:** the Ferris Wheel ride works, but the car has no interior: a gold-speckled post crosses the view and there are no seats, windows or fellow riders.
- **93-65:** the Ice Railway shelter has brick texture on its roof and posts, the track is a flat blue ramp, and a rider's hat pokes out of the lawn. PR 3242 adds trestle bracing; check what is left.
- **93-68:** Buffalo Bill's Wild West arena is empty: no riders, audience or camp.
- **93-67:** wide empty lawns sit behind board fences on both sides of the Midway.
- **93-70, 93-72:** at the Cottage Grove cable terminal the TICKETS sign wraps round the corner of each booth; the captive balloon's ground is an empty lawn with a pole and a shed.

## Scenes

### 1. Riding the Ferris Wheel: a speckled post across the view and no car interior

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_fr_ferris_ride.jpg?raw=true" width=840>

### 2. Ice Railway: brick-textured roof, flat blue track

Camera: e 3144, n -11168, eye height, bearings 180°, 90°, 270°, 0°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_m16_ice_railway.jpg?raw=true" width=840>

### 3. Buffalo Bill's arena: empty stands and ring

Camera: e 4055, n -11762, eye height, bearings 0°, 90°, 180°, 270°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s14_wildwest.jpg?raw=true" width=840>

### 4. Balloon park: a pole and a shed on a lawn

Camera: e 2923, n -11069, eye height, bearings 0°, 90°, 180°, 270°, pitch 15°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_m14_balloon.jpg?raw=true" width=840>

### 5. Cottage Grove cable terminal: TICKETS wraps round the booth corners

Camera: e 2565, n -11130, eye height, bearings 0°, 90°, 180°, 270°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_m19_cottage_cable.jpg?raw=true" width=840>

**Acceptance:** A Ferris Wheel car has its seats, windows and riders, and the view out is clear. The Ice Railway reads as ice under a timber shelter. The Wild West arena has a show or a camp at the hours the sources give, and the lots behind the fences hold what the plan shows.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4614, T-4615, T-4616, T-4617, T-4618, T-4620, T-4621, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion (2026-12-25, PR 3291)

This covers the ticket without the Wild West arena (finding 93-68), which is with the Wild West thread.

The Ferris Wheel car a visitor rides in now has its forty revolving wire chairs, riders on seventeen of them and a conductor by the north door, as the Chicago Tribune of 18 June 1893 describes it. The visitor stands at the sill of a window with a chair of their own behind them, so no window post crosses the view, and the car's posts and lining are smooth paint instead of the speckled stone and clapboard they wore. The Ice Railway's track is a polished sheet of ice with snow on its boards and a haul cable lying on the climb, where it was drawn as blue stone blocks. The balloon park's restaurant hall has tables, benches and diners.

Sources: Chicago Tribune, 18 June 1893 (How Passengers Are Carried), for the chairs, the conductor and the windows; Wade's Rand McNally handbook pp. 212-213 for the restaurant in the balloon park. How the chairs stand, who rides, the look of the ice and the restaurant's furniture are reconstructed and recorded as liberties L-1893-ferris-cabin-4619, L-1893-ice-sheet-4619 and L-1893-balloon-restaurant-4619.

Checked and left as it is: the TICKETS sign that seemed to wrap round the booth corners (93-70) was the seam between two tiles of the audit's own four-up picture, and the rider's hat in the lawn (93-65) was a head cut by a tile's edge. The Ice Railway's shelter was already timber on dev (PR 3242).

Not done: the wide empty lawns behind the Midway's board fences (93-67). Official Views plate 98 shows grass plots and trees beside the walk near the wheel, so some of it is right; what else stood in the back lots needs the official plan compared lot by lot and the scene recompiled, which the machine used here cannot do. The window grating the Tribune says the cars would get is not drawn, and neither is the glass.

In each picture the left half is before and the right half is after, from the same camera. Seen on hosted dev (aa27a33) with the branch (06d3fba) laid over it, Apple M5 Max (Metal), 1600×900, detail full.

**The view from the car's window, a quarter of the way up and at the top** (finding 93-66)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ce395783b4b857df928afbd68182eb8a8f7dd11/evidence/T-4619/01_ferris_car_view_from_the_window.jpg?raw=true" width=840>

**Inside the car, looking back across it and along it** (finding 93-66)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ce395783b4b857df928afbd68182eb8a8f7dd11/evidence/T-4619/02_ferris_car_inside.jpg?raw=true" width=840>

**The Ice Railway's track at the platform and from above** (finding 93-65)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ce395783b4b857df928afbd68182eb8a8f7dd11/evidence/T-4619/03_ice_railway.jpg?raw=true" width=840>

**The balloon park's restaurant** (finding 93-72)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ce395783b4b857df928afbd68182eb8a8f7dd11/evidence/T-4619/04_balloon_park_restaurant.jpg?raw=true" width=840>

**After, at phone size (390×780, detail light): the window, the car, the ice and the restaurant**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ce395783b4b857df928afbd68182eb8a8f7dd11/evidence/T-4619/05_phone_390x780_after.jpg?raw=true" width=840>
