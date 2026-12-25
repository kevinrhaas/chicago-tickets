---
id: T-4616
title: 1893 south grounds: La Rábida, the Cliff Dwellers, Krupp, Shoe and Leather and the elevated terminal are placeholders
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3285
claimed_by: run 12/25/2026, 1:16:40 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T07:16:42.097Z
decision: null
decision_answer: null
---

1893 south grounds: La Rábida, the Cliff Dwellers, Krupp, Shoe and Leather and the elevated terminal are placeholders.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **93-80 (High):** the Convent of La Rábida is a dark olive stone box with modern curtain-wall windows. It was a whitewashed monastery with tile roofs.
- **93-82 (High):** the Cliff Dwellers exhibit is a curved tan ashlar wall. It was an artificial rock mountain.
- **93-84:** the Krupp Gun pavilion and the Shoe and Leather Building are generic boxes.
- **93-86, 93-87:** the elevated railway terminal's platform sits on one giant flat red plank deck, and a blank red square panel hangs on the annex wall beside La Rábida.
- **93-81, 93-83, 93-85** (Forestry, the caravels, the tipis) are in PR 3242. Check them after it merges and fold in whatever is still wrong.

## Scenes

### 1. Convent of La Rábida: a stone box with office glazing, beside a low-detail caravel

Camera: e 5300, n -11975, eye height, bearings 100°, 10°, 190°, 280°, pitch 6°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s01_larabida.jpg?raw=true" width=840>

### 2. Cliff Dwellers: a curved ashlar wall

Camera: e 5420, n -12410, eye height, bearings 150°, 240°, 330°, 60°, pitch 8°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s06_cliff.jpg?raw=true" width=840>

### 3. A bare block cylinder beside the Anthropology Building

Camera: e 5450, n -12380, eye height, bearings 110°, 200°, 290°, 20°, pitch 6°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s05_anthropology.jpg?raw=true" width=840>

### 4. Krupp Gun pavilion: a generic box

Camera: e 5350, n -12090, eye height, bearings 110°, 200°, 290°, 20°, pitch 8°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s02_krupp.jpg?raw=true" width=840>

### 5. Shoe and Leather Building: a box, with stone that speckles close up

Camera: e 5400, n -12170, eye height, bearings 120°, 210°, 300°, 30°, pitch 6°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s03_leather.jpg?raw=true" width=840>

### 6. Elevated terminal: stairs and deck

Camera: e 4373, n -11991, eye height, bearings 78°, 168°, 258°, 348°, pitch 6°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s13_elevated_anchor.jpg?raw=true" width=840>

**Acceptance:** La Rábida is the whitewashed convent with tile roofs and its cloister; the Cliff Dwellers is the rock mountain; Krupp and Shoe and Leather match their photographs. Each is built from a cited picture, with no measured footprint changed.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4614, T-4615, T-4617, T-4618, T-4619, T-4620, T-4621, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion (2026-12-25, PR 3285)

The Convent of La Rábida is now a whitewashed convent with tile roofs, a cloister court and its bell tower. Krupp has its castle front, the KRUPP tower and the DEUTSCHLAND gable. The Shoe and Leather Building has its pilasters, two storeys of windows and a clerestory. The Cliff Dwellers is a rock with a cave. The bare cylinder is now the broken Maya ruin casts and an arch. The "giant flat red plank deck" under the elevated terminal was the Transportation Annex's flat roof; it is now rows of gabled sheds. The blank red square was a flat board on each caravel's stern and is removed.

Each is read from an 1893 picture or text: Official Views plates 84, 85, 86, 87 and 90, the Conkey halftone of the convent, the Werner Company's interior of the Leather hall, Flinn's guide pp. 56–57 and two photographs for the ruins, and A Week at the Fair for the Annex's sheds. They are listed in `docs/RESEARCH/worlds-fairs/1893/SOUTH-GROUNDS.md`. No recorded outline or height changed. What is guessed (every dimension, the unseen sides, the cloister's layout, the rock's surface, which cast stood where, the sheds' pitch) is in six liberties, `L-1893-la-rabida-4616` to `L-1893-transport-annex-4616`.

Not done: Forestry and the villages by South Pond (93-81, 93-85) were not walked again closely; the villages looked right from a distance. Two of the guide's six ruin sections are not drawn because the plan has four outlines.

In each picture the left half is before and the right half is after, from the same camera. Seen on hosted dev (60537c4) with the branch (50549df) laid over it, Apple M5 Max (Metal), 1600×900, detail full.

**La Rábida from the pier** (finding 93-80; the red board on the caravel at the left is 93-87)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/01_la_rabida.jpg?raw=true" width=840>

**Krupp from the north-west, as in plate 87** (93-84)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/02_krupp.jpg?raw=true" width=840>

**Shoe and Leather, lake side** (93-84)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/03_shoe_and_leather.jpg?raw=true" width=840>

**The Cliff Dwellers from the west, as in plate 90** (93-82)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/04_cliff_dwellers.jpg?raw=true" width=840>

**The Ruins of Yucatan** (the bare cylinder)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/05_ruins_of_yucatan.jpg?raw=true" width=840>

**The Transportation Annex from the air** (93-86)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/06_transportation_annex_roofs.jpg?raw=true" width=840>

**The elevated terminal over the Annex** (93-86)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/07_elevated_terminal.jpg?raw=true" width=840>

**The caravel's stern** (93-87)

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/c6180be9bc7f4536bf0e74bf09760bbca7015f90/evidence/T-4616/08_caravel_stern.jpg?raw=true" width=840>
