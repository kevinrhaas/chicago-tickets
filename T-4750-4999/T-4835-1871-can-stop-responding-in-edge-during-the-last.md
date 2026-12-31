---
id: T-4835
title: 1871 can stop responding in Edge during the last uploads when Windows is paging
state: done
epic: META
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-31
closed: 2026-12-31
pr: 3520
claimed_by: steward/t4835-1871-uhd-arrival
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T13:25:32Z
claimed_run: null
claimed_at: 2026-12-31T09:35:56.624Z
decision: null
decision_answer: null
---

## Reproduction

Follow-up to [T-4834](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-4750-4999/T-4834-1871-stays-in-arrival-past-ten-minutes-in-64-bit.md). On the Vostro 3681 (8 GB, Intel UHD 630, USB hard disk), 64-bit Edge 159.0.4402.78, start after the disk settles. Clear cache and site data before each visit. Run 1904 then 1871 with the default settings on the published dev preview.

- dev@007826cbd, 1904 passed at 316 s. 1871 was in arrival at 601 s with 136 programs, 1,076 geometries and 1,057 textures at the end of the trace. Ground took 137 s. The previous code had reached only 49 programs on the same test. The PR candidate pair had passed at 234/460 s.
- dev@0ce3c2da4, 1904 passed at 330 s. 1871 stopped responding with the last page answer at 548 s, ground 188 s and 200 shaders released. The last frame samples show 136 programs and an increase from 516 to 952 geometries, followed by 46.7 s of silence before the checker failed the visit. No reported errors or crashes. Peak private renderer 1,752 MB. The system disk was saturated at the end. The test began with 99–100% idle and at least 2,456 MB available. Win32 showed similar symptoms on T-4831.
- dev@5e20100be, a separate 1871-only linkwidth=4 diagnostic missed the deadline. Do not change the default based on that trial.

## Acceptance

Identify the last blocking work before the first world draw under paging. Keep the current content, user settings and deadlines. Verify the cold Edge pair on the same PC with unmodified preview scripts and the same build for both visits. Record timing, disk and memory pressure, verify 30 s of the correct world with live WebGL and no errors, and repeat the Win32 release sequence.

## Comparison

On dev@f7fd99470, selecting Light for 1871 in an isolated test profile gave 421 s in Win32 Chrome (1,471 MB peak private) and 537 s in Edge x64 (1,443 MB peak private). The paired 1904 visit stayed at Balanced and passed in 382 s. Both 1871 readings were in the right world with WebGL intact 30 seconds after entry. On this machine Balanced stalled in the last uploads in both browsers. Try the existing Light setting automatically for the affected renderer and year when no detail preference is saved. Keep the actual content including people and transport, and verify the unmodified visits separately.

## Automatic choice trial on 31 December

The two scripts from PR #3520 over dev@f7fd99470 passed 1904 at Balanced in 416 s. The page reported ANGLE (Intel, Intel(R) UHD Graphics 630 (0x00009BC8) Direct3D11 vs_5_0 ps_5_0, D3D11). With no saved settings the 1871 visit started the scene phase at 158.9 s, took 148.2 s for ground and was still in interaction at 601 s. No crash. The last sample showed 249 geometries, 486 textures, 62 programs and 488 MB heap. Maximum sample gaps were 21.8 and 21.1 s. Five samples before launching were 96–99% idle with queue zero and 2,053–2,068 MB available. During the pair 65 of 69 disk readings had zero idle. No merge on this evidence.

## Isolated automatic trial

The #3520 automatic selection did not pass the physical acceptance checks. With both proposed scripts over dev@f7fd99470 and no saved preference, Edge 1904 passed at Balanced in 416 s. In 1871 the scene phase began at 159 s and the visitor was still in arrival at 601 s. 65/69 disk samples showed zero idle. A separate 1871 visit after the disk settled began the scene in 13.9 s and got as far as shader priming, then stopped answering after 568 s. Peak renderer private memory was 1,385 MB. No crash or page error. There was no post-entry read to verify the actual tier. Do not count the earlier forced Light trials as default passes.

The first profile check passed and all 25 local device checks passed. The full gate and renderer workflow still need to run on a candidate that passes both physical checks. A second pre-existing Edge session was using about 2 GB on the 8 GB PC by the end of the runs. It was left open. Recheck with more memory available and trace the first world draw if it still stalls. Preserve the visitor's saved settings and the 600 s limit.

## Physical validation on 31 December 2026

The owner requested that the separate Edge session be closed. After it exited, available memory rose from 1.5 to 4 GB on this Vostro. Edge and Chrome ran separately after five quiet readings with a zero disk queue. The test served the exact two PR JavaScript blobs at 37cf07398 over the unmodified remainder of dev@f7fd99470, with cold site data per visit and no saved settings. All seven visits selected Balanced in 1904 and Light in 1871, entered at spawn, and returned the correct world with live WebGL and no errors after 30 seconds.

| Browser | Result | 1904 ready (s) | 1871 ready (s) | Maximum private renderer MB |
| --- | --- | --- | --- | --- |
| Chrome 159.0.8154.112 Win32 | 5/5 | 196, 180, 179 | 349, 340 | 1,584 |
| Edge 159.0.4402.78 x64 | 2/2 | 180 | 577 | 1,811 |

Win32 stayed at one job worker and one transcoder with a peak virtual size of 2,966 MB. Edge used two of each in 1904 and one of each in 1871. Maximum intervals between frame samples were 6.7 and 8.5 seconds. Idle time was zero in 7/54 disk samples during Edge and 9/97 during Chrome. The longer 1871 Edge visit finished 23 seconds inside the unchanged limit. Earlier checks with a separate high-memory Edge session open failed during paging. The clean results cover the recovered PC, and cannot establish reliability under that heavier load.

## Published acceptance on 31 December 2026

[PR #3520](https://github.com/kevinrhaas/chicago/pull/3520) merged as cdf8834a9 after the [gate](https://github.com/kevinrhaas/chicago/actions/runs/52969683984) and [renderer checks](https://github.com/kevinrhaas/chicago/actions/runs/52969684081) passed. The changelog build [6296a4ab2](https://github.com/kevinrhaas/chicago/commit/6296a4ab29faf3253df06645effa719cf12abe72) passed [post-merge CI](https://github.com/kevinrhaas/chicago/actions/runs/52973120202) and the [six-year cloud check](https://github.com/kevinrhaas/chicago/actions/runs/52973170827).

On the Vostro 3681, 8 GB and Intel UHD 630, all seven cold visits to the published preview reported dev@6296a4ab2, with no local substitutions, forced device or saved detail setting. The separate Edge session was closed. The browsers ran one at a time. Every visit entered at spawn, held the correct world with live WebGL for 30 seconds and returned no errors or crashes.

| Browser | Passed | 1904 ready (s) | 1871 ready (s) | Peak renderer private MB by visit |
| --- | --- | --- | --- | --- |
| Win32 Chrome 159.0.8154.112 | 5/5 | 208, 146, 179 | 329, 338 | 1563, 1533, 1482, 1540, 1563 |
| Edge x64 159.0.4402.78 | 2/2 | 183 | 275 | 1784, 1774 |

The stock Win32 checker confirmed 32-bit routing and one job and one texture worker throughout. Peak virtual memory was 2,981 MB. Edge confirmed Balanced in 1904 and Light in 1871. Its maximum gaps between sparse frame samples were 6.1 s for each year, with 3.6 and 3.3 s after entry. These intervals do not measure FPS.

Before launching Chrome and Edge respectively, five disk samples showed 80–99% and 97–99% idle, no queue and at least 3,854 and 3,889 MB available. During the tests 7/89 and 3/34 readings showed 0% idle. Minimum available memory was 625 and 481 MB. The 600 s limit was unchanged. These passes cover the recovered PC. The [earlier failures](https://github.com/kevinrhaas/chicago-tickets/commit/bf49b62f7fd14902206b200e7da57acc820f099b) under heavier memory pressure are still relevant.
