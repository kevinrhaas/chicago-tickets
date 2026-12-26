---
id: T-4620
title: 1893: the fair stands in an empty plain, with Hyde Park, Woodlawn and the blocks beside the Midway as bare grass
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3295
claimed_by: run 12/25/2026, 4:35:58 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-26T01:47:35Z
claimed_run: null
claimed_at: 2026-12-25T10:35:59.615Z
decision: null
decision_answer: null
---

1893: the fair stands in an empty plain, with Hyde Park, Woodlawn and the blocks beside the Midway as bare grass.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **93-05 (High):** the fair floats in an empty plain. Hyde Park north of 57th Street and the blocks beside the Midway are bare grass to the horizon with a few scattered houses. From the Ferris Wheel and from any aerial this is the first thing seen.

## Scenes

### 1. From the air over the Midway: a street grid on bare grass

Camera: e 3900, n -11080, 160 m up, bearings 250°, 270°, 290°, 90°, pitch -22°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_x05_air_midway.jpg?raw=true" width=840>

### 2. North of 57th Street: bare green to the horizon

Camera: e 4215, n -10560, 140 m up, bearings 0°, 90°, 180°, 270°, pitch -40°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_x01_air_57th.jpg?raw=true" width=840>

### 3. West of Cottage Grove: empty prairie

Camera: e 2565, n -11130, eye height, bearings 0°, 90°, 180°, 270°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_m19_cottage_cable.jpg?raw=true" width=840>

### 4. Woodlawn near 62nd Street: the few blocks that are built

Camera: e 3388, n -11672, eye height, bearings 138°, 228°, 318°, 48°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s19_woodlawn62.jpg?raw=true" width=840>

**Acceptance:** From the Ferris Wheel and from 200 m up, the neighbourhoods round the fair read as the built-up Hyde Park, Woodlawn and Washington Park of 1893 at the density the Sanborn and Rand McNally sheets show, with the fair hotels along Stony Island. Phone cost is measured and held.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4614, T-4615, T-4616, T-4617, T-4618, T-4619, T-4621, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Notes for whoever takes this (2026-12-25)

Released unstarted by the 1893 audit-fix thread: the houses come from `tools/fair_neighbors_1893.py` and `tools/build_fair_context_1893.py`, which need shapely, and the Mac that thread ran on has none. No code or data was changed. What was read:

- **Where the houses come from.** `data/context/1893.json` `neighborhood.rows` holds 864 street buildings on 196 block faces: 501 from individual Sanborn readings (`docs/RESEARCH/worlds-fairs/1893/hyde_lots.csv`, `north_lots.csv`, `south_lots.csv`, `woodlawn_lots.csv`, `rear_lots.csv`, and `data/traces/fairgrounds/1893/neighborhood.json`) and 363 standing for other development on the same streets. `docs/RESEARCH/worlds-fairs/1893/NEIGHBORHOOD.md`, `HYDE-LOTS.md`, `NORTH-LOTS.md`, `SOUTH-LOTS.md` and `WOODLAWN-LOTS.md` say how each sheet of the 1895 Sanborn-Perris volume 16 was read. The surveys cover single avenue faces, so whole blocks between them are grass.
- **What the pictures show is missing.** Hyde Park north of 57th Street (scene 2) has streets ending in grass; the blocks north and south of the Midway between Cottage Grove and Stony Island (scene 1) have a street grid with a house or two a block; Woodlawn south of 60th is built only along the surveyed avenues (scene 4).
- **West of Cottage Grove (scene 3) is Washington Park**, not house lots: it wants the park's meadow and trees, read from the Raymond & Whitcomb sheet or a park plan, not buildings.
- **The University of Chicago's grounds** north of the Midway between Ellis and Lexington were mostly open in July 1893 (Cobb Hall and the first dormitories are already drawn), so that stretch should stay open.
- **The same blocker holds finding 93-67 of T-4619** (the wide lawns behind the Midway's board fences): Official Views plate 98, from the Ferris Wheel looking east, shows grass plots and trees beside the walk near the wheel, so some of it is right; the rest needs the official plan compared lot by lot with the Midway records and the scene recompiled.
- The 1893 after-dark and surface tickets (T-4621, T-4622) and the fair's own PRs (3272 to 3291) do not touch `neighborhood` or the builders.

**Released 2026-12-25** (claim of run 12/25/2026, 4:19:35 AM CT): no reason given

## Completion (2026-12-25, PR 3295)

Hyde Park and Woodlawn are built up round the fair. A reader takes every tinted building off 32 sheets of the 1895 Sanborn volume 16 (yellow frame, pink brick) and ties each sheet to the scene's streets. 1,088 of those buildings now stand where the plan puts them, so the scene has 1,816 street buildings where it had 864, and the 34 streets the plan draws that the scene lacked are laid with plank walks and fences. About 6,200 trees stand inside the modelled ground: street files, groves on the lots the plan leaves vacant, and Washington Park's belt. Past the edge of the modelled ground, forty streets carry on for two and a half to four blocks with about 1,750 pattern houses, 8,100 trees and the Illinois Central's bank, so the town runs to the horizon from the wheel and from the air. The university's blocks and the Washington Park race track stay open, as the plan and the bird's-eye view show them.

The finding left from T-4619 (93-67, the bare lawns behind the Midway's board fences): a file of trees now stands inside each boundary fence, with a few in the open back lots behind the concessions. The lot-by-lot comparison with the official plan was not made, so nothing else was added there.

Sources: the 1895 Sanborn plan, volume 16 (Library of Congress), for where each building stood, its size and its material; the Rand McNally bird's-eye view of July 1893 for the town running on to the horizon and for the trees; Official Views plates 4 and 98 for the street trees. What is estimated: whether a building of the 1895 plan stood in July 1893, its storeys and its front; every tree's place; everything past the modelled edge. Recorded as L-1893-sanborn-plan-4620, L-1893-neighbourhood-woods-4620 and L-1893-outskirts-4620.

Where a building of the plan stands on ground the Stony Island stands had been given (T-4408), the building stands and the stand is gone: 656 stands became 486. The Chattanooga panorama and the 64th Street observation tower keep their ground.

Phone cost, measured at Light in a 390×780 window (triangles in the frame, before and after): over the Midway gate 1,430,601 and 1,459,557; over the 57th Street gate 1,559,808 and 1,578,682; from the wheel 1,362,405 and 1,406,292; 200 m over the Midway 1,280,716 and 1,313,647; Woodlawn at 62nd 1,100,391 and 1,183,192; Drexel at 64th 1,235,661 and 1,329,273. That is 1 to 3 per cent more from the air and the wheel and 8 per cent more on the new streets. The first build read 16 to 31 per cent more; on Light alone a far building is now drawn as walls and roof, lot fences are drawn within 320 m, and the trees change to simpler crowns sooner. Drexel at 64th, a street that did not exist before, reads 1.33 million against Light's ceiling of 1.305 million.

Not done: Sanborn volume 14 (north of 57th Street) and volume 16 sheets 18 and 23 were not read, so the race track's stand, the Forty-Niners' mining camp and the Great Eastern Hotel are not drawn; the plan and the scene disagree on a few street positions (Ellis south of 63rd, the depth of the blocks between 60th and 61st), and buildings keep their place beside the scene's streets.

In each picture the left half is before and the right half is after, from the same camera. Built from the branch (8b5ded6) and served locally, software renderer, 1280×800, detail full.

**From the Ferris Wheel, looking south-west over Woodlawn**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-wheel-southwest.jpg?raw=true" width=840>

**From the Ferris Wheel, looking north over the university's blocks**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-wheel-north.jpg?raw=true" width=840>

**200 m over the Midway, looking south**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-up200-south.jpg?raw=true" width=840>

**160 m over the Midway gate, looking west** (the audit's scene 1)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-midway-250.jpg?raw=true" width=840>

**140 m over the 57th Street gate, looking north** (the audit's scene 2)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-gate-north.jpg?raw=true" width=840>

**Cottage Grove Avenue at the Midway** (the audit's scene 3)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-cottage-grove.jpg?raw=true" width=840>

**Woodlawn Avenue at 62nd Street** (the audit's scene 4)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-woodlawn-62nd.jpg?raw=true" width=840>

**Drexel Avenue at 64th Street, a street the scene lacked**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-drexel-64th.jpg?raw=true" width=840>

**At phone size (390×780, detail light): from the wheel, and Drexel at 64th, each before and after**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7715334adc8805509c6fc804939b56c532c5c594/evidence/T-4620/ba-phone.jpg?raw=true" width=840>
