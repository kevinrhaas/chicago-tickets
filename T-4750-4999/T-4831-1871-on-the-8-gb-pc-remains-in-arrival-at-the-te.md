---
id: T-4831
title: 1871 on the 8 GB PC remains in arrival at the ten-minute Win32 release limit
state: done
epic: META
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-31
pr: 3522
claimed_by: run 12/31/2026, 6:28:54 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T15:15:01Z
claimed_run: null
claimed_at: 2026-12-31T12:28:55.820Z
decision: null
decision_answer: null
---

## Observed on the dev preview, 30 December 2026

Run tools/pc_32bit_check.mjs --runs 1904x3,1871x2 against dev@a0a7a2985. Chrome for Testing 159.0.8154.112 win32 on the Vostro 3681, i5-10400, 8 GB, UHD 630. Run 4 (first 1871) read 32-bit, 1,120 MB script heap, weak profile, one job worker and one texture worker. Cold load failed to reach ready in ten minutes. Peak virtual 3,205 MB and private 1,952 MB. Page still responding after 589 seconds, no app error reported. This is separate from T-4829.

Page timing in seconds since navigation as reported by __chicago4d.boot.phases, rounded

| Phase | Start | End |
| --- | ---: | ---: |
| Scene | 7.8 | 39.7 |
| Terrain | 39.7 | 65.5 |
| Buildings | 65.5 | 117.7 |
| Ground | 117.7 | 326.3 |
| Flora | 326.3 | 326.7 |
| Interaction | 326.7 | pending at 589 |
| People | 328.0 | 346.1 |

At 589 s the distant-base measure had completed in 26.4 s, programWarm was still absent and boot-prime had no start mark. Check the compilation and upload steps between them. Disk pressure was high early in the session. Later samples during interaction had an empty disk queue. No attribution to a specific GPU or disk operation yet.

## Acceptance

Measure ground and the work before boot-prime on the same class of machine. Two 1871 cold arrivals must reach ready inside the existing limit, enter the right scene, hold the world with WebGL for 30 seconds and record the memory peak. Keep the 32-bit protection and actual content.

## Repeat on dev a0a7a2985, 22:19 UTC

The second 1871 cold load ended unresponsive, with renderer peaks of 3,204 MB virtual and 1,899 MB private. No page errors. The original checker also sets crashed for a pair of missed probes, so this is not a confirmed process crash.

The visible page reported 32-bit, profile cost 1.92 s. Scene finished at 25.3 s, terrain at 30.7 s, buildings at 72.9 s, ground at 200.0 s and people at 215.6 s. Interaction began at 200.4 s. At 431 s the released shader count was still 62, rising to 130 at 465 s and 174 at 491 s. At 491 s the page still reported arrival, no app error and no boot-prime mark. A later probe went unanswered. The machine again reported 0% disk idle during this visit. Both runs failed before the first playable frame, below the 3,450 MB virtual warning.

## Physical PC retest, 30 December 2026 CT

After the T-4829 three-pass retest, 1871 visit 1 (batch run 4) on dev@9c9a07445 passed in Chrome 159.0.8154.112 Win32. Time to ready was 447 s, renderer virtual/private peaks 3,227/1,837 MB. The 32-bit, 1,120 MB heap, weak profile used one job worker and one texture worker. The world held for the 30 s check.

The page reported scene complete at 18.3 s, terrain at 23.0 s, buildings at 60.0 s, ground at 181.4 s and people at 191.5 s. Interaction started at 181.5 s. At 402 s it was still in arrival. A short sampling profile around 400 s showed WebGLRenderer.compile through compileInTurn, shaderSource and program preparation among active stacks. The sampling profile includes idle time and does not attribute the entire delay to any one call. The released shader count increased from 62 at 422 s to 286 by 447 s. The disk was 99% and 84% idle in the two samples immediately before that profile.

Second visit on 9c9a07445 reached ready at 421 s and entered the world. Both loads met the ten-minute arrival limit. Run 5 lost the post-entry reading, so only 1 of 2 full visits passed. T-4833 records that later failure and concurrent disk pressure.

## 30 December 2026, 19:27 CT diagnostic

One instrumented visit on dev@da9b7ce42 with the proposed T-4833 main.js, upload-release.js and program-warm.js substituted locally via Playwright exhausted the ten-minute budget. The ground phase alone took 274.2 s (page time 88.5 to 362.7 s), before the new first-view staging code. The page was still responding at 601 s with 80 programs in the last frame sample, no page errors, priming false, and no opportunity to test post-entry behavior. Virtual/private peaks were 2,865/1,669 MB. Request interception can affect timing, so this is separate from the plain dev release checks. An earlier same-preview visit with Light explicitly selected and no script substitutions did pass at 426 s (2,702/1,432 MB).

## Single-build physical release batch, 30 December 2026 CT

1871 passed both consecutive cold visits in 478 and 466 s. Ground took 120.2 and 126.8 s. Interaction, which includes shader preparation and first draw, took 290.9 and 268.8 s. The sampled virtual/private renderer peaks were 3,191/1,899 and 3,031/1,855 MB. The slowest arrival was 122 s inside the 600 s limit.

Win32 Chrome 159.0.8154.112, Vostro 3681, 8 GB, UHD 630, plain dev@8a2006c7f on all five cold visits. Every visit entered the correct scene, held the world 30 s, and reported WebGL intact and 32-bit routing with no errors. The complete batch was 5/5. [T-4833 acceptance and disk readings](https://github.com/kevinrhaas/chicago-tickets/commit/83f0c2d04a316aaf3804e8f4a6c0ca5fbfffc13c).

## Win32 Chrome on 31 December, after #3519

The 8 GB Vostro ran the stock 1904x3,1871x2 sequence in Win32 Chrome 159.0.8154.112 from dev@0ce3c2da4. Five baseline samples were 98–100% idle with queue 0 and at least 2,610 MB available. 1904 passed in 302/253/225 s. Both 1871 visits lost responsiveness in arrival before the checker saw ready. Neither crashed or logged a page error. Last responses were at 509 and 569 seconds, with 200 and 220 released shaders and priming still false. Ground took 156.3 and 191.7 s. Peak renderer virtual/private MB were 3011/1811 and 2939/1750. At 07:17:35 UTC the PC had just 172 MB available and the disk had 0% idle with queue 11. T-4834 made no change in 32-bit pacing. The post-entry test from T-4833 was never reached for 1871.

## Further checks on 31 December

The second stock Win32 batch was also 3/5 and crossed two preview changes. 1904 passed at 276/236/233 s on 5e20100be. The 1871 visits on c2789b259 and f7fd99470 both stopped responding before entry, with the last answers at 530 s (216 and 194 released shaders). No page errors or crashes. Private peaks 1,872 and 1,753 MB. Windows had just 145 MB available in one sample. A separate 1871 run using the existing Light setting on f7fd99470 passed at 421 s and returned the correct world with live WebGL, 1,471 MB private, one job worker, one texture worker and the 96 MB transcoder limit. This is a diagnostic only. See T-4835 for the 64-bit Edge counterpart and proposed automatic setting.

## Published Win32 check after T-4835

On 31 December 2026 the owner requested that the separate Edge session be closed before retesting. After [PR #3520](https://github.com/kevinrhaas/chicago/pull/3520) merged, the stock pc_32bit_check.mjs passed all five visits on dev@6296a4ab2, one build, no script substitutions or stored detail overrides. The 8 GB Vostro started with 3,854–3,901 MB available and five readings at 80–99% disk idle with queue 0. The new automatic setting uses Light for 1871 on this GPU unless a detail choice is saved. The earlier trial against the exact PR scripts confirmed Balanced in 1904 and Light in 1871.

1904 reached ready in 208/146/179 s. 1871 reached ready in 329/338 s. Its virtual/private renderer peaks in MB were 2,793/1,540 and 2,807/1,563. All five visits entered at spawn, held the world for 30 s and reported the correct scene, live WebGL, 32-bit browser and one job and texture worker. No errors, crashes, lost contexts or missing readings. Minimum available memory across 89 disk samples was 625 MB. Seven readings had zero idle. The earlier failures with another large Edge process running remain relevant under heavier memory pressure.

## Live dev comparison after #3522 · 2026-12-31

Verified the deployed storefront builder against source. The [release dry run](https://github.com/kevinrhaas/chicago/actions/runs/52989081831) passed all six browser-room scenes on 876b50fcb. Against live dev at that revision, Mac Chromium with the project’s Windows 32-bit hints, weak device profile and 960 MB old-space flag passed three 1904 visits on Balanced (ready in 69.3, 74.4, 68.6 s) and two 1871 visits on Light (90.9 and 84.3 s). Each used a fresh browser context, one job worker, one texture worker and the 96 MB transcoder cap. All five entered the requested town with WebGL live 30 seconds later and no captured page errors.

These timings are from emulation on the Mac. The physical Windows comparison on 6296a4ab2 above predates #3522. A new hardware run is unverified. This check does not establish storage or paging as the cause.

### Physical retest request for the existing Windows testing session · 2026-12-31

On the Vostro, please use the stock checker from chicago/4d against deployed dev containing #3522 (verified live at 876b50fcb). Check the actual build throughout the five visits. If the deployment changes, distinguish the results. Keep the current machine settings and normal test thresholds.

```
node tools/pc_32bit_check.mjs --base https://dev.chicago.polecat.live/4d/dev/ --runs 1904x3,1871x2
```

Record the build, entry and 30-second hold, times, renderer memory peaks, any paging, timeout, stop or retry, and any competing load in this ticket. A long but completed visit and a failed visit are separate outcomes. No production changes requested.
