---
id: T-4675
title: A whole year as an Unreal app: package one year's tiles as a Mac app, walk it, and set the method for all seven scenes
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

A whole year as an Unreal app: package one year's tiles as a Mac app, walk it, and set the method for all seven scenes.

Kevin, 2026-12-27: "All years including 1933 and 1893 should also be deployed in unreal also"

So far only 400 m blocks of a year have been packaged (Mac preview 0.2.0 is one). This ticket packages one whole year first.

**Acceptance:**
- One year's whole tile level is packaged as a Mac app from a commit whose checks passed, with a receipt and a checksum.
- The app is built from the whole-year tiles, not from `export_web_slice.mjs`, and includes the stone blocks along the lake that preview 0.2.0 lacks.
- Tiles load and unload on a walk of at least 800 m with no hole in the ground and no stop at a tile edge. Frame time and memory are recorded.
- The app's size is written down, with what it means for a download.
- The written method covers all seven scenes: 1812, 1835, 1871, 1893, downtown 1893, 1904 and 1933. One bounded ticket is filed for the others.
- Nothing goes to testers without Kevin's word for that app.
