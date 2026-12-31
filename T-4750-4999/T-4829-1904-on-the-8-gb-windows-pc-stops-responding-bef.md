---
id: T-4829
title: 1904 on the 8 GB Windows PC stops responding before arrival in 32-bit Chrome
state: claimed
epic: META
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-30
closed: null
pr: null
claimed_by: codex-local-win32
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-31T16:29:28Z
decision: null
decision_answer: null
---

## Observation on 30 December 2026

On dev@a0a7a2985, run tools/pc_32bit_check.mjs --runs 1904x3,1871x2 with the Win32 build of Chrome for Testing 159.0.8154.112. Hardware was a Vostro 3681, i5-10400, 8 GB, Intel UHD 630 driver 31.0.101.2130, Windows x64.

All three 1904 cold loads missed two consecutive 20-second readiness probes. None reached the world. The first had no renderer sample. Runs two and three peaked at 764/144 and 706/141 MB virtual/private respectively. These are early samples, far below the 3,450 MB warning. An unresponsive verdict does not prove a renderer crash or address exhaustion. The first two runs overlapped ticket checkout on a busy disk. System free memory was about 420 MB just after run three. Repeat under lighter disk activity before attributing this to app code.

## Acceptance

Identify the stall or environmental trigger with a phase trace. Recheck three cold loads on the same 32-bit PC under the existing limits and document any remaining failures. Require scene 1904, world entry for 30 seconds, valid WebGL, renderer memory readings, 32-bit routing and no page errors.

## Physical Win32 retest, 30 December at 18:02 CT

Resumed on the same Vostro after six readings spanning 29 seconds showed 85–99% disk idle, queue 0 and 2,263–2,279 MB available. No checkout ran alongside the visits. Live banner dev@2f7ecf572, Chrome for Testing Win32 159.0.8154.112. The merged checker waited for a sampler reading before any scene visit. Disk activity peaked again even on the blank browser.

Cold load 1 passed at 271 s to ready. The scene finished at 40.7 s, terrain at 65.6, buildings at 141.5, ground at 203.4 and interaction at 270.5. The page read 32-bit with 1,120 MB script allowance, weak profile and low memory enabled. Correct 1904 world held for the check with WebGL intact. Virtual/private peaks 3,215/1,518 MB. A short CPU profile overlapped the welcome transition on this visit. This is the first pass, with two cold repeats still to check.

The dev deployment changed between 1904 visits two and three. T-4832 tracks the missing build stamps in the release report.

## Completed retest, 30 December 2026 CT

| Cold visit | Page stamp | Ready | Peak virtual / private MB | Result |
| --- | --- | ---: | ---: | --- |
| 1 | 2f7ecf572 | 271 s | 3,215 / 1,518 | PASS |
| 2 | 2f7ecf572 | 232 s | 2,917 / 1,482 | PASS |
| 3 | 0a2937226 | 235 s | 2,895 / 1,475 | PASS |

All three reached the 1904 world for the 30 s check with valid WebGL, no page exceptions, sampled memory and 32-bit routing. All peaks were below the 3,450 MB warning. The live preview changed after visit 2 with #3507. The first two are same-build repeats. Timing starts at navigation, excluding initial browser and sampler setup.

The earlier three missed-probe failures did not recur after the disk had settled before launch, checkout had ended, and the T-4828 and T-4830 changes landed. These factors changed together. The evidence does not isolate one cause.

## Single-build physical release batch, 30 December 2026 CT

1904 passed three consecutive cold visits in 240, 221 and 214 s. Ground took 61.9, 56.5 and 54.9 s, and interaction 60.6, 58.7 and 56.7 s. The highest virtual/private renderer peaks were 2,913/1,531 MB. This is the second 3/3 batch since the startup and timing fixes. The prior pressure-related stall did not recur. Its exact cause remains unconfirmed.

Win32 Chrome 159.0.8154.112, Vostro 3681, 8 GB, UHD 630, plain dev@8a2006c7f on all five cold visits. Every visit entered the correct scene, held the world 30 s, and reported WebGL intact and 32-bit routing with no errors. The complete batch was 5/5. [T-4833 acceptance and disk readings](https://github.com/kevinrhaas/chicago-tickets/commit/83f0c2d04a316aaf3804e8f4a6c0ca5fbfffc13c).
