---
id: T-4183
title: 1871 drawn to the traced 1868-9 Sanborn sheets: footprints, empty lots, storeys, brick or frame and street numbers
state: review
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-13
closed: 2026-12-19
pr: 3058
claimed_by: run 12/18/2026, 6:33:51 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-19T11:39:15Z
claimed_run: null
claimed_at: 2026-12-18T12:33:52.635Z
decision: null
decision_answer: null
---

1871 drawn to the traced 1868-9 Sanborn sheets: footprints, empty lots, storeys, brick or frame and street numbers.

**After:** T-4182 (batch by batch) and T-4167 (#2883).

Filed on the owner's word, 2026-12-13 (thread "Assess finishing the 1868-69 Sanborn tracing", decision card "File which Sanborn tickets into the 1871 band?": "All three (register, trace, draw)"). One of three, worked in order: T-4181 register, T-4182 trace, T-4183 draw. They extend T-4059 (#2766), T-4060 (#2768), T-4085 (#2784) and T-4113 (#2796) and redo none of them.

What dev had on 2026-12-13 (3cc9a921b): readings on sheets 9, 10 and 14 only (186 + 136 + 74 = 396 in `data/traces/sanborn_1868_9/readings.json`). They are not full tracings: T-4085 cast rays from each EXISTING 1871 building's centre to the nearest walls, so each reading is the main block round a building the town already draws. Buildings the sheet draws where the town has none, wings and L-shapes, lot widths, printed firm names (357 of 396 have no use) and street numbers were never read. T-4113 changed storeys and brick or frame on generated forms; no footprint changed. Sheets 3, 8, 11, 12 and 13 were fetched at 2000 px and not registered. Source record: `data/sources/sanborn_1868_9_chicago_insurance_map.json` (public domain; holder: "No known copyright restrictions. No known restrictions on use."). Scans are never committed; work from scratch copies and delete them, as T-4060/T-4085 did.

The survey is 1868-9, two to three years before October 1871: a reading is `inferred` for 1871, never `attested`; buildings raised or altered 1869-71 are checked against photographs, Edwards 1871 and newspaper notices, not overwritten.

## What to do

Waits for T-4182's batches (work batch by batch as they merge) and for T-4167 (#2883), which changes the same 1871 lots.

Extend T-4113's `lay_sanborn` in `generators/city_1871_emit.py` from storeys and brick or frame to the building itself, for every traced sheet:
- **Storeys and construction** on the newly traced sheets, the same way #2796 did downtown.
- **Footprints and frontage**: where a traced building and the drawn one disagree in width or depth by more than a lot's tolerance, redraw the drawn one to the trace (fitted to its own block face, since the registration is good to 3-16 m); add buildings the sheet draws and the town lacks; leave a lot empty or a yard where the sheet shows none.
- **Names and numbers**: printed firm names and street numbers line up with Edwards 1871 (`occupancy.json`, `residents.json`, `directory_fronts.json`, `business_placements.json`); where they agree the card says so, where they conflict, investigate rather than overwrite.
- **Never** over a landmark matched to a photograph, a `finish: photo` building or an owner ruling; such a clash is listed with its reason.
- **Never onto a way** (owner, 2026-12-13: "just make sure you don't start needing to shift things to block roads or rails or walkways etc"): no building is moved, widened or added so that it covers a drawn street, sidewalk, alley, rail line or yard track, bridge approach, dock or quay access, or a walk route. Where the trace and the town's streets disagree, the street stays and the building is fitted to its block face; a building that cannot fit without crossing a way keeps its current form and is listed with that reason. A gate check counts buildings over ways and must stay at dev's count. Exception (owner, same day: "Unless it's more sensible to move the street but I think that would be rare"): a street line may move instead when the traced sheets show the whole block face, not one building, sits off the drawn street by more than the registration's residual, and at least two registered sheets or a second survey agree; the street then moves with its walks, rails and crossings, nothing else is blocked, and each such move is listed in the PR with its evidence.
- Interiors follow on their own (T-4085's lift); report its census.
- Regenerate the downstream 1871 files the way #2796 did (walls, lots, housing, occupancy, residents, people, households, river front, tunnels, furniture and trees, goto, sidecar people).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Every traced building is drawn to its reading or listed with a named reason (illegible, changed 1869-71 with a source, photo-matched landmark, owner ruling).
- No building over a street, walk, alley, rail, bridge approach or quay access that dev does not already have (gate check).
- 1871 phone and desktop memory, triangle and frame gates no worse than dev; the 32-bit check passes.
- Before and after pictures of a sample of changed blocks in each area (downtown, river, North Division, West Division, strips), desktop and phone, rendered in the PR body and in this ticket's completion note.
- One review round, then ship; leftovers listed here, not filed (owner, 2026-11-15).

**Released 2026-12-14** (claim of run 12/14/2026, 12:05:43 AM CT): Paused on the owner's word (2026-12-14, credits nearly out) before any code changed; nothing pushed. Where it stands: all 12,549 outlines of T-4182 are on dev (tracings.json, 12,340 placed). On the traced ground the town draws 4,007 buildings; 4,444 traced outlines meet no town building (2,949 of them under 40 m2, sheds and privies the lots layer already draws generically; 1,495 at 40 m2 or more, half beyond their sheet's controls); 88 town buildings have no outline within 4 m; 1,209 outlines lie 30%+ on a drawn street (registration error and Mitchell 1870 street lines), so each block's outlines must first be shifted onto its own block between its streets and walks. Town buildings over street/walk/crossing surfaces in that window today: 0 (the baseline for the new gate check). Plan: (1) tools/check_1871_buildings_off_ways.py, gate count at dev's; (2) per-block shift (<=12 m) of outlines onto free ground, clipped to the block; (3) lay_sanborn reads tracings.json not readings.json, sets b.sanborn to the outline id, storeys and brick or frame by the T-4113 form search; (4) redraw matched buildings beyond 2 m, add unmatched outlines of 40 m2+ with a kit by construction, storeys and size, empty lots only in well-fitted blocks; never touch ids pinned by tools/tests (grep context1871_ in tools/) or street-walls named rows; (5) interiors/lib/sanborn.mjs sanbornIndex keyed on b.sanborn over tracings (test_interiors_sanborn_lift.mjs asserts b.sanborn == readings id today); (6) regen chain as T-4117's memory note lists; watch 1871 memory gates, since adds raise instance counts. Do not read sidecars/landmarks in the emitter: that couples every landmark PR to the emit --check.

## Completion (2026-12-18)

PR #3046. The 1871 town is drawn to the traced 1868-9 Sanborn sheets: **1,655 town buildings redrawn to their outlines** (1,375 take the sheet's storeys, 114 its brick or frame), **1,547 added** from outlines the town lacked, **461 lots cleared** that the sheet draws empty (60,018 buildings, dev 58,932). No street was moved; nothing stands on a carriageway, walk, alley, track, bridge approach or quay access that dev does not already have (new gate step `check_1871_buildings_off_ways.py`). Every outline's outcome: `data/traces/sanborn_1868_9/drawn_1871.json`.

- Names: 20 buildings carry a name printed on the sheet; against Edwards 1871, 2 agree nearby, 12 match a firm Edwards lists elsewhere (shown as printed, marked unconfirmed, nothing overwritten), 6 are not in Edwards.
- Interiors census: 4,681 drawn to an outline; 3,152 interiors now inferred (315 before); reconstructed: 1,288 no storeys legible, 179 use not planned, 50 half storey, 10 no construction, 2 taller than any form.
- 1871 city smoke, dev vs this: same reds on phone (whole-city over budget, r2.dev refused); desktop 8 reds to 5; whole-city triangles +0.3%, phone heap 335 to 344 MB. 32-bit check and the Python 3.11 reproducibility check pass.
- Flagged in the PR: `check_city_1871.py` holds sheet-drawn buildings to the walk edge (as attached rows), dog-leg stairs carry `climbs`, hung pieces stop short of a door casing.

**Before / after in the app (dev left, this PR right), desktop and phone, with plan views:**

Downtown
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/downtown-desk.png?raw=true" width="640">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/downtown-phone.png?raw=true" width="320"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/downtown-plan.png?raw=true" width="640">

River
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/river-desk.png?raw=true" width="640">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/river-phone.png?raw=true" width="320"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/river-plan.png?raw=true" width="640">

North Division
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/north-desk.png?raw=true" width="640">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/north-phone.png?raw=true" width="320"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/north-plan.png?raw=true" width="640">

West Division
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/west-desk.png?raw=true" width="640">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/west-phone.png?raw=true" width="320"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/west-plan.png?raw=true" width="640">

Strips (State Street south)
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/strips-desk.png?raw=true" width="640">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/strips-phone.png?raw=true" width="320"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/64aec82b3c332f9784f7d0fe898f68e854a0ec34/evidence/T-4183/strips-plan.png?raw=true" width="640">

**Leftovers (listed, not filed):**
- 4,885 outbuildings under 40 m² left to the lots layer.
- 1,595 outlines in blocks whose streets and outlines disagree more than a shift explains (most on sheet 14, then 9, 5, 18, 17): storeys and construction only.
- River band and 13 river lots by the tracks not redrawn; no street moved anywhere.
- Street numbers on the sheets not read; feet heights unused.
- Outlines over 24×40 m kept as drawn (164) or not added (75).
- Buildings named by id elsewhere keep their footprint and form.
- 74 buildings T-4113 had lifted from a sheet reading return to their generated form (their outline now belongs to a neighbour).
- 2 half-storey frame shops still have a stranded roof room (within the ratchet).
