---
id: T-3867
title: An in-town season change regrows the forest at the boot's 12 ms a frame, so trees take minutes to turn on a slow frame (Settings, jaunts, spot links)
state: done
epic: META
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-29
pr: 2494
claimed_by: run 11/29/2026, 9:29:37 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-29T20:42:50Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/46277851565
claimed_at: 2026-11-29T15:29:38.292Z
decision: null
decision_answer: null
---

An in-town season change regrows the forest at the boot's 12 ms a frame, so trees take minutes to turn on a slow frame (Settings, jaunts, spot links).

**Acceptance:** a Season chosen once the town is up (Settings, a jaunt's hold and its restore, a spot link's `season=`, and the re-grow a Scene detail switch chains on) re-grows the three woody layers it rebuilds — the grown woods (trees.js `setSeason`), the parkway trees (street-trees.js `setMode`) and the front-yard plantings (front-yards.js `setSeason`) — on the in-town 40 ms-a-frame checkpoint the Scene detail switch already builds on, not the boot's 12 ms one; the two Seasons applied during boot keep the boot's checkpoint. Each layer takes a `checkpoint` per call and falls back to the one it was built with, and a Node check proves each layer yields on the checkpoint it was handed, and that main.js hands the in-town one on every in-town path and the boot one on the boot paths.
