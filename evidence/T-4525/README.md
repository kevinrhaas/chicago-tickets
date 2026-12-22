# T-4525 · 1871 on a phone, 22 December 2026

[PR 3174](https://github.com/kevinrhaas/chicago/pull/3174) compares [the published dev baseline](https://github.com/kevinrhaas/chicago/commit/4aafa0afbf359752c3fc3c92f03acdad860098dc) with [the street and memory changes](https://github.com/kevinrhaas/chicago/commit/e62d1c948199be324dfa57787426ba54080d8dcf). Both include the public facilities and business work tracked by [T-3989](../../T-3750-3999/T-3989-1871-expand-documented-business-directory-coverage.md), [T-3990](../../T-3750-3999/T-3990-1871-business-parcel-location-evidence-crosswalk.md), [T-3991](../../T-3750-3999/T-3991-1871-business-search-map-and-navigator.md) and [T-3992](../../T-3750-3999/T-3992-1871-proprietor-documented-resident-business-crosswalk.md). These runs measure the combined changes on this host. They cannot isolate the effect of an individual building or predict a particular iPhone.

Chromium 154.0.8037.57 on Linux, 390 × 780 at DPR 3, native mobile settings. The first comparison uses two frozen publishes and four measurements in the order shown. A second set of four appears below. The standard script samples after the three frames at each station. Collection is natural. No drawing, residency or sampling overrides. The desktop and mobile smoke suites run separately. All baseline runs used the same frozen dev mirror. Each raw build field identifies the published page.

    node tools/measure_memory.mjs --root <frozen-publish> --walk downtown-1871 --only mobile --json <report>

## Peak readings in MiB

Each row links to the ten recorded samples. The total counts the JS heap, backing storage, GPU buffers and GPU textures at the same instant. The script reports canvas storage separately.

| Run | Peak stop | Heap | Backing | GPU buffers | GPU textures | Total | Return |
|---|---|---:|---:|---:|---:|---:|---:|
| [dev](dev.json) | 4 | 320.6 | 332.9 | 245.6 | 161.5 | 1,060.6 | 980.4 |
| [candidate](candidate.json) | 9 | 307.8 | 246.6 | 254.7 | 165.5 | 974.7 | 966.6 |
| [candidate2](candidate2.json) | 9 | 314.2 | 260.3 | 253.9 | 164.4 | 992.8 | 937.4 |
| [dev2](dev2.json) | 9 | 334.1 | 358.7 | 260.0 | 165.5 | 1,118.3 | 995.5 |

## Total MiB at each station

| Stop | E | N | Yaw | Dev 1 | PR 1 | PR 2 | Dev 2 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1 | 834 | -77 | 0° | 934.6 | 844.4 | 848.8 | 946.4 |
| 2 | 834 | -77 | 180° | 939.3 | 904.0 | 934.0 | 1,005.2 |
| 3 | 824 | 201 | 180° | 1,017.5 | 884.7 | 925.6 | 976.8 |
| 4 | 824 | 201 | 270° | 1,060.6 | 939.7 | 965.7 | 1,006.8 |
| 5 | 330 | 65 | 90° | 992.4 | 974.4 | 982.4 | 1,028.1 |
| 6 | 330 | 65 | 180° | 991.3 | 965.1 | 989.0 | 1,042.1 |
| 7 | 1187 | -36 | 270° | 1,040.3 | 932.1 | 928.2 | 1,099.1 |
| 8 | 1187 | -36 | 180° | 1,036.8 | 939.5 | 950.9 | 1,094.8 |
| 9 | -311 | -1962 | 0° | 1,041.0 | 974.7 | 992.8 | 1,118.3 |
| 10 | 834 | -77 | 0° | 980.4 | 966.6 | 937.4 | 995.5 |

The candidate peaks were 85.9 and 125.5 MiB lower than their respective baselines. Every one of the ten stations used less memory in both matched comparisons. All forty stations completed with zero page errors and zero residency violations. The ordinary route limit is 1,060 MiB. The separate T-4009 goal requires every reading to be below 900 MiB and remains open. Nothing here revises either limit.

## Rebuilt candidate and repeat measurements

[The next build](https://github.com/kevinrhaas/chicago/commit/064932980c491bfd74c2d66354f1a361457f7c0d) adds the compiled street corner entry to the assumptions register and the isolation measurements for two tests. The renderer files are unchanged. After a fresh publish, the first reading at the second stop exceeded both limits. Two repeat runs bracket another baseline on the same host. These four reports use the same script, settings and station order as the first comparison.

| Run | Peak stop | Heap | Backing | GPU buffers | GPU textures | Total | Return |
|---|---|---:|---:|---:|---:|---:|---:|
| [corrected](corrected.json) | 2 | 338.0 | 511.1 | 211.3 | 149.5 | 1,209.9 | 938.9 |
| [corrected2](corrected2.json) | 6 | 300.2 | 305.6 | 241.6 | 155.0 | 1,002.4 | 993.7 |
| [dev3](dev3.json) | 5 | 343.9 | 327.9 | 244.8 | 154.9 | 1,071.5 | 1,006.9 |
| [corrected3](corrected3.json) | 7 | 313.8 | 294.3 | 248.5 | 166.0 | 1,022.6 | 978.4 |

The three baseline peaks had a median of 1,071.5 MiB. The three rebuilt runs had a median of 1,022.6 MiB. Two rebuilt runs cleared the ordinary 1,060 MiB ceiling. The 1,209.9 MiB run failed it. At the following station backing storage fell from 511.1 to 258.7 MiB and the JS heap from 338.0 to 264.6 MiB. That pattern is consistent with temporary allocations waiting for collection. These samples cannot identify which objects were collected. Neither the median nor a passing rerun resolves that spike.

All 80 stations completed without a page error or residency violation. No run met the stricter 900 MiB target. The next measurement should identify which startup buffers remain live through the turn at E834 N−77, alongside E−311 N−1962 where both initial candidate runs peaked. The site measurements here cover the two listed commits on this host. They do not measure the separate people changes in the integration branch.

## What changed

The map can retain compact double-precision outlines while the walker builds corners on demand. Both street-height indexes store the ribbon basis once and use cell offsets. Cold attributes store repeated 32-bit words until first read. Counting the layout for the black box leaves them packed. Static train and hull templates share corners only when all attribute bits agree, then give up the page arrays on upload. The four runs include natural variation in when old arrays are collected.

[Touch Light regression](touch.json) at 390 × 780 and DPR 1 in Chromium. Both native Light and switching Full to Light reached 58,976 building instances and 3,278 near meshes with the same fascia pick. The regression used the dev publish with the candidate scripts and furniture overlaid. Their bytes were checked against the fresh candidate publish before the walks.
