---
id: T-4583
title: Furnish the Glessner house rooms: open its main first-floor rooms and place the wing chair and partners desk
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
claimed_by: run 12/24/2026, 12:48:09 PM CT
blocked_on: null
needs_bake: false
closed_at: null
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
