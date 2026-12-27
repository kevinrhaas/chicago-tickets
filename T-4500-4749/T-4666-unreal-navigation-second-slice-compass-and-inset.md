---
id: T-4666
title: Unreal navigation, second slice: compass and inset map, route travel and pace, year and time, confidence view
state: blocked-tech
epic: PIPELINE
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: null
pr: null
claimed_by: null
blocked_on: Unreal on the owner's Mac only (UE 5.8.2, renderers/unreal/web_slice); worked from the Unreal thread, not by the remote web worker
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Unreal navigation, second slice: compass and inset map, route travel and pace, year and time, confidence view.

Follows T-1475 (map, search, place cards), which asks for exactly one bounded successor. Parent: T-1356. The rows and their native status are in `docs/unreal/WEB-INTERACTION-INVENTORY.md`.

**Executor: LOCAL / QUALIFIED UNREAL ONLY.** A remote worker may prepare data, but completion needs a packaged build tested on the Mac.

**Acceptance:** in a packaged slice app, on foot:
1. A compass and an inset map that match the web's orientation and player marker, readable at 960x600 and 1920x1080.
2. A route to a chosen place, followed on foot at the web's paces. A jump stays separate and is named as a jump.
3. The year, date and hour of the scene are shown from the slice's own record. Nothing offers a year the app does not hold.
4. A confidence view that colours buildings by the grade in the place file; a missing grade stays missing.
5. The existing 12 map checks still pass, and new checks cover each item above without taking the Mac's mouse or keyboard.
6. The inventory rows are updated. What is not done is listed for the next slice.

Also look at: the first click in a streamed page swings the view by about 218 degrees, and two card texts for the Glessner House still contain a file name ("glessner entry /.md").
