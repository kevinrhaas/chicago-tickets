---
id: T-4447
title: 1933 rounded fidelity: smooth the period cars and every faceted thing that should be round
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-20
pr: 3093
claimed_by: run 12/19/2026, 7:15:28 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T10:23:27Z
claimed_run: null
claimed_at: 2026-12-20T01:15:29.291Z
decision: null
decision_answer: null
---

1933 rounded fidelity: smooth the period cars and every faceted thing that should be round.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Owner ask (Kevin, 2026-12-20 01:14Z)

"That is an improvement but the cars are still pretty blocky can you do a sweep of 1933 and anything that's supposed to be rounded and is faceted blocky, please improve the fidelity of it."

## Acceptance

The early-1930s sedan reads as a rounded car: crowned roof and hood, rounded cab corners, curved fenders, round wheels. A sweep of 1933 lists the round things drawn faceted, and the worst are smoothed: domes, drums, towers, columns, lamps and vehicles. Before and after pictures on desktop and at 390x780. Light stays within budget, and no new image files.

## Completion (PR 3093)

The period sedan is rebuilt rounded, at the same size: the body bulges at the waist and leans in at the belt, the roof and hood are crowned, the radiator shell is curved and the grille is recessed, the fenders are skirted, and it has hub caps, bullet lamps and bowed bumpers. Traffic cars, trucks, streetcars, buses and the Greyhound tractors got the same treatment. A new smooth-shading pass (smooth-normals.js) makes every 1933 fair tile, dome, drum, column and vehicle shade round instead of in flat bands. Domes have more courses and Soldier Field's columns have more sides. The kerbside cars' LOD bug is fixed too. On Light a car costs 722 triangles (was 364), and the fair districts add 1.7k triangles, with no new draw calls. Liberty: L-1933-rounded-vehicles-4447.

**BUICK window on the phone, and the parking lot: before | after**

![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4447/pgm.jpg?raw=true) ![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4447/plot.jpg?raw=true)

![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4447/lot.jpg?raw=true)

**Showroom close-up (after)**

![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4447/sm.jpg?raw=true)

**Dome and Federal Building: before | after**

![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4447/dio.jpg?raw=true)
![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4447/fed.jpg?raw=true)
