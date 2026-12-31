---
id: T-4834
title: 1871 stays in arrival past ten minutes in 64-bit Edge after 1904
state: done
epic: META
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3519
claimed_by: steward/t4834-edge-arrival
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T05:45:15Z
claimed_run: null
claimed_at: 2026-12-31T03:43:16.620Z
decision: null
decision_answer: null
---

## Reproduction

The check of 1904 then 1871 on the physical Vostro 3681 (8 GB, Intel UHD 630, USB HDD) used 64-bit Microsoft Edge 159.0.4402.78 on Windows. Separate automation profile, plain dev@8a2006c7f, cache and site data cleared before each navigation. No forced device or detail. Five readings before launch showed 94–99% idle, queue 0 and at least 2,686 MB available.

1904 passed in 267 s, remained in the correct world for 30 s and reported live WebGL. 1871 still reported visible arrival and “Setting the time dial” after 601 s. No crash or page error. Ground took 310.6 s (112.4 to 423.0), interaction began at 426.0 s, and the people phase ran from 433.0 to 495.8 s. The last page sample had 49 programs, 496 geometries and 983 textures. Peak renderer private memory 1,931 MB across 274 samples. The last six disk samples showed 0% idle and queue 12–23.

This is a pre-entry failure in Edge. On the same release build the Win32 Chrome sequence passed 5/5 including both 1871 post-entry readings (T-4833). Compare the earlier ground delay in T-4831. The 600 s comparison limit comes from the PC checker.

## Acceptance

Measure ground preparation and shader progress under disk pressure. Run 1904 and 1871 consecutively with cold site data in 64-bit Edge on the same low-power PC. Record load times, frame gaps, disk pressure and exceptions. Both should reach ready within 600 s, enter at spawn and return the correct world with live WebGL after 30 s. Preserve the passing 32-bit Chrome path.

## Isolated repeat and longer observation on the same build

On dev@8a2006c7f a fresh 1871 Edge visit after five disk samples at 86–99% idle and queue zero also missed 600 s. Ground improved from 310.6 s to 162.8 s, yet the interaction phase was still active at the deadline. The last frame sample showed 80 programs. The longest gap in the page's samples was 8.3 s. Peak private memory was 2,212 MB, with 274 samples. No page errors or observed crash.

A separate timing run after five more readings of 90–100% idle and queue zero watched past the cutoff and kept the failure verdict. Ready at 685.58 s, spawn entry acknowledged at 738.78 s, final evaluation requested at 768.79 s and returned at 782.62 s. The result was the correct 1871 world, Balanced, weak, 64-bit, WebGL live, two job workers and two transcoders, no errors and no crash. Private memory peaked at 2,117 MB across 365 samples. Ground took 180.9 s, interaction 434.6 s. The longest gap between c4d.blackbox.last.t samples was 55.27 s around arrival. These sample gaps are not direct measurements of main thread blocking. The disk returned to 0% idle under load.

The same 64-bit build can reach the correct scene, but it was too slow to pass the ten-minute comparison in three attempts. Ground preparation alone does not explain the delay. Compare the time spent compiling the first view, uploading it and drawing the first frame. Separate wall-clock delay under paging from actual work before changing shader concurrency or visitor settings.

## Trials on the Vostro

[PR #3519](https://github.com/kevinrhaas/chicago/pull/3519) uses one job worker and one texture worker with paced uploads and shadow work in 1871 on weak 64-bit desktops. No forced settings. Win32 keeps its existing behavior.

The dev@8a2006c7f serial shader diagnostic spent 459 s preparing first-view programs and became unresponsive. Preparing only the opening view reached ready in 634 s but did not enter. Neither change is in the PR. With paced work on the same base, the 64-bit Edge 159 trial reached ready in 561 s, entered 63 s later and returned the live 1871 world after 30 s. Balanced detail, one worker each, 1,823 MB peak renderer private memory. The local program tests passed 104 checks. The paired check and final preview checks remain separate.

## Paired checks on the physical PC

PR #3519 passed the full gate and the moving frame and upload checks. Edge with its two candidate scripts over dev@b4ad48235 passed both years. 1904 reached ready at 234 s and 1871 at 460 s. Entry took another 19 s and 49 s. The largest gaps between frame samples were 12.4 s and 29.0 s. Both kept live WebGL in the correct world. No page errors. Disk idle was 0% in 20 of 51 readings.

The unmodified published preview dev@007826cbd passed [all six cloud checks](https://github.com/kevinrhaas/chicago/actions/runs/52911107386). The first unmodified Edge pair on that preview missed the deadline on the Vostro. Five baseline samples showed 95–100% idle, queue 0, 2,325–2,343 MB available. 1904 was ready at 316 s and entered 79 s later. 1871 was still in arrival at 601 s. The scene phase began at 56.5 s, ground took 137.1 s and interaction began at 248.4 s. It reached 136 programs, 1,076 geometries and 1,057 textures with priming enabled. Peak renderer private memory was 1,982 MB for 1871. The largest frame sample gaps were 18.9 s and 20.4 s. There was no crash or exception. The deadline is still at risk under paging even though the per-layer work advanced much farther than before.

## Repeat after T-4808

On dev@0ce3c2da4 the Edge pair began after 99–100% idle and queue 0 with at least 2,456 MB available. 1904 passed in 330 s with an 18.2 s maximum gap between frame samples. 1871 stopped responding. Last answer at 548 s, ground 188.0 s and 200 shaders released. The final frame record has 136 programs, 952 geometries and 1,024 textures. Maximum interval between received frame samples was 9.0 s with a further 46.7 s silent until the checker recorded failure. Private renderer peak 1,752 MB. No crash or page errors. The 32-bit visit at the same point is recorded on T-4831.

A separate diagnostic on dev@5e20100be with linkwidth=4 reached 136 programs and 882 geometries but missed the 600 s limit too. Do not raise the default link count based on this result.
