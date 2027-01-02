---
id: T-4325
title: People H40 — Reduce animation stalls on busy streets
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: run 1/2/2027, 10:25:10 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2027-01-02T16:25:10.807Z
decision: null
decision_answer: null
---

## H40 · Reduce animation stalls on busy streets

P1 · Performance · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — Software rendering cannot certify desktop performance. Use real hardware counters and vsync traces with the full town rendered. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/measure_frame_costs.mjs#L1-L32). Recheck current dev. Reuse [T-3555](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3500-3749/T-3555-a-living-town-at-a-phone-s-cost-far-people-as-im.md).

**Work** — Profile skeleton, variation, cloth, expression and preparation time separately. Pool scratch state, schedule jobs and move measured bottlenecks to workers where beneficial. Preserve interaction and near-pose frequency.

**Start in** [humans.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/humans.js).

**Acceptance**

- [ ] Attach CPU flame graphs and per-pass timings. Proposed people CPU p95 at most 3 ms on the reference 60 Hz route. Zero people-attributed tasks over 50 ms after warmup and unchanged visible IDs.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## 15 December 2026 · Shared-body work after T-4289

[T-4346, PR #2978](https://github.com/kevinrhaas/chicago/pull/2978) divides
the shared builds and primes the colour sampler. On an M5 Max with Node
22.24.0 the longest cold turn across two three-body batches fell from
98.75 ms (e799fbf62) to 10.35 ms (05960244a). The longest warm turn
across eight batches fell from 57.67 to 4.41 ms. All 105 digests matched.
In Chromium 153 Metal, generating both atlas mip chains once per row
kept 83,267,296 RGBA bytes identical across the three tiers.

Keep the full frame budget and hardware targets open. A 3 ms queue target
bounds neither an individual operation nor total people time. The first
Prairie Avenue colour pass fell below 2 ms in two prewarmed captures
under load. Other stalls and latency to nearby detail still need analysis.
Local results remain on the Mac under People-Next/cold and mips-boot.

## Metal follow-up · 15 December 2026

[PR #2978](https://github.com/kevinrhaas/chicago/pull/2978) landed as
96dcbbb5b. Two cold pairs per route on M5 Max Metal showed the longest
synchronous shared callback drop from 54.2 to 8.6 ms on Lake Street and
44.7 to 10.0 ms on Prairie. Outdoor totals were 1,560 and 171.
Median time until no shared bodies were waiting was 1.323 → 1.330 s and
2.176 → 2.415 s. Two transient stand-ins differed in one Lake sample.

One 1,172 ms Prairie submission gap ended before the first shared build.
Cloth-worker replies continued during the gap. Two more traced pairs had
worst gaps of 152.6–160.1 ms across both revisions. Cause still open.
On the 1871 Court House fire pan the Full profile includes the close-actor
build queue in 1,303 of 8,405 samples. Investigate that queue alongside
the town render before changing crowd size or quality. Local People-Next
holds the paired cold entries, profiles and frame timings.

## Mac follow-up in progress, 15 December 2026

T-4363 traced repeated cold waits on Prairie to the batched building ID
draw. Keeping its geometry and readback and passing the same ID as four
bytes cut the median longest Metal wait from 608.5 to 2.0 ms on arrival
and 348.2 to 1.8 ms on a turn in twelve interleaved tests. The submission
gaps still reached 167 ms. T-4360 covers the first 1871 street list and
eyelid fits. Keep the broader loading target open.

For the parallel T-4359 worker checks, the T-4361 shared body also returns
`shoulderFrames`, a nullable Float32Array with three coordinates for each
baked pose including rest. Carry it through the worker round trip. Dropping
it silently restores the height estimate for a shoulder bundle. Run the
loaded crossings with the worker result as well as the synchronous body.

## Final published repeat, 15 December 2026

[PR #2986](https://github.com/kevinrhaas/chicago/pull/2986) landed at
30ef2f35e. Compare 56f240844 to 123139f71. Two Lake Street pairs kept
1,560 outdoors. First list median fell from 76 to 31 ms. Shared waiting
cleared in 1.34 to 1.26 s, but the nearest person reached requested detail
in 2.55 to 2.76 s. Check that delay alongside worker startup. Six fire
pairs kept 1,560 outdoors and took about 1.96 s to clear the shared queue
on either build. Prairie peaked at 171 people on both.

The final twelve traced Prairie launches did not repeat the earlier
extreme baseline freezes. The median longest scheduling waits on Metal
fell from 24.6 to 2.1 ms at arrival and 32.9 to 1.9 ms when turning.
Median worst displayed gaps were tied at 91.7 and 116.7 ms respectively.
Keep the scene-wide target open. See People-Continue/cold/quiet and
People-Continue/final-picks locally.

## H40 review · 2026-12-16

Reuse the sliced shared builds in [#2978](https://github.com/kevinrhaas/chicago/pull/2978), the arrival changes in [#2986](https://github.com/kevinrhaas/chicago/pull/2986) and the Full preparation worker in [#2999](https://github.com/kevinrhaas/chicago/pull/2999). [#3005](https://github.com/kevinrhaas/chicago/pull/3005) preserved peak counts on Lake, fire and Prairie. Its longest cold frames were 155, 211 and 172 ms respectively.

**Remaining work**

On one quiet reference run, attribute long frames to skeleton, variation, cloth, expression and preparation. Report CPU p95 and any people work over 50 ms after warmup with identical visible IDs. Send host detail timing to H07.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h40--t-4325) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

### Metal follow-up · 16 December 2026

[24 matched cold starts](https://github.com/kevinrhaas/chicago-evidence/tree/2d1fa6b5f492eeae8b0bb144c551b022ac9ff894/evidence/people-8c-2026-12-16/contact/cold-starts.csv) with [method and limits](https://github.com/kevinrhaas/chicago-evidence/tree/2d1fa6b5f492eeae8b0bb144c551b022ac9ff894/evidence/people-8c-2026-12-16/contact#120-hz-and-cold-entry) compare 04a82cd103 with [#3015](https://github.com/kevinrhaas/chicago/pull/3015). Peak populations matched on all three routes. The worst frame interval on the fire route reached 243.3 ms. Median arrival of the closest detail on Lake took 5.28 s versus 5.12 s. Worker requests all completed. Next, separate initial preparation from simulation and rendering on these two routes. Cold submission times alone cannot attribute animation cost.

## H40 progress · 2026-12-20

[PR #3091](https://github.com/kevinrhaas/chicago/pull/3091) merged into dev. Poses, morphs and drawn IDs are bit-identical to dev every frame.

- `__chicago4d.humans.measure()` and `timingReport()` give per-pass people timings (skeleton, variation, cloth, expression, preparation, other) and build-turn overruns.
- Per-frame allocation on a 40-person street fell from 82,092 to about 28,300 bytes per posed figure. Frame time in Node fell from 11.7 to 9.4 ms for 40 people (a shared cloud machine, not reference hardware).
- The build queue learns each step's cost and won't start one that would overrun its 3 ms budget. Loading the street: 489 steps over 193 turns, none over 50 ms.
- `tools/test_human_stalls.mjs` checks all of this in the gate.

**Still open:** browser flame graphs on the reference route. The 3 ms people CPU p95 at 60 Hz is not met: the skeleton pass alone is about 8 ms for 40 people in Node. Zero people tasks over 50 ms after warmup on real routes is unproven. Splitting `dressSkin` (up to ~26 ms) and the height measure (up to ~20 ms) remains, as do the allocations left in `human-actions` `apply()`. The shared-GLTF mutation found here is filed as T-4455.

**Released 2026-12-20** (claim of run 12/19/2026, 7:51:53 PM CT): Timing, pooling and budgeted build turns merged in PR #3091; 3 ms p95 on reference hardware and flame graphs remain

## H40 progress · 2026-12-24

Merged into dev as kevinrhaas/chicago#3209. On current dev the long steps were the height measure (up to 34 ms) and the hair cards with their ear and collar room (up to 80 ms), not dressSkin (now up to ~14 ms). New human-height.js measures height in 4096-vertex slices (~4x faster, bit-identical to Box3.setFromObject on all 144 body levels); human-hair-room.js runs in steps; dressSkin and the eye fit each get their own build step; repeated bone-chain walks and reach cloning removed in human-actions.js. On the 40-person Node street: longest build step after warmup 8–21 ms (none over 50 ms), build preparation ~985 → 750 ms, skeleton pass median ~8.2 → 7.1 ms. Poses, morphs, IDs, heights, boxes and hair cards are bit-identical to dev. test_human_stalls gates the sliced height, a build digest and a 50 ms step ceiling.

Still open: the 3 ms p95 people CPU target (skeleton pass still ~6–7 ms, mostly matrix updates and three's internals); allocations in the walking-arm section; the once-per-parse source step in pinned human-skin.js; flame graphs on the reference route and real hardware.

**Released 2026-12-24** (claim of run 12/23/2026, 10:50:13 PM CT): H40 sliced height and hair room merged into dev as #3209; 3 ms p95 and hardware timing remain

## H40 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**Fails.** People CPU p95 from `timingReport()` over 60 s at Full, against 3 ms: Prairie 5.3 ms, Fort 17.3 ms, 1871 fire 11.2 ms, Lake at Canal 0.1 ms. At the Fort the skeleton pass alone averaged 7.0 ms. The part that passes: no people build turn went over 50 ms on any route; the longest people frame was 35.4 ms. Flame graphs were not taken.

Open: needs code.

## H40 progress · 2026-12-26

Merged into dev in batch kevinrhaas/chicago#3335 (merge commit 2a3e2169c) as #3233. The Fort's skeleton pass keeps each figure's world matrices and composes only what moved (human-world-matrices.js). Modelled skeleton pass 12.27 → 8.15 ms, with the pose digest identical to the bit. `tools/test_people_fort_skeleton.mjs` is in the gate. Node only.

Still open: a Mac browser re-run at the Fort to confirm the stall is gone on Metal.

**Released 2026-12-26** (claim of run 12/24/2026, 12:29:25 PM CT): H40 Fort skeleton pass merged into dev in batch #3335; Mac browser re-run remains

## H40 progress · 2026-12-26 (people outside the picture)

[PR #3363](https://github.com/kevinrhaas/chicago/pull/3363) (merged into dev 2026-12-27). A person outside the picture is posed 15 times a second instead of every frame. They are still drawn and moved every frame, and posed at once when they come back into view. Nothing in view changes, so there is no picture.

- At the Fort, turning once round, in Node on a cloud machine: 49.7 to 27.3 people posed a frame, 9.9 to 4.7 ms of people work.
- Left: 3 ms p95 on the reference Mac. Looking straight at the whole Fort crowd costs what it did before.

**Released 2026-12-26** (claim of people tickets thread (project-thread-hs9g9v) 12/26/2026, 2:54:42 PM CT): Unseen people posed 15 times a second merged into dev as chicago#3363; 3 ms on the Mac remains

## H40 Mac check · 2026-12-27 (before round 11)

MacBook Pro M5 Max, Metal, headed Chromium 159, dev def443d47 (with #3376). [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/9df14781e112a031d3b7f4d2c303f858581d92c3/evidence/people-mac-2026-12-27).

**Fails.** People CPU p95 from `timingReport()` over 60 s, against 3 ms:

| Route | Full | Ultra | 24 December, Full |
|---|---|---|---|
| Fort 1812 | 14.8 ms | 14.9 ms | 17.3 ms |
| After the fire 1871 | 11.3 ms | 12.0 ms | 11.2 ms |
| Prairie 1904 | 6.3 ms | 2.8 ms | 5.3 ms |
| Lake at Canal 1835 | 0.1 ms | 0.1 ms | 0.1 ms |

- **The Fort's skeleton pass did get cheaper:** 7.0 ms a frame on 24 December, 3.1 ms now. The Fort as a whole is still about five times over.
- **1871 is a different problem.** Its skeleton pass is only 1.0 ms. In the first pass today most of its people time was variation (3.1 ms a frame) and preparation (1.4 ms).
- **Passes:** no people frame reached 50 ms on any route. The longest was 38.2 ms.
- Prairie at Ultra ran after Full in the same page, so its lower figure may only mean its people were already built.

Flame graphs were not taken.

Open: needs code.

**Released 2026-12-27** (claim of Mac people check before round 11 12/27/2026, 5:30:42 AM CT): Mac check done 2026-12-27: results in the note; none passes everything it asks for

## 28 December 2026 · T-4752 street walks on Mac

Chromium 153 on Apple M5 Max, ANGLE Metal, Full, 120 Hz display, no reduction in pedestrian counts. The T-4752 clothing fit change narrows the surface search while preserving all 800 tested position and normal buffers. In four alternating fresh-browser runs on f9c0f60759 at E1393.85 N−3253 facing 359° (1904, 1280 × 800), mean time to full detail fell from 3.52 to 2.71 seconds for Christine and 7.14 to 5.38 seconds for Charles. Walking p95 frame time was 47.6 ms before and 50.4 ms after. These are whole frames, including rendering.

The remaining cold approach is easiest to see on Lake Street (1871, E625 N−105.5, east, pitch −7°, seed 1279, 1280 × 720). Wait four seconds then walk forward for six. In two additional cold control runs on the T-4752 candidate based on 7f21652bfb, no observed walker within 4 m and 38° of the view axis reached LOD0 during the moving interval. The crowd or an interim figure remained visible. At 1835 Dearborn (E687.14 N−106.8, yaw 0.35°, pitch −9°, eight seconds walking) some people reached LOD0.

A paired trial deprioritized people receding behind the viewer and deferred unstarted interim builds when the close source became ready, retaining a fallback on close-build failure. It helped only one of the two Lake runs, and time spent on the crowd fallback increased in the other. Excluded from T-4752. The next pass should separate source readiness, queue wait, fitting and GPU preparation time on the same approaching IDs. The CPU budget and flame graph requirements remain open.

### 28 December follow-up · browser profiling on the T-4752 candidate

The built-in people clock and the main-thread CPU profiler ran together on the same M5 Max. Full, fixed quality and a 1280 × 720 drawing buffer. The CDP sampling interval was 1.5 ms. Each new scene page used seed 1279. Revisit the exact same location on the same page after the walk without resetting the crowd. Wait four seconds, hold W for six seconds (eight at Tremont), stop and wait three seconds. The people clock covers the whole visit, and frame intervals cover movement. The candidate contained the new fitting code before the final data refresh.

| Walk | Net m | Frame p95 ms | People p95 ms | Skeleton mean | Variation mean | Cloth mean | Expression mean | Preparation mean |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1871 Lake first | 26.96 | 66.8 | 14.2 | 0.54 | 3.33 | 1.11 | 0.03 | 2.02 |
| 1871 Lake return | 26.98 | 67.7 | 12.5 | 0.30 | 2.56 | 0.74 | 0.02 | 1.80 |
| 1835 Tremont first | 30.39 | 41.4 | 14.2 | 0.58 | 1.47 | 0.60 | 0.05 | 2.12 |
| 1835 Tremont return | 13.11 | 24.9 | 4.4 | 1.22 | 0.02 | 1.23 | 0.08 | 0.20 |
| 1904 Prairie first | 26.38 | 50.1 | 16.8 | 0.95 | 2.93 | 0.68 | 0.03 | 2.39 |
| 1904 Prairie return | 26.66 | 58.4 | 11.8 | 1.16 | 1.28 | 0.53 | 0.05 | 1.15 |

Pass timings in ms can overlap. Lake still spends time on approach prediction and selection. At Prairie the nearest-body fit remains a hotspot. The highest people frame there was 80.5 ms cold, 47.9 ms on return. The two Tremont visits covered different distances. Profiling, screenshots and concurrent Linux checks add overhead. None of the visits met the proposed 3 ms target. These numbers are diagnostic and do not certify performance.

### December 29 · Metal walks on [PR #3469](https://github.com/kevinrhaas/chicago/pull/3469)

Compared 980de13d56 and a40666e501 on an M5 Max, built-in display at 120 Hz, Chromium 153 ANGLE Metal, Full with fixed 1280 × 720 buffer, seed 1279, published files and local replay of hosted assets. Linux stopped. Two fresh visits per build in ABBA order, each with a same-page repeat. Start at 1871 Lake (625, −105.5, yaw 90°, pitch −7°), 1904 Prairie (1393.85, −3253, 359°, −9°) or 1835 Tremont (687.14, −106.8, 0.35°, −9°). Wait four seconds, hold forward for six seconds (eight at Tremont), wait three, then start again from the same spot. Street motion can block the walk.

| Walk | Mean of frame p95 values in ms, before → after | Mean of people p95 values in ms, before → after |
| --- | ---: | ---: |
| Lake first | 74.9 → 75.0 | 14.3 → 10.25 |
| Lake return | 63.6 → 58.4 | 12.9 → 9.3 |
| Prairie first | 49.8 → 54.9 | 14.65 → 10.75 |
| Prairie return | 33.55 → 26.2 | 8.9 → 7.3 |
| Tremont first | 33.35 → 26.15 | 13.15 → 9.1 |
| Tremont return, distances differed | 17.45 → 17.0 | 3.5 → 3.15 |

Lake first-pass mean FPS rose from 20.25 to 24.55. Of 19 requesting nearest detail within 4 m at some point, 13 reached it during the visit, up from 9. On return 21 of 21 did, up from 13. Christine and Charles reached nearest detail on Prairie 481 and 1,203.5 ms earlier. The Prairie first pass regressed in frame pacing. A separate draw trace attributed 131 of 142 added calls per frame to people and their shadows. All 126 Prairie identities matched at five fixed stops with the clock held, counting both representations. No change to detail tiers or pedestrian limits.

In an instrumented Lake first visit under concurrent CPU load, 19 source requests were ready after a median 476 ms. Twelve started a full build, a median 1,276 ms after readiness. Seven had no recorded start. Investigate build throughput and reuse of render work for fully assembled people. Recheck the first visible frame of each new material and the sun pass. A trial skipping clean static leaf calls and deferring sun checks produced no repeatable return gain and was left out. The 3 ms people target and the 8.33 ms whole-frame goal remain open. These runs do not certify the 60 Hz reference route.

**Released 2026-12-29** (claim of run 12/29/2026, 5:23:05 AM CT): PR #3469 merged into dev. Full-detail Mac walks still miss 8.33 ms, people p95 exceeds 3 ms, and Lake Street has a build backlog. See the December 29 measurements above, including the Prairie Avenue first-pass regression.

### December 29 · Crowd fitting and Prairie Avenue · [PR #3473](https://github.com/kevinrhaas/chicago/pull/3473)

The built-in screen reported 120 Hz. Chromium 153 used ANGLE Metal on the M5 Max at Full, fixed 1280 × 720, seed 1279. Compared the previous published build a40666e501 to a697e51ccc with the Linux VM stopped. Local asset replay, two visits per build in ABBA order plus a BAAB repeat on Lake Street. Four seconds standing, six seconds forward (eight at Tremont), three seconds standing. Each first visit used a fresh page, then a repeat on that page. Per-run means are below. Times in ms.

| Route | Frame p95 before → after | People CPU p95 | FPS |
| --- | ---: | ---: | ---: |
| Prairie first | 58.20 → 49.75 | 10.55 → 9.85 | 29.25 → 34.55 |
| Prairie return | 26.40 → 25.65 | 7.30 → 3.45 | 44.85 → 48.10 |
| Lake first | 73.58 → 76.90 | 10.22 → 8.45 | 24.43 → 23.75 |
| Lake return | 59.10 → 58.40 | 9.32 → 7.72 | 23.10 → 21.73 |
| Tremont first | 26.20 → 25.30 | 9.05 → 8.95 | 65.45 → 66.85 |
| Tremont return | 16.95 → 17.05 | 3.15 → 3.20 | 84.00 → 84.40 |

Prairie is back around the earlier 49.8 ms first-visit result before #3469. Christine and Charles Nelson first appeared at full detail about 0.60 and 0.67 seconds earlier. Lake first visits reached full detail for 17.25 of 19 nearby pedestrians on average, up from 13. With the additional condition that they were sampled ahead of the camera at full detail within 9 m, the means were 13.25 and 8.75. This directional measure includes people outside the field of view.

Lake has a frame-time tradeoff. Moving samples averaged 5.05 nearby full-detail bodies instead of 3.15 on the first visit and 8.59 instead of 7.21 on return. Mean draw calls rose from 1,012 to 1,076 and from 1,235 to 1,398. Lake first-visit p95 and average FPS worsened despite lower people CPU cost. The reverse-order run alone had first-visit p95 of 75.35 and 75.45 ms. No route sustained 120 fps. Keep T-4325 open for the remaining crowd waits, draw cost and texture upload stalls.

The camera coordinates match #3469 above. Near counts distinct actors requesting the nearest level within 4 m. A success means a visible root with a full body was observed within 9 m at some point in the visit. Frames were measured during forward motion and the people timer covered the whole visit. The fixed-clock comparisons separately matched every roster and actor ID at 15 stops, with 126 unique people at each Prairie stop. Enabling the moving figure bounds saved 36–127 draw calls at Prairie and changed zero RGBA bytes with shadows redrawn.

The 1871 return trace sampled about 1.14 s in the view traversal, 0.76 s in shadow traversal and 0.74 s in Three.js world matrix updates over 316 frames. These are sampled self times in a separate profiling visit. A diagnostic first visit saw two 2048-pixel texture uploads consume 59 ms of one 133.5 ms interval. Testing direct upload did not demonstrate a frame-time win. Keep timing first-visible texture use and full detail before the camera passes each person. The optional strict grip audit still reports the baseline contact differences.

Two follow-up experiments stayed out of the PR. Giving an approaching walker priority over a receding walker who already had an individual body got one more close body ahead of the eye on average, with first-visit p95 rising from 75.15 to 76.50 ms. Grouping near street meshes under tile parents changed p95 by less than 0.3 ms in either direction. The next test should isolate the cost of the new full bodies in the color and shadow passes while holding movement and identities fixed.

**Released 2026-12-29** (claim of run 12/29/2026, 7:41:06 AM CT): PR #3473 merged into dev. Prairie first-visit p95 recovered, but Lake Street still has close-body waits and slower first-visit frames. The 8.33 ms frame and 3 ms people targets remain open.

### December 29 · Lake Street texture reuse and fitting · [PR #3482](https://github.com/kevinrhaas/chicago/pull/3482)

The longest first-visit pauses shortened. The typical frame still misses 120 Hz. No change to pedestrian limits, distance bands, resolution or shadow settings. Sharing a static human sheet no longer marks the pixels dirty when creating a new sampler. The first trace included repeated uploads of identical 2048-pixel sheets taking 30–67 ms each. The confirming trace removed those repeats. The first upload of each distinct sheet still costs time. The fitting and cloth changes preserved the sampled geometry buffers. All 27 named portrait states matched. Outdoor rosters plus street actors matched at 15 fixed-clock stops.

Ran 64 walks in Chromium 153 on the M5 Max via ANGLE Metal, built-in 120 Hz display, Full, fixed 1280 × 720, seed 1279 and locally replayed published assets. The first 32 compared a697e51ccc and 7182744534 on Lake, Prairie and Tremont. On Lake first visits p99 fell from 115.3 to 93.9 ms, p95 rose from 73.1 to 74.9 ms and the count reaching full detail rose from 17.5 to 18.75 of 19. Prairie first visits averaged 36.5 → 36.9 FPS and Tremont 65.6 → 75.6.

The other 32 compared dev 89b3943ede to its local merge of this PR on Lake Street, including the intervening street sorting and posture changes. Two reversed sequences gave eight first visits and eight returns per build. Some walks overlapped another local test suite. The figures below are means of individual walks. Each visit stood for 4 seconds, walked 27 m in 6 seconds and stood another 3 seconds. Return visits reused the same page.

| Lake Street | Frame p95 | Frame p99 | FPS | People CPU p95 |
| --- | ---: | ---: | ---: | ---: |
| First | 78.3 → 79.7 ms | 124.1 → 96.7 ms | 22.91 → 22.60 | 8.74 → 8.56 ms |
| Return | 59.7 → 59.8 ms | 68.5 → 68.5 ms | 21.16 → 21.06 | 7.79 → 7.80 ms |

Among the 19 requesting close detail inside 4 m on first visits, 4.75 → 6.38 were ready on the first such sample, 11.13 → 13.50 showed full detail ahead and 15.63 → 18.00 reached it at some point within 9 m, including after passing. Across eight first visits intervals of at least 100 ms fell from 23 to 13. In the first sequence all seven missed upgrades had a visible shared body while waiting for the individual build.

Keep open. A separate PR trace recorded median CPU renderer time of 20.7 ms on entry and 21.3 ms on return. GPU execution measured 6.43 and 6.80 ms. Trace the time from request through source acquisition, first build step and display, especially the 0108 group around 6:51 and 7:25. Measure the two scene traversals and preserve off-camera shadow casters. The first unique texture uploads, 3 ms people budget and 8.33 ms frame budget remain unresolved.

Merged to dev as 762b7766ec. The merged tree matched the tested integration. All 2,077 Linux steps, preflight, 752 mobile and 749 desktop published checks, 35 upload checks and all 18 active GitHub checks passed.

**Released 2026-12-29** (claim of run 12/29/2026, 10:50:31 AM CT): PR #3482 merged to dev. Fewer 100 ms pauses and earlier full detail, but the wait for individual builds and 8.33 ms frame budget remain open.

### December 29 · Garment fitting, close models and street traversal · [PR #3490](https://github.com/kevinrhaas/chicago/pull/3490)

Merged to dev as `13a30da338`. The dev preview served the same six renderer files as the merge. No change to crowd limits, distance bands, resolution or body and garment detail. The Full walking planner can fill an existing preparation slot as a closing LOD1 figure enters the nominal close band. Tours and faster travel keep their queue priorities.

**Controlled comparison before the dev refresh.** M5 Max, Chromium 153, ANGLE Metal, 120 Hz built-in display, fixed Full 1280 × 720, seed 1279. The 64 visits used local asset replay. Each set alternated the builds in both directions. First visits used new browser contexts, then repeated the same route on the same page. The comparison used the source tree of dev 762b7766ec and the performance patch d9f78ad5a6. The merged branch subsequently incorporated portrait and other dev changes.

| Lake Street, eight visits per build | FPS | Mean frame p95 | Mean frame p99 | Sum of waits inside 4 m per visit |
| --- | ---: | ---: | ---: | ---: |
| First | 23.36 → 23.52 | 75.85 → 74.11 ms | 93.03 → 95.64 ms | 11.04 → 8.21 s |
| Return | 21.81 → 22.76 | 58.50 → 58.16 ms | 64.94 → 62.45 ms | 2.80 → 2.02 s |

The number requesting full detail within 4 m was 19 on every first Lake visit. An average 7.25 → 9 were already ready on first sample and 18 → 19 reached full detail while still within 4 m. Waiting sums across people, including the standing portions. Samples are roughly 85 ms apart or longer. Intervals of 100 ms or more rose from five to eleven on the first walks. Prairie first p95 was 41.80 → 42.05 ms and return p95 25.23 → 25.45 ms. Tremont travel distances varied. Fifteen fixed-clock stops matched pedestrian IDs. Five Lake stops matched the full 1871 building list for pixels, calls and triangles with shadows redrawn.

**Follow-up with other CPU work running.** A separate virtual machine was using roughly seven to eight cores. A first walk after the portrait refresh saw only 6/19 ready within 4 m. One walk on the actual dev merge saw 4/19 at 16 fps. A further eight Lake visits on the merged site alternated the six renderer files from the immediate parent 7e8667820f and the merge, in A B B A order with a same-page return for each. The outdoor roster remained 1,560. Two visits per build and direction provide limited evidence.

| Under load | FPS | Frame p95 | Full inside 4 m | Sum of waits inside 4 m |
| --- | ---: | ---: | ---: | ---: |
| First | 18.05 → 17.80 | 100.05 → 91.85 ms | 6.5 → 6 of 19 | 29.98 → 30.61 s |
| Return | 17.65 → 18.40 | 71.20 → 74.75 ms | 13.5 → 19 of 21 | 24.82 → 16.38 s |

**Keep open.** First visits under load and the 8.33 ms frame target remain unresolved. Separate profiles on the earlier candidate measured 19.4 ms median CPU renderer time and 10.52 ms GPU p95 on entry. Both builds showed a 31 ms first upload of a 2048² body map. One run also waited 32 ms in sign-closeups-1871.js hide for a UV readback. A 16-row then 2,032-row upload matched every mip and reduced the isolated call, but walking did not confirm a reliable gain. Retest end to end before adopting. The conservative crowd shadow test found no safe skips on the eastbound walk.

The final code passed all four Linux parts, full preflight (2,101 steps), 752 mobile and 749 desktop published checks, 35 upload checks and all 17 active GitHub checks. The Inspect smoke now checks the current Photos & illustrations label. Temporary road-test materials get a first draw before capture. Four consecutive desktop crossing tests passed without changing the visibility thresholds.

**Released 2026-12-29** (claim of run 12/29/2026, 6:01:37 PM CT): PR #3490 merged and verified on dev. Cold walks under load still miss close models and the 8.33 ms frame budget. Keep open.
