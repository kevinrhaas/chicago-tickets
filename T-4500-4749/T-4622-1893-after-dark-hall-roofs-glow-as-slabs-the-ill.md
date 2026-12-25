---
id: T-4622
title: 1893 after dark: hall roofs glow as slabs, the illumination is thin and Midway fronts stay daylit
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3293
claimed_by: run 12/25/2026, 5:16:59 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T11:17:00.485Z
decision: null
decision_answer: null
---

1893 after dark: hall roofs glow as slabs, the illumination is thin and Midway fronts stay daylit.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **93-90 (High):** the whole roofs of Manufactures and Machinery Hall glow as flat cream slabs.
- **93-91:** illumination is a single line of bulbs along some cornices. Dome ribs, the Basin edge and most outlines stay dark, and the arc lamps throw no pools of light.
- **93-92:** some Midway fronts, the Turkish and Algerian buildings among them, stay full daylight white at night.
- **93-93:** the ground is evenly moonlit blue everywhere.

## Scenes

### 1. Court of Honor from the air at night: roofs glow as slabs

Camera: e 4480, n -12045, 170 m up, bearings 60°, 90°, 120°, 150°, pitch -22°, 22:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_nt05_air_court.jpg?raw=true" width=840>

### 2. Court of Honor at night: one line of bulbs on some cornices

Camera: e 4790, n -11990, eye height, bearings 90°, 200°, 270°, 330°, pitch 4°, 22:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_nt01_court.jpg?raw=true" width=840>

### 3. Midway at night

Camera: e 3560, n -11078, eye height, bearings 90°, 270°, 0°, 180°, pitch 4°, 22:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_nt03_midway.jpg?raw=true" width=840>

**Acceptance:** At night the Court of Honor is outlined in incandescent lamps as its night photographs show (cornices, dome ribs, the Basin edge), arc lamps light the ground beneath them, no roof glows and no front stays daylit.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4614, T-4615, T-4616, T-4617, T-4618, T-4619, T-4620, T-4621, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion (2026-12-25, PR 3293)

Each picture is before | after at 22:00 on 8 July 1893. Three of the four findings were plain faults in the night layer, and are fixed.

**93-90, the roofs glowing as flat cream slabs.** A lit hall's glass roof is now dark glass with a spot of light over each lamp, one to every 11 m (Barrett's 951 to 1,964 sq ft a light), and its glazing bars. Its mean glow is about a fifth of what it was.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ba1a0dc5681ab5568ea1aae692d5323f13acdce/evidence/T-4622/01-court-from-the-air.jpg?raw=true" width=840>

**93-91, the Basin edge and the pools.** The Basin's lamp line was laid across each balustrade instead of along it, so it read as a row of dashes; it is now one continuous line at the water's edge. The arc lamps' pools existed but were hidden under the paving; they now lie on the walks and reach about twice a post's height. The cornices and the Administration dome's ribs were already outlined and are unchanged.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ba1a0dc5681ab5568ea1aae692d5323f13acdce/evidence/T-4622/02-basin-lamp-line.jpg?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ba1a0dc5681ab5568ea1aae692d5323f13acdce/evidence/T-4622/03-court-on-foot.jpg?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ba1a0dc5681ab5568ea1aae692d5323f13acdce/evidence/T-4622/04-midway.jpg?raw=true" width=840>

Phone size (390×780, light detail), after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7ba1a0dc5681ab5568ea1aae692d5323f13acdce/evidence/T-4622/05-phone-390x780.jpg?raw=true" width=840>

**Not done: 93-92 (pale fronts) and the rest of 93-93 (even blue ground).** The fronts that read as daylit are pale staff walls under the night's own key light, not broken materials, and the ground between lamps is lit by the same light. That light is shared by every year (world.js, time-of-day.js), is kept bright enough to walk by on a moonless night, and another open PR is editing those files, so it was left alone. Where lamps stand, their pools now break up the even ground. Darkening the night itself is a separate decision for the owner.

**Reconstructed.** L-1893-night-glass-4622: the roof's levels, the lamps' square grid, the glazing bars, the windows' unevenness and the pools' reach and brightness. No night photograph of a hall's roof from above was found to match.

**Checks.** `node tools/test_fair_illumination_1893.mjs` passes with new assertions; walked on a GPU at 1600×900 full and 390×780 light, at 22:00 and 13:00, with no problems and no frame faults (hosted dev aa27a3316 with the branch's JS over it). The full gate could not run on the Mac, so CI on the PR is the proof.
