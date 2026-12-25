---
id: T-4583
title: Furnish the Glessner house rooms: open its main first-floor rooms and place the wing chair and partners desk
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3247
claimed_by: run 12/24/2026, 12:48:09 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:02Z
claimed_run: null
claimed_at: 2026-12-24T18:48:10.904Z
decision: null
decision_answer: null
---

Furnish the Glessner house rooms: open its main first-floor rooms and place the wing chair and partners desk.

Stream 9 of the ten furniture-collection streams. Kevin, thread "Assess Tripo and AI 3D for higher fidelity",
2026-12-24 18:18Z: "Keep at it and work 10 streams in parallel"; on the card "Run these ten furniture streams in
parallel, each with its own ticket?" (18:20Z) he chose **"Run all ten"** (one ticket per stream, own thread and PR).
Brief: /mnt/project-files/ai3d-pilot-2026-12-17/ten-streams/BRIEF.md.

**Scope.** Glessner House (`glessner_house`) is named in `interiors/shells/1904.json` `not_exported` as an authored
landmark, so 1904 visitors cannot go in. Author its principal first-floor rooms as an interior plan placed where the
town draws the house, entered by the Prairie Avenue front door: the vestibule and its flight up to the main hall,
the main hall with the principal stair, the library (NE corner), the parlor and the dining room with its bay.
Plan from HABS IL-1015 sheet 2 (1963 measured first-floor plan, public domain) and J. J. Glessner's *The Story of
a House* (1923, as transcribed in the HABS data pages) for which room is which and what stood in it. Furnish them
with the held AI-3D Glessner wing chair and partners desk (`glessner-held/`) and the 1904 collection pieces.
Glessner House's own photographs are not used (descriptions only).

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- In 1904 on a computer, a visitor walks in by the Prairie Avenue door, climbs to the main hall and walks the hall,
  library, parlor and dining room; the rooms pass `validatePlan` and stand inside the house's walls.
- The library holds the partners desk at its centre and the wing chair, both from their GLBs (procedural models on
  phones and the light tier); every seat faces the room (`test_interiors_models.mjs`).
- Room positions, sizes, doors and windows follow sheet 2; what is reconstructed is named in a `docs/LIBERTIES.md` entry.
- Site budget and source-index budget unchanged or within their limits; GLBs hosted on the media host, not in the site.
- Before/after pictures (desktop and phone) inline in the PR and in this ticket's completion note.
- Leftovers listed in the completion note, no follow-up tickets.

## Completion note (2026-12-24, PR #3247)

In 1904 the Prairie Avenue door of the Glessner House opens on its principal floor: the entrance and its ten
risers up to the hall, the hall with its bow and fireplace, the library (alcove, bookcases, fireplace), the
parlour, the dining room with its bay, the corridor along 18th Street and the main stair to the upper hall.
The library holds the partners' desk at its centre and the green leather wing chair, both from their GLBs.
Plan: `interiors/lib/glessner-1904.mjs` from HABS IL-1015 sheet 2; liberty L-1904-glessner-rooms-4583.
Glessner House's own photographs were not used. Site 793.5 MB (GLBs on the media host); no new source records.

**Before** (the door opened on a dark vestibule):

![before](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/before_door_open.jpg?raw=true)

**After**:

![door open](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_door_open.jpg?raw=true)

![library, partners' desk and wing chair](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_library_desk_wing_chair.jpg?raw=true)

![library bookcases](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_library_bookcases.jpg?raw=true)

![entrance steps](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_entrance_steps.jpg?raw=true)

![hall fireplace](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_hall_fireplace.jpg?raw=true)

![hall bow](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_hall_bow.jpg?raw=true)

![parlour](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_parlour.jpg?raw=true)

![dining room bay](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_dining_bay.jpg?raw=true)

Phone (390×780):

![phone, library](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_phone_library.jpg?raw=true)

![phone, dining room](https://github.com/kevinrhaas/chicago-evidence/blob/f2e7faffa16ef651514b54819d066aa505adc5f1/evidence/T-4583/after_phone_dining.jpg?raw=true)

**Leftovers (listed, no follow-up tickets):** furniture positions and wall thickness are reconstructed (rooms stand
1.25 ft inside the outer faces); the mantel fireplaces are the procedural ones; the 1904 dressing kit adds brooms
and coat pegs as in every Prairie house; the shell cut boxes are rectangles, so bits of bay and bow masonry can be
cut from some windows; kitchen wing, south wing, courtyard and bedrooms stay shut and the court door is a glazed
opening; the entrance looks dim from the street; shell cut boxes of one landmark now cut together, which also
applies to 1871 landmarks with parts.
