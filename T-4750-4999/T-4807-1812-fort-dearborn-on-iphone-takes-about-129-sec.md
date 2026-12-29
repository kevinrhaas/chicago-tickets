---
id: T-4807
title: 1812 Fort Dearborn on iPhone takes about 129 seconds to open after Play Here and shows a misleading ETA
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-29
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

## Environment

Dev Chicago 4D on an iPhone via mirroring, build `dev@ce410a191` (Dec 29, 2026, 4:16 PM CT). One observed run. Network conditions and cache state are unknown.

## Steps to reproduce

1. From Home, select **1812 Fort Dearborn**.
2. Tap **Play Here** and start timing.
3. Watch the arrival screen’s download progress and time estimates until the scene and Home panel appear.

## Observed behavior

The scene and Home panel appeared about **129 seconds** after tapping Play Here. The load completed. Progress advanced in large jumps separated by long waits. It showed 15.4/21.4 MB, then 18.5/21.4 MB, then 22.1/22.5 MB about 100 seconds after the tap. The screen said “under a minute” and later “almost there” well before the scene appeared.

## Expected behavior

The scene should open promptly. Progress should update regularly, and the ETA should reflect the time remaining until the scene is ready. If the remaining time is uncertain, the screen should avoid promising imminent arrival.

## Acceptance

Repeat this path on iPhone with network and cache conditions recorded. Compare tap-to-scene times under equivalent conditions, demonstrate a shorter wait, and check the displayed progress and estimates against the actual time to the Home panel.

Related work includes T-3758, closed in November for download progress and ETA.
