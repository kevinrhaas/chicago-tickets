---
id: T-3862
title: Cloud play on a Mac: holding a key (A to walk) opens the macOS accent picker over the stream
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-11-28
closed: 2026-11-29
pr: 2471
claimed_by: run 11/28/2026, 10:40:23 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-29T06:07:40Z
claimed_run: null
claimed_at: 2026-11-29T04:40:24.671Z
decision: null
decision_answer: null
---

Cloud play on a Mac: holding a key (A to walk) opens the macOS accent picker over the stream.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

**Acceptance:** (a) On a computer with a fine pointer, the streamer's keyboard field (#overlayInput, Selkies 2.2.1 ws core) is read-only, so macOS offers no press-and-hold accents; every key still reaches the streamer (it reads keydown, not the field's text). (b) A touch screen keeps the editable field for its on-screen keyboard. (c) session.sh adds the script to the container's page after its web server starts.

Owner, 2026-11-29: "when i use cloud i get this i think click a brings it up or something?" (screenshot of the macOS accent picker over the stream).

