---
id: T-4831
title: 1871 on the 8 GB PC remains in arrival at the ten-minute Win32 release limit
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
