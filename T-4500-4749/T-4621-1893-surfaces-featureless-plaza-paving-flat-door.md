---
id: T-4621
title: 1893 surfaces: featureless plaza paving, flat doors and windows, stone that speckles close up
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3292
claimed_by: run 12/25/2026, 4:21:33 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T20:58:20Z
claimed_run: null
claimed_at: 2026-12-25T10:21:35.131Z
decision: null
decision_answer: null
---

1893 surfaces: featureless plaza paving, flat doors and windows, stone that speckles close up.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **93-07:** plaza paving is featureless near-white with soft blotches: no joints, gravel or wear. The Midway is plain sand.
- **93-11:** every door is a flat dark panel and every window flat navy, so no building shows anything inside.
- **93-12:** stone and brick textures break into sparkling speckles at arm's length (Leather Building, Transportation annex).
- **93-14, 93-15:** Intramural trestle posts carry a brick-like stripe texture, and the sun's glow punches a hard round hole in the clouds.

## Scenes

### 1. Court of Honor plaza: featureless white paving

Camera: e 4790, n -11990, eye height, bearings 200°, 230°, 260°, 290°, pitch -8°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_x10_elec_fountain.jpg?raw=true" width=840>

### 2. Leather Building: stone speckles at arm’s length

Camera: e 5400, n -12170, eye height, bearings 120°, 210°, 300°, 30°, pitch 6°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_s03_leather.jpg?raw=true" width=840>

### 3. Manufactures: flat panel doors and navy glass

Camera: e 4990, n -11815, eye height, bearings 340°, 300°, 20°, 160°, pitch 10°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_h04_manuf_south.jpg?raw=true" width=840>

**Acceptance:** Plazas show their real surface (gravel, macadam or plank as the sources say) with wear where crowds walk. Doors have panels and hardware, windows show glazing bars and some depth, and no wall sparkles at arm's length.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4614, T-4615, T-4616, T-4617, T-4618, T-4619, T-4620, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631, T-4632.

## Completion (2026-12-25, PR 3292)

https://github.com/kevinrhaas/chicago/pull/3292

**93-12, walls at arm's length.** The photographed surfaces are 512-pixel scans laid at real size. Within about a metre one scan pixel covered many screen pixels and its relief broke into sparkling facets. Up close the scan is now read smoothly, its relief falls away, and a fine grain takes its place. The Leather Building's wall and an Intramural trestle post (93-14: on today's dev the posts were already dark timber, and their fault was this same sparkle, not a brick stripe):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4aea6b746bf966166e5dd105dd6ad9c19812b9b5/evidence/T-4621/01-walls-close.jpg?raw=true" width=840>

**93-11, windows and doors.** The halls already had panelled doors, glazing bars and reveals. The flat windows were on the hotels, university halls, stands and smaller pieces: each is now a sash with a meeting rail or a grid of lights, a reveal, and a blind or curtains behind some. The drab rectangles that read as bricked-up openings are windows with the blind drawn. The halls' doors gain brass pulls on plates and three hinges. Hotel Ingram and a door of the Manufactures Building:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4aea6b746bf966166e5dd105dd6ad9c19812b9b5/evidence/T-4621/02-windows-doors.jpg?raw=true" width=840>

**93-07, the ground.** Asphalt, macadam and gravel show their aggregate at its own size, and the ground is darker and smoother in drifts where the crowd is thickest. The Midway's roadway and the streets take the macadam's stones and the same tread. No joints were added, because the Court's walks were jointless (T-4417). The Court of Honor, then the Midway's roadway:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4aea6b746bf966166e5dd105dd6ad9c19812b9b5/evidence/T-4621/03-ground.jpg?raw=true" width=840>

**93-15, the sun and the clouds.** The clear gap kept round the sun is deliberate; its edge now follows the cloud field instead of being a circle (broken sky):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4aea6b746bf966166e5dd105dd6ad9c19812b9b5/evidence/T-4621/04-sun-gap.jpg?raw=true" width=840>

Phone size (390×780, light detail), after:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/4aea6b746bf966166e5dd105dd6ad9c19812b9b5/evidence/T-4621/05-phone-390x780.jpg?raw=true" width=840>

**Not done.** No interior shows behind any glass: a generic interior behind the halls' wall glass was tried and dropped, because it would have been invented and would not match the interiors that are modelled. The window sashes are full detail only, so on phones those windows stay flat glass. The change on the Court's asphalt is deliberately quiet.

**Reconstructed.** L-1893-window-panes-4621, L-1893-door-hardware-4621, L-1893-paving-tread-4621, L-1893-close-grain-4621. No source fixes these windows pane by pane, the doors' hardware, the stone sizes or where the paving was worn.

**Checks.** `node tools/test_surfaces_4621.mjs` passes; walked on a GPU at 1600×900 full and 390×780 light with no problems and no frame faults. The full gate could not run on the Mac, so CI on the PR is the proof.

## Second round, 2026-12-25: the two things left undone (PR 3307)

The owner, on the "Not done" paragraph above: "Fix this nothing shows behind glass, and phones keep flat windows." Both are done in [PR 3307](https://github.com/kevinrhaas/chicago/pull/3307), which lands after batch PR 3296. Each picture is before | after at 10:30.

**A room behind each window.** The view through a pane now runs into a room: papered walls with a dado, a door and a picture, a ceiling with a gas pendant, a floor, one piece of furniture, and a plant just inside some windows. Hotel Ingram:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/65c4c1b63164cdcd6b91a74c2c3af6176ef2c5a9/evidence/T-4621/06-rooms-hotel-ingram.jpg?raw=true" width=840>

The World's Inn:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/65c4c1b63164cdcd6b91a74c2c3af6176ef2c5a9/evidence/T-4621/07-rooms-worlds-inn.jpg?raw=true" width=840>

**A hall behind the halls' glass.** Behind the exhibition halls' wall glass and the Administration Building's: far windows bay by bay, a skylight over trusses, a gallery front on columns.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/65c4c1b63164cdcd6b91a74c2c3af6176ef2c5a9/evidence/T-4621/08-hall-behind-glass.jpg?raw=true" width=840>

**Stands, railway cars and cabins** show a shallow boarded space with the opposite window's daylight:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/65c4c1b63164cdcd6b91a74c2c3af6176ef2c5a9/evidence/T-4621/09-railway-cars.jpg?raw=true" width=840>

**Phones draw the windows and the rooms.** Before above, after below (390×780, light detail):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/65c4c1b63164cdcd6b91a74c2c3af6176ef2c5a9/evidence/T-4621/10-phone-390x780.jpg?raw=true" width=840>

**Cost on a phone.** 2.8 MB (8 bytes on each of 355,905 vertices) against 246 MB of vertex data in the 1893 scene; the same 1.52 million triangles drawn. Frame time on a real phone was not measured.

**Reconstructed.** L-1893-rooms-behind-glass-4621 and L-1893-hall-behind-glass-4621. No source shows the inside of these hotels; the hall is one section for every building and does not match the five interiors modelled behind open doors.

**Still as it was.** A lit hall's windows after dark glow as one cream sheet, which covers the view. Each window has a room of its own.

**Checks.** `node tools/test_surfaces_4621.mjs` passes; walked on a GPU at 1600×900 full by day and at 22:00, and at 390×780 light, with no problems and no frame faults. The full gate could not run on the Mac, so CI on PR 3307 is the proof.

