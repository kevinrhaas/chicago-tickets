---
id: T-4834
title: 1871 stays in arrival past ten minutes in 64-bit Edge after 1904
state: open
epic: META
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-30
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

## Reproduction

The check of 1904 then 1871 on the physical Vostro 3681 (8 GB, Intel UHD 630, USB HDD) used 64-bit Microsoft Edge 159.0.4402.78 on Windows. Separate automation profile, plain dev@8a2006c7f, cache and site data cleared before each navigation. No forced device or detail. Five readings before launch showed 94–99% idle, queue 0 and at least 2,686 MB available.

1904 passed in 267 s, remained in the correct world for 30 s and reported live WebGL. 1871 still reported visible arrival and “Setting the time dial” after 601 s. No crash or page error. Ground took 310.6 s (112.4 to 423.0), interaction began at 426.0 s, and the people phase ran from 433.0 to 495.8 s. The last page sample had 49 programs, 496 geometries and 983 textures. Peak renderer private memory 1,931 MB across 274 samples. The last six disk samples showed 0% idle and queue 12–23.

This is a pre-entry failure in Edge. On the same release build the Win32 Chrome sequence passed 5/5 including both 1871 post-entry readings (T-4833). Compare the earlier ground delay in T-4831. The 600 s comparison limit comes from the PC checker.

## Acceptance

Measure ground preparation and shader progress under disk pressure. Run 1904 and 1871 consecutively with cold site data in 64-bit Edge on the same low-power PC. Record load times, frame gaps, disk pressure and exceptions. Both should reach ready within 600 s, enter at spawn and return the correct world with live WebGL after 30 s. Preserve the passing 32-bit Chrome path.
