---
id: T-4626
title: 1871 downtown fronts: barn-board streaks, windowless side walls, blurred wall signs and the Adams House
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3273
claimed_by: downtown fronts thread 12/24/2026, 10:22:28 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T18:47:17Z
claimed_run: null
claimed_at: 2026-12-25T04:22:29.792Z
decision: null
decision_answer: null
---

1871 downtown fronts: barn-board streaks, windowless side walls, blurred wall signs and the Adams House.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **71-03:** stone and brick fronts downtown carry heavy vertical streaks that read as weathered barn boards, on four- and five-storey blocks all along Lake, State and Madison Streets.
- **71-04:** corner buildings turn block-long windowless walls to the side street, five storeys high, at LaSalle and Randolph, on Dearborn by the Tremont House and beside the Great Central Depot.
- **71-08:** large painted wall signs and roof signs are blurred past reading (State Street near the Palmer House, the Grand Pacific, the Washington Street tunnel approach). The small shop signs are sharp.
- **71-22:** the Adams House by the Great Central Depot is half cream and half red brick, with its name spaced out letter by letter across both halves.
- **71-24, 71-25, 71-26:** a blank white sign board beside Crosby's; Booksellers' Row windows are plain dark glass; a tall grey streaked block pokes up behind the shop row opposite the Grand Pacific.

## Scenes

### 1. LaSalle and Randolph: a windowless five-storey wall, streaked in the sun

Camera: e 452, n -60, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_x_lasalle_tunnel.jpg?raw=true" width=840>

### 2. By the Tremont House: streaked fronts and a blank side wall

Camera: e 699, n -106, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_c29_start_tremont_house.jpg?raw=true" width=840>

### 3. Opposite the Grand Pacific: streaked fronts, a blurred roof sign and a tall block behind the shops

Camera: e 590, n -962, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_c31_start_grand_pacific.jpg?raw=true" width=840>

### 4. State Street near the Palmer House: streaked upper walls

Camera: e 848, n -905, eye height, bearings 0°, 90°, 180°, 270°, pitch 10°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_d_palmer.jpg?raw=true" width=840>

### 5. Great Central Depot approach: the Adams House in two halves and a block-long blank wall

Camera: e 1130, n -125, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871_c35_start_great_central.jpg?raw=true" width=840>

**Acceptance:** Stone reads as stone and brick as brick at street distance. A side wall on a street has windows, a party-wall finish or a painted sign as photographs of that corner show. Wall and roof signs can be read from across the street. The Adams House is one building with one sign.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4614, T-4615, T-4616, T-4617, T-4618, T-4619, T-4620, T-4621, T-4622, T-4623, T-4624, T-4625, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion note (2026-12-25, PR #3273)

Every finding was re-checked on dev (2123743d2) at the cameras above before any fix, and all reproduced. Each picture is the same stand before (left) and after (right).

**71-03 Stone reads as stone and brick as brick.** The weathering shader laid storey-long streaks over the whole of every masonry wall. The soot now lies as a soft wash and a run shows only here and there. Frame houses keep their board streaks.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/s1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/t2.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/p2.png?raw=true" width=840>

**71-04 Corner buildings turn windows to the side street.** A corner's open side wall had windows only when the building stood within 100 m of a jaunt stop; past that it was one bare wall. Those sides now carry windows, sills, lintels and string courses.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/s2.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/s3.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/t1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/c1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/c2.png?raw=true" width=840>

**71-08 Wall and roof signs read from across the street.** The sharp repaint of a sign stopped 22 m from the eye; its reach now grows with the board's height, to 150 m on Full.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/g1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/r1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/p1.png?raw=true" width=840>

**71-22 The Adams House is one building with one sign.** Andreas's engraving (vol. 2, p. 504), the only picture of it, draws one house under one cornice with a pale corner, the longer front lightly hatched, and the name one letter to a pier across both. Those stay. The longer front is now cream common brick in place of red, the pale corner is warmed toward it, and the name is one dark paint, larger and bolder (L-1871-missing-buildings-4166).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/a1.png?raw=true" width=840>

**71-26 The tall block behind the shops opposite the Grand Pacific** now shows windows and no streaks. It is a rear building traced from the 1868-9 Sanborn sheet that keeps a generated five storeys; the sheet gives no storey count, so its height is unchanged.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/fbcea31b45e99779a8f39d003904a2d6fd93a76c/evidence/T-4626/g2.png?raw=true" width=840>

**Left as they stand.** 71-24: the blank board is on the brick block west of Crosby's; Carbutt's stereograph cuts its name off at "...ROWS & SAGE" and the 1871 directory data does not give the firm, so it is not lettered. 71-25: Booksellers' Row keeps plain dark shop glass; landmark models have no goods in their windows yet, only the generic shop fronts do. Also seen: the Marine Bank's blank north wall at LaSalle faces an empty lot (a landmark's party wall).

**Against the acceptance note.** Stone and brick read as such at street distance at all five stands. Side walls on a street carry windows. The Clothing House roof sign and the State Street wall signs read from across the street. The Adams House reads as one building with one name.
