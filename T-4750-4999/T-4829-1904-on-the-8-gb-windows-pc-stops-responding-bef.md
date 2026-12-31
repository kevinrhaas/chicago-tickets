---
id: T-4829
title: 1904 on the 8 GB Windows PC stops responding before arrival in 32-bit Chrome
state: done
epic: META
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3510
claimed_by: codex-local-win32
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T23:20:03Z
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

## Physical Win32 check on a second 8 GB PC, 31 December 2026 CT

**5/5 passed on [dev@876b50fcb](https://github.com/kevinrhaas/chicago/commit/876b50fcbee44a954fbeb890c7054abe8266a1b0).** Dell Latitude 7420, i5-1145G7, 8 GB, Iris Xe driver 32.0.101.7088, Windows 11 Pro x64 build 26200, Chrome for Testing 159.0.8154.112 Win32. Stock `pc_32bit_check.mjs --runs 1904x3,1871x2` on the plain dev preview with cold site data and unchanged limits. The previous Vostro runs above supply the same-machine repeats. This Latitude provides an independent check, including 1871 after [#3522](https://github.com/kevinrhaas/chicago/pull/3522). It has a different GPU from the UHD 630.

Phase columns show end times in seconds from page start. Ready is measured from navigation. Peaks are sampled renderer MB.

| Visit | Scene | Terrain | Buildings | Ground | Interaction | Ready | Virtual / private | Samples |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 · 1904 | 24.9 | 30.9 | 81.0 | 117.8 | 155.7 | 156 | 2935 / 1642 | 91 |
| 2 · 1904 | 27.5 | 32.2 | 95.1 | 142.9 | 185.9 | 190 | 2909 / 1628 | 105 |
| 3 · 1904 | 18.5 | 22.5 | 78.6 | 112.2 | 143.6 | 144 | 2951 / 1571 | 85 |
| 4 · 1871 | 11.9 | 15.7 | 37.0 | 100.0 | 219.9 | 221 | 3089 / 1915 | 121 |
| 5 · 1871 | 22.6 | 26.2 | 48.9 | 109.8 | 215.1 | 216 | 3095 / 1951 | 119 |

All five entered the requested world at spawn and were still there after 30 s with WebGL intact. No page errors, crashes, unresponsive verdicts, retries or 3,450 MB warnings. Each reported 32-bit, weak, low memory, 1,120 MB script heap, one job worker and one texture worker with a 96 MB cap.

Normal desktop apps remained open. No checkout overlapped the test. Five prelaunch readings showed 89–92% disk idle and 1,098–1,129 MB available. Across 226 five-second system samples, available memory briefly fell to 43 MB during the first 1904 load. Windows recorded page reads and writes, with peak rates of 50,787 pages in/s and 14,720 pages out/s. These are system-wide counters. No sample showed 0% disk idle.

### Arrival stall reproduced separately in Win32 Chrome

With the same Chrome executable and real WebGL2 timer queries on Iris Xe D3D11, I ran the unmodified device-profile benchmark from the original build, the merge of [#3510](https://github.com/kevinrhaas/chicago/pull/3510), and the tested preview. After a visible warm-up and control, I switched tabs, verified `document.hidden`, and recorded frame requests, cancellations and query disposal with the default 1,000 ms budget.

| Revision | Visible control | Hidden tab trace |
| --- | ---: | --- |
| a0a7a2985 | 296 ms | Query ended and frame requested at 3 ms. Still waiting at 45 s. Returned at 45,056 ms after restoring the tab. |
| c724c758c (#3510) | 299 ms | Frame cancelled and query deleted at 979 ms. Returned at 983 ms while hidden. |
| 876b50fcb | 297 ms | Frame cancellations and query deletions at 510 and 1,511 ms. Returned at 1,511 ms while hidden. |

This isolates a pre-arrival stall when Chrome withholds animation frames. The old tab still answered two diagnostic probes during that wait in 4 and 2 ms. The test therefore does not explain the original Vostro's missed probes. Disk contention and memory pressure remain possible contributors. Closing the retest against #3510 on the reproduced fix, the same-PC repeats above and the independent 3/3 1904 pass. Reopen if two readiness probes time out again, retaining the last phase, visibility and concurrent system samples.
