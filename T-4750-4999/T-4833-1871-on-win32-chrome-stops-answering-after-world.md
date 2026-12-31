---
id: T-4833
title: 1871 on Win32 Chrome stops answering after world entry on the 8 GB PC
state: done
epic: META
requested_by: steward
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-30
closed: 2026-12-30
pr: 3514
claimed_by: steward/t4833-1871-first-frame
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T01:44:15Z
claimed_run: null
claimed_at: 2026-12-31T01:11:18.180Z
decision: null
decision_answer: null
---

## Reproduction and observed failure

On 30 Dec 2026 at 18:02 CT the physical PC began tools/pc_32bit_check.mjs --runs 1904x3,1871x2 on the live dev URLs with no device override. Six baseline disk samples were 85–99% idle, queue 0, with at least 2,263 MB available. Chrome for Testing 159.0.8154.112 Win32, Windows x64, Vostro 3681, i5-10400, 8 GB, Intel UHD 630. Both 1871 visits were dev@9c9a07445, weak, 32-bit, 1,120 MB JS limit, one job and one texture worker. The first 1871 visit passed. The second had no post-entry reading. This is after arrival, separate from T-4831.

- Batch run 5 reached ready at 421 s and the runner recorded entered=true. At 454 s (00:43:16 UTC on 31 Dec) the independent trace confirmed visible world, 166 programs, 340 released shaders, about 698 MB used JS, no app error. The trace got no response at 00:43:45 and 00:44:05.
- After the 30 s world check the runner had no app reading, so final WebGL status is unknown. Its 20 s probe currently maps both a timeout and a rejected evaluation to null. No observed renderer crash or page exceptions. Peak virtual/private 3,267/1,989 MB, 237 samples. The virtual warning is 3,450 MB.
- Disk idle was 0% throughout the final ten samples. At 00:43:32 UTC the disk queue was 10, available memory 252 MB and pages input 813/s. These are concurrent observations. Neither an app-only cause nor address-space exhaustion is established.

## Acceptance

Identify what blocks the post-entry response, distinguishing an evaluation error from a real stall. Re-run 1871 twice in the same physical batch with the 20 s response limit and 30 s world check unchanged. Both must remain in the 1871 world with WebGL live, no exceptions and a renderer memory sample. Record disk and memory pressure alongside the result.

## Same-build isolated follow-up, 30 December 2026 CT

A fresh Chrome process ran --runs 1871 after five consecutive disk readings of 97–100% idle, queue 0, 3,066–3,108 MB available. The checker from #3513 and the app's c4d.blackbox independently recorded dev@9c9a07445, the same deployment as both prior 1871 visits. The isolated visit passed with ready at 464 s, world 1871 after settling, contextLost=false, no crash or page errors and 279 renderer samples. Peak virtual/private was 3,086/1,836 MB. The result remains one failure in two 1871 visits within the prescribed batch.

A passive listener recorded the page's existing localStorage frame samples, using last.t on the page clock. Samples jumped from 423,758 to 499,668 ms (75.91 s across arrival), then to 518,708 ms (19.04 s). Another gap was 13.924 s from 528,962 to 542,886 ms. The page later reduced its drawing ratio from 1 to 0.67, and samples at 561–580 s showed 801–989 calls. Slow sampling is visible even on a passing visit. These gaps do not measure the duration of a single renderer operation.

The last ten disk readings again showed 0% idle, queue up to 21, with 289 MB available at 01:03:15 UTC. Both outcomes occurred under pressure. The stall is intermittent and its cause is still unknown. Keep the 20 s response check intact.

## Candidate for hardware verification

[PR #3514](https://github.com/kevinrhaas/chicago/pull/3514) selects the first 1871 view ahead of the first draw, limits each city upload to a 4 MiB target and shares the shadow preparation budget across static and skinned meshes. It distinguishes timeout from evaluation error at the same 20 s deadline. Physical acceptance is pending the dev deploy. Local checks passed for uploads, program preparation and the Windows checker.
