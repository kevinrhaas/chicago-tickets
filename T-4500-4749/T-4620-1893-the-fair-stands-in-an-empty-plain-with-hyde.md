---
id: T-4620
title: 1893: the fair stands in an empty plain, with Hyde Park, Woodlawn and the blocks beside the Midway as bare grass
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: null
pr: null
claimed_by: run 12/25/2026, 4:35:58 AM CT
blocked_on: null
needs_bake: false
closed_at: null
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
