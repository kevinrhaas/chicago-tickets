---
id: T-4807
title: 1812 Fort Dearborn on iPhone takes about 129 seconds to open after Play Here and shows a misleading ETA
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-31
pr: 3517
claimed_by: run 12/30/2026, 8:18:35 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T07:32:26Z
claimed_run: null
claimed_at: 2026-12-31T02:18:36.414Z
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

## Follow-up observation — 1871 The Great Fire

One run after relaunching Dev Chicago 4D on the same iPhone via iPhone Mirroring, build `dev@ce410a191`. All times are UTC.

- **About 22:40:45** — Selected **1871 The Great Fire** and tapped **Play Here**.
- **22:41:16** — The arrival screen showed **23.8/33.2 MB** and “under a minute”.
- **22:42:21** — About 96 seconds after Play Here, the arrival screen still showed countdown year **1884** and **35.5/36.7 MB**. The scene had yet to render, 65 seconds after the “under a minute” estimate.
- **About 22:43:43** — Roughly **178 seconds after Play Here**, the arrival screen showed year **1874**, **35.6/36.7 MB** and “about 2 min at this speed”. The displayed download stayed around 35.5–35.6 MB for roughly 80 seconds while the countdown and tips continued to change.
- **About 22:43:50** — The leave confirmation appeared after the tester tapped **All Destinations** to stop waiting.
- **22:43:51** — The tester tapped **Return**. The year picker appeared around **22:44:01**.

The tester deliberately exited before the 1871 scene rendered. Whether or when the load would have completed is unknown. Progress advanced in chunks, and the displayed total grew from 33.2 MB to 36.7 MB. No page-stop banner appeared during this observation.

All response times were observed through iPhone Mirroring and cannot be attributed to the app alone. Network conditions, cache state and the cause of the delay are unknown. This single run does not establish a hard hang.

## Follow-up observation — 1904 Prairie Avenue progress after the year-picker reset

On `dev@ce410a191` via iPhone Mirroring, the tester selected **1904 Prairie Avenue** in the year picker and tapped **Play Here** around **23:07:22 UTC**. The arrival screen reset around **23:07:28 UTC**, as recorded in [T-4808](T-4808-iphone-jump-from-1812-to-1835-river-settlement-s.md).

- Around **23:07:46 UTC**, the screen showed **41.5/62.5 MB** and “under a minute”.
- Around **23:08:45 UTC**, about **59 seconds later**, the screen again showed **41.5/62.5 MB**. The ETA had changed to “about 2 min at this speed”.
- By **23:09:21 UTC**, the displayed download had advanced to **44.4/62.5 MB**.
- By about **23:10:04 UTC**, the home panel appeared over the rendered scene and read **“You're on Prairie Avenue, summer 1904”**. The **506 ms** page-stop banner remained visible.

The scene appeared about **162 seconds after Play Here** and **156 seconds after the observed reset**. The countdown year and tips continued changing between the two identical progress readings. Progress later advanced and the scene rendered, so these readings do not establish a hard hang. Network conditions, cache state, mirroring conditions and the cause of the delay remain unknown.

## Reopened 2026-12-30 after PR #3497

iPhone Mirroring · dev@a75ae5fd8 · Ready / Light Detail. Single session. Input delivery, network and cache conditions unverified.

Picker 1812 rendered by 46 s. After Depart 1893 → 1871 at 14:58:15 UTC and a page stop (T-4808), progress showed 16.6/22.1 MB at +29 and +42 s, 27.6/27.7 MB from +76 to +201 s in samples while the countdown moved, then 36.2/36.7 MB at +220 s. Home appeared by +248 s. Elapsed appeared during slow work. Depart 1871 → 1904 at 15:03:01 showed about 7 min at +10 s, elapsed at +23 s, about 2 min at +101 s, Home by +142 s without an observed stop. Investigate the long wait and late total changes. Keep feedback accurate through non-transfer work and compare times on phone.

## Local candidate for PR #3505 · 30 December 2026

Phone readout now shows elapsed time, completed wire bytes and the active task. Independent room and street reads overlap. With a simulated 150 ms per JSON request the isolated 1871 room-library load used nine requests both ways and took 842 ms before and 306 ms after. This does not measure device arrival time or establish why the original jump took so long. Repeat 1812, 1893 → 1871 and 1871 → 1904 on the candidate.

All four local gate parts and the staged mobile and desktop smoke runs passed. Physical iPhone confirmation is still required before production.

## Reopened 2026-12-30 after PR #3505

iPhone Mirroring · dev@a0a7a2985 · Dec 30, 2026 1:36 PM CT. Picker recommended cloud play. Selected Play Here on Light Detail. Wi-Fi icon visible. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

Picker → 1812 Fort Dearborn → Play Here at 19:54:54 UTC. ARRIVED visible by 19:58:04, still on that screen at 19:58:12. First observed Home and rendered surroundings at 19:58:15, about 201 seconds after Play Here. Free roam showed the fort. No observed page-stop banner or reset. This completed, with a long wait.

The startup placeholder briefly showed Time left / Working it out. Active loading showed elapsed time and a preparation stage with no speculative ETA or shifting total. Sampled 15.4 MB from +26 to +67 seconds while Buildings changed to Streets. 22.2 MB and First View from +114 to +170 seconds in samples, with countdown at 1813 for much of that time. Tips and elapsed time continued. Display reported memory saver on and 0.0 MB from this device. The prior 46 s sample was under different conditions. Investigate the remaining time to a usable scene, separating transfer, preparation and presentation. No specific bottleneck established.

## 1893 to 1871 · dev@a0a7a2985 · iPhone Mirroring · Dec 30 UTC

After reaching Grand Basin, free roam → Navigator → Home → Other years → 1871 → Depart at 20:25:09.6. Screen showed 18.6 MB Scene by +15 s. Fresh 2026 Preparing your arrival by +40 s, page stop banner by +44 s. No further phone input before restart. Last read 32.9 s into the interrupted visit, latest recorded phase Buildings. Copied details during automatic retry.

Retry showed 11 MB Buildings at +52–79 s, 22 MB Streets at +123–228 s and 32.3 MB First View at +250–374 s in samples. Elapsed restarted with the retry. No speculative ETA seen during active loading. ARRIVED by 20:31:27, Home by 20:31:35 (about 385 s from Depart, about 345 s from observed reset) with the banner. Card, confirmation and first Home matched 15 July 1871, before any chapter selection. No hard hang or cause established. Mirroring and varying conditions prevent attributing the difference from the earlier 248 s sample to the build.

See T-4808 for the copied record.

## Local candidate checks · December 30, 2026 · awaiting full gate

Candidate shares a bounded link queue across layers during First View and skips empty compilation waits. Paired local Chromium Light touch tests at 430 × 874 with ANGLE Metal, final preparation loop in ms (baseline → candidate): 1812 691 → 410 and reverse order 577 → 439, 1871 3495 → 1384, 1933 1818 → 1584. Same final shader key sets (69, 134 and 131). Full ready times varied in both directions (ms): 1812 6519 → 7293 and 6718 → 6222, 1871 15717 → 15285, 1933 7778 → 8192. No page errors. These isolated improvements do not establish an end-to-end speedup or explain the phone wait. Retest all three years on the physical phone.

## Reopened 2026-12-31 after PR #3512

iPhone Mirroring · dev@8a2006c7f · Dec 30, 2026 7:47 PM CT. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

After a device restart, the picker recommended cloud play. Selected 1812 Fort Dearborn → Play Here (Light Detail) at 02:10:13.311 UTC. Arrival read Apple GPU, four cores and 79 Good. Download read 15.3 MB at Buildings from 02:10:35 to 02:11:05. It showed 22.1 MB / First View from 02:12:01 to 02:12:49. The last two samples showed elapsed 2:21. Transition visible by 02:13:00 and Home with the correct Fort Dearborn title by 02:13:10.180, about 177 seconds after Play Here. No observed restart or speculative ETA during this load. The wait persists on a build including #3512. This uncontrolled observation cannot establish improvement or regression. The first subsequent jump separately retried (T-4808).

## Device check 2026-12-31 after PR #3517

iPhone 15 Pro Max via Mirroring · dev@f7fd99470 · Dec 31, 2026 2:17 AM CT · Ready / Light Detail. One session. Timings are sample bounds. Input delivery, network and cache conditions uncontrolled.

After Dev Chicago 4D relaunch, 1812 Fort Dearborn → Play Here at 08:31:38.949 UTC. Loader showed 3.9 MB Terrain, 11.1 MB Buildings, 14.6 MB Streets and 17.2 MB Trees. Home visible by 08:32:33.275 (within 55 s). Correct Fort Dearborn title and rendered exterior. No speculative ETA, page-stop banner or shader stall observed in this sample. Compare the earlier 177 s sample without inferring causation. Jumps tracked under T-4808.
