---
id: T-4752
title: Walk every year and fix shifting pavement, coarse finishes and pedestrian detail at turns
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2026-12-29
pr: 3466
claimed_by: Mac city walk 12/28/2026, 11:47:52 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-29T09:04:28Z
claimed_run: City walk December 28
claimed_at: 2026-12-29T05:47:53.754Z
decision: null
decision_answer: null
---

Walk every year and fix shifting pavement, coarse finishes and pedestrian detail at turns.

**Acceptance**

- Walk the six years at street level on Mac Metal. Compare approach, close and return views, including historical trouble spots. Keep a record of coverage and remaining issues.
- Correct reproducible shifts or missing detail in the paving and close finishes. Match walker support to the visible Prairie Avenue walk. Verify at Full and Light.
- Retain the detailed pedestrian at a reversing turn and hand off at the correct distance. Keep pedestrian counts, budgets and visual detail intact.
- Cover the fixes with automated regressions. Check the published desktop and mobile builds and run the full project gates before integration into dev.

## 28 December 2026 · Mac findings

The city survey used Chromium 153 and ANGLE Metal on an Apple M5 Max, Full detail. With the street clock held, the walker moved forward, stepped sideways both ways and walked back at 1/120 s increments. We also compared the first view with a return to the same stop. Tree fades were allowed to settle for the comparison. The local replay served hosted fixtures locally. There were no browser console, HTTP or WebGL errors in the final route set. A separate set of 23 animated keyboard walks ran on a 120 Hz display. This does not establish sustained 120 fps.

| Scene | On foot | Aerial | Distance rounded to m |
| --- | ---: | ---: | ---: |
| 1812 | 24 | 6 | 810 |
| 1835 | 19 | 1 | 655 |
| 1871 | 46 | 3 | 1,600 |
| 1893 fair | 25 | 1 | 872 |
| 1893 downtown | 14 | 0 | 499 |
| 1904 | 18 | 1 | 606 |
| 1933 | 14 | 0 | 501 |

- 1835. Check the North Branch bridge joints, Tremont House stoop and fence. A pass on the landing used to lift the visitor on the handrail. The new landing also moves the front positions of the 16 residents who use that door.
- 1871. The yard on DeKoven had a cut wider than the cottage. At Crosby’s Opera House go away and come back after interiors load. E777 N−405 put the visitor inside the shop across the street, with a curtain 14 cm from the eye. The new stop at E775.5 N−402.8 is 1.98 m clear. Screened the other ground anchors and repeated the two Sherman House approaches separately.
- 1893. Prairie and cable sidewalks now support the visitor at their visible heights. The fair board seams and veranda trim were compared at street level. The individual building survey is separate under T-4753 and T-4754.
- 1904. Behind Glessner, head west from E1334 N−3229.471. The wall of 213 E 18th now stops the visitor. All 1,155 ordinary wall approaches stayed out. The narrow yard remained walkable. At 1721 Prairie the kitchen steps now climb to the east pavilion door. All 135 rear steps were tested with occupied house walls in place.
- 1933. Watch the carillon-axis pair from E2066.75 N−3032.7 facing east. Both now retain full detail through reversal. The fence near E1423.5 N−4100 is tracked separately in T-4750.

Open limits include crowded streets waiting on detailed people and uneven cadence (T-4325), changing foliage shadows at the Glessner arch and Wooded Island (related to T-4668), and arbitrary teleports deep into multiple overlapping house sections. Nine of 45 artificial placements inside closed buildings were still in an adjacent section after one frame. No offered stop or ordinary approach put the visitor there. This is sampled coverage, not every possible camera path.

### Dearborn verification, December 29

The published browser walk found 120 deck vertices below the allowed grade near the restored Tremont House steps. Both crossings now meet the full 1.83 m plank walk outside the stair, with 0.254 m clearance. The exact count for the far view changes from 113,850 to 113,862 top triangles. The crossing at Lake goes from 300 to 324, and the one across Dearborn from 228 to 216. The independent Float32 ground audit counts all 113,862 with zero buried and 47.90 mm minimum clearance over the protected terrain. The two published viewports pass all 234 stage 2 checks.

To repeat on foot in 1835 start at E689.01 N−104, yaw 0.35°, pitch −19°. Walk forward along the new centre for 11 seconds. On Metal the moving visitor covered 49.27 m. Over the stretch N−102.9 to N−55 the largest change in ground height between rendered frames was 8 mm, down from 60 mm along the same path. Replayed all 20 inspection stops in 1835. The full local set covers 5.54 km with 652 images at 172 stops.

### Return walks and sky, December 29

- Repeated all 172 stops after correcting the sky and the 1871 stoop. The last set covered 5.53 km, including 1,589 m on the 46 ground routes in 1871. Distances include collisions. One held-clock return at the river crossing stopped short. Both animated keyboard returns went past the starting point. No console, WebGL or HTTP errors were recorded with local media replay. Four more animated walks covered the river twice, DeKoven and Sherman House.
- On Sunday at DeKoven a sidestep from E−316.7604 N−1955.6519 could take the whole 1.02 m drop from the landing in one frame. A prepared room supplies those treads outside the fixed deck list. They now block a fall over the side. The visitor still climbs, enters, exits and descends at 10, 15, 20, 30, 60 and 120 simulated Hz. The largest step at the site was 33.4 cm on the final Mac replay. Off Sherman House’s 49 cm curb, the largest eye descent over one 1/120 s interval fell from 49 cm to 5.5 cm. The actual ground still steps down 49 cm.
- The brightness restore failed intermittently on desktop. In the lost frame the cloud cube had just drawn the street sky in linear space, then the visible draw was deferred. The entire sky disappeared. Independently tracking the offscreen sky material for the cube, environment and horizon kept the visible material ready. On Metal 47 of 50 desktop cycles failed before. All 100 desktop and 50 mobile cycles passed after, with maximum residuals of 1 and 2 respectively. The original tolerance remains in force.
