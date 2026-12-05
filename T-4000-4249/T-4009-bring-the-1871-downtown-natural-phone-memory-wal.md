---
id: T-4009
title: Bring the 1871 downtown natural phone memory walk below 900 MiB on the public-facilities build
state: claimed
epic: RENDERING
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: 1871 memory verification 12/4/2026, 6:26:10 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-05T00:26:11.905Z
decision: null
decision_answer: null
---

Bring the 1871 downtown natural phone memory walk below 900 MiB on the public-facilities build.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The strict natural phone memory limit blocks acceptance of draft PR #2683 (T-3989 through T-3992) and was left unmet by closed T-4001. Clean facilities dev already exceeds it.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

Release dependency for [draft #2683](https://github.com/kevinrhaas/chicago/pull/2683). T-4001 shipped native Light rendering improvements, but its completion explicitly recorded an unmet natural phone walk (1,004.9 MiB) and the general 1,060 MiB ceiling. The business release requires **strictly under 900 MiB**.

On a frozen clean dev `79decda39b2a352adbe4a25d1c7f22fa234f9d47` publish containing T-3955's public facilities, the standard downtown walk (390 × 780, DPR 3, Chromium) reported **1,013.6 MiB** at E−311 N−1962 facing north, and 1,012.2 MiB on the return to E834 N−77. Peak components were 282.2 MiB JS heap, 350.1 MiB backing storage, 232.1 MiB GPU buffers, 149.2 MiB GPU textures. All ten stations completed without forced collection, page errors or texture-residency violations. The same host and script on clean T-4001 (`1c7ec5c07b`) measured 920.1 MiB at E−311 N−1962. Results vary with natural collection; quantify repeated matched runs before attributing causes. Local evidence: `/workspace/scratch/business-1871/gates-79dec/control-memory-mobile.json`.

Measure with `node tools/measure_memory.mjs --root <frozen-published-root> --walk downtown-1871 --only mobile --json <output>`. Compare station breakdowns with the same Chromium build, settings and dev tree. Passing the default ceiling alone does not meet this acceptance. The source GLBs added in #2682 contain repeated payloads, but the published mirror already externalizes sheets; only 1.18 MiB of repeated encoded chunks remain across 39 facility GLBs (17 distinct resource/geometry groups). Dedupe alone is not a demonstrated route to the target.

**Acceptance**

- Reproduce and explain the natural peak with retained CPU/backing-storage and GPU allocations distinguished. Demonstrate the unchanged ten-station walk stays strictly under 900 MiB, preserving the route, tier, sampling and natural collection behavior. Persist the measured report and protect the required ceiling through project review.
- Preserve historical facilities, source cards and all people, horses and vehicles. Check native Light and runtime switching independently, with unchanged Balanced/Full output. Avoid lowering detail, dropping asset coverage, forcing collection or moving the measurement point to pass.
- Compare current matched dev and combined business candidate before attributing the excess to a change, and link evidence and the resolution back to T-3989 through T-3992.

**Combined precommit comparison**. The staged facilities/business tree `0168c4a6db28c6f625b42ca63f39e694718ea841` completed all ten stations at **897.78 MiB** maximum (return to E834 N−77 north), with 250.21 MiB heap, 270.25 MiB backing storage, 231.99 MiB GPU buffers, and 145.33 MiB GPU textures. Zero page errors or residency violations. That run is under 900 MiB by 2.22 MiB. It took 906 seconds while other checks ran, versus 417 seconds on clean dev, so the differences in natural collection are not attributable to the business changes. The independent clean-dev failure remains reproducible evidence for this dependency. The final committed/published-head reading is still required. Local evidence: `/workspace/scratch/business-1871/gates-79dec/precommit-memory-mobile.json`.

**Allocation diagnostic**. An independent post-collection Light spawn reading on staged tree 0168c4a6 located the largest retained scene geometry in `context:1871`: 149.5 MiB of CPU arrays, including 44.2 MiB never uploaded at spawn, and 112.0 MiB estimated GPU geometry. The structures layer retained 0.0 MiB in its CPU geometry census and had 51.3 MiB estimated GPU geometry. The whole-renderer measured GPU buffer total was 161.2 MiB; per-layer estimates cannot be summed as measured GPU bytes. Profile which context cells and attributes must be retained for fire, collision and picking, and which can be built, released or reused without changing coverage. Diagnostic total 812.5 MiB follows explicit collection; it is unsuitable for strict natural-walk acceptance. Local evidence: `/workspace/scratch/business-1871/gates-79dec/precommit-layer-diagnostic.json`.

**Clean dev after #2684.** The independently published e485fe165603d3c4d488151f541f0577075c65af walk measured **928.93 MiB** on the return to E834 N−77 facing north, 28.93 MiB over the strict limit. The peak comprised 253.24 MiB JS heap, 292.89 MiB backing storage, 237.33 MiB GPU buffers and 145.46 MiB GPU textures. All ten stations completed in 1,849 seconds with natural collection, zero page errors and zero residency budget violations. The sampling deadline left six uploads pending at station 3 and two at station 9. The peak station had zero pending. Local evidence under `/workspace/scratch/business-1871/control-e485/` includes `clean-memory.json`, the publish stamp and the isolated lossless buffer-width/front-construction trial patch. The trial and final combined release head still require browser verification.

**Committed facilities candidate and detached trials, 2026-12-05.** The combined facilities/business commit c8f0c32ac02b6981b509c72cb4309f59414238c2, tree 0168c4a6db28c6f625b42ca63f39e694718ea841, exceeded the release ceiling at **999.16 MiB** on the formal ten-station natural walk. At the high station (E−311 N−1962 north) the tab held 304.69 MiB JS, 314.04 MiB backing storage, 231.69 MiB GPU buffers and 148.74 MiB GPU textures. That run took 473 s. Every station had zero pending uploads and there were no page errors or residency overruns. [Exact committed candidate report](../evidence/T-4009/c8f0c32ac0-natural-phone-walk.json)

On independent frozen clean e485fe1656, the baseline peaked at 928.93 MiB. A detached trial using exact narrower confidence/indices, far normal release and cell-at-a-time detailed fronts still peaked at **937.79 MiB** at E1187 N−36 south (1,029 s). Its GPU buffers here fell by 6.20 MiB against matched clean while JS increased by 20.22 MiB and backing by 7.26 MiB. A second trial releasing static infrastructure CPU arrays after upload reached **976.77 MiB** at E330 N65 south (508 s, no pending uploads, errors or residency overruns), composed of 297.06 MiB JS, 319.81 MiB backing, 218.87 MiB GPU buffers and 141.03 MiB GPU textures. Both isolated trials fail release acceptance. Their browser allocation timing differs and their shared e485 build stamp identifies the base; per-module SHA-256 values distinguish the frozen trial overlays. Native layout regression checks retained the same point/face hit, fire colours, confidence grades, bridge bounds and floor heights after upload. A 66-cell real-kit comparison matched all decoded attributes, indices and row ranges across 364,297 generated triangles before landmark clipping/sign painting. Further work requires a matched allocation profile and final combined-head evidence. [Paired natural station reports and module identities](../evidence/T-4009/e485-paired-natural-walks.json)

**Staged business integration and current dev, 2026-12-05.** The official unmodified ten-station downtown phone walk reached **1,298.49 MiB** on staged tree `575ea462df8d10f6cc3dfe5eb8aaa3cb3c106dd4`. The frozen publication carries the detached c8f0c32ac0 stamp and manifest `867d3b058d221ebde10fe4508027b786bfa5bc82754ecd7bd27c65d825fb637d`. Clean dev `07fa4d346c`, which contains the same 1871 occupancy and lot changes as staged base c5587c7, peaked at **945.37 MiB**. Both peaks were the final return to E834 N−77 north. Staged held 457.21 MiB JS, 457.94 backing, 234.35 GPU buffers and 149.00 textures. Compared with current dev this adds 193.58, 158.63, 0.82 and 0.09 MiB respectively. The ten individual staged-to-dev differences were +248 to +365 MiB. Both runs completed with zero pending uploads, residency overruns or page errors. The strict release threshold remains below 900 MiB. All measurements used emulated Chromium, with no physical-device acceptance implied.

On an independently frozen 259ef607c4, clean peaked at **943.01 MiB**. An isolated trial that enumerates shared texture materials only once per traversal peaked at **945.27 MiB**. A fixture of 1,000 objects over four passes reduced material enumerations from 14,000 to 12 while retaining the exact image-release sequence, but the natural walk did not improve. A separate scratch-only trial on staged 575 reversing exactly the six T-4010 runtime JS modules peaked at **1,108.50 MiB** at E834 N−77 south, still above both the strict and general ceilings. Backing at its first two stations remained within 0.25 MiB of staged. Its third station naturally fell from 1,108.50 to 891.06 MiB, showing substantially different collection timing, so the peak difference cannot establish a retained renderer regression on its own. No diagnostic reversal or material-scan trial was integrated. [Complete station values, timings, build and module identities](../evidence/T-4009/2026-12-05-staged-controls-and-trials.json).


**Native phone near-group trial and ownership, 2026-12-05.** A scratch build changed only initial coarse-pointer Light to use the original tile/template instance groups. The official downtown walk peaked at **971.09 MiB**, 71.09 above the strict requirement. This compares with 1,298.49 MiB on the staged 575ea462 tree and 945.37 MiB on the matching-lots clean 07fa4d34 build. All ten trial stations completed in 578 seconds, with no errors, pending uploads or residency overruns. At E1187 N−36 facing west it held 285.29 MiB JavaScript, 311.18 MiB backing storage, 228.38 MiB GPU buffers and 146.24 MiB textures. Across matched poses, totals fell 250.22–381.67 MiB against the staged build. The trial passed the repository’s 1,060 MiB meter ceiling. The stricter release gate remains open. The trial has not been integrated. A synthetic Three.js regression fixture matched all 20 pick IDs, transforms, colours, facade and geometry rows, and 480 triangles. Actual trial phone stands, camera overview and pixels are pending.

Both instrumented boots had one 1871 context, 37,962 buildings, 3,427 trees and 6,706,668 logical triangles. Staged had 23,274 near meshes versus 2,591 on clean with almost identical near attribute bytes. In the diagnostic postcollection measurement, JavaScript rose 43.38 MiB while backing storage fell 4.36 MiB. Sampled allocations under `InstancedMesh` differ by 32.66 MiB. The staged boot requested four additional resources once each (catalog, placements, people and adapter). Both boots loaded all 179 GLBs exactly once with identical file digests. A separate Node prototype kept all 756 directory destinations and 28 roles while reducing retained data by 342,268 bytes via a projected catalog. It did not exercise browser rendering or natural collection. [Ownership, boot resource hashes, exact module identities and unmodified natural station series](../evidence/T-4009/2026-12-05-native-touch-near-ownership.json).
