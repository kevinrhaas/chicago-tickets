---
id: T-4532
title: Ultra lighting across years — add per-scene controls and repeatable comparison runs
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-22
closed: 2026-12-22
pr: 3185
claimed_by: run 12/22/2026, 3:42:41 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-22T22:36:03Z
claimed_run: null
claimed_at: 2026-12-22T21:42:42.237Z
decision: null
decision_answer: null
group: T-4532,T-4536,T-4537,T-4538
---

Ultra lighting across years — add per-scene controls and repeatable comparison runs.

**Acceptance:** An Ultra user can compare a scene with and without the new lighting at the same pose. Each scene can be disabled independently without changing anyone's saved detail setting. This ticket enables no additional scene.

## Dependencies and scope

Build on T-4507 once the 1904 pilot is integrated. Preserve its original Ultra comparison and make the selector explicit for `1812`, `1835`, `1871`, `1893`, `1893_downtown`, `1904` and `1933`. Treat the two 1893 scenes separately. Unknown scenes default to the established lighting. T-4536, T-4537 and T-4538 can then proceed independently.

## Checks every rollout uses

- Save a baseline and candidate at the same commit, camera, hour, weather and exposure. Hold other effects constant. Compare the original Ultra, shadows alone and the combined result, then walk both directions through the shadow blend and turn toward the sun. Check at least one night view.
- Check close detail, distance, glass at shallow angles and reflections near screen edges. Require no abrupt bands, double shadows, visible crawling on stationary surfaces or false reflections on water and transparent panes. Preserve documented materials, confidence overlays, evidence links and dated geometry.
- Record the device, resolution, median and p95 frame time, draw calls, triangles, texture memory and errors for the same route on an Ultra-capable GPU. Compare with existing scene budgets. Document any measured regression and its disposition. Software captures can demonstrate correctness only. Retain the original lighting if a scene exceeds its budget.
- Switch years, change detail, enter XR where available and turn Ultra off. Verify no extra shadow map on mobile, lower tiers or XR, no resource growth after repeated switches and no breakage of the original water or occlusion effects. Exercise both desktop and phone entry checks. Test disabling one scene and confirm the others are unchanged.
- Attach the matched views, measurements and result per scene. Keep any failing scene disabled and record the failing stand and rollback check on its own rollout ticket.

## Mac qualification · December 22, 2026

[Grouped PR #3185](https://github.com/kevinrhaas/chicago/pull/3185) covers T-4532, T-4536, T-4537 and T-4538. All six changed renderer modules matched the published copy of 7b4f8ffbd byte for byte. The comparison used Chrome 159 on an Apple M5 Max through ANGLE Metal, AC power, 1280 × 800, Full detail with Ultra. Each route passed the same positions and orientations in both directions, turning toward the sun. I held scene time and exposure constant across the three treatments. The six passes ran in original, shadows, combined, combined, shadows, original order. The table uses the last pass of each treatment to reduce startup bias. The fort was run again after allowing character assembly to settle.

| Scene | Lighting | Poses | Median / p80 / p95 (ms) | Renderer calls | Triangles | Textures |
|---|---|---:|---|---:|---:|---:|
| 1812 | original | 382 | 34.5 / 43.0 / 49.1 | 2,481 | 4,873,736 | 1,313 |
| 1812 | shadows | 382 | 37.3 / 46.3 / 52.1 | 3,336 | 6,545,420 | 1,315 |
| 1812 | combined | 382 | 37.0 / 45.9 / 52.2 | 3,336 | 6,545,420 | 1,315 |
| 1835 | original | 424 | 9.7 / 16.6 / 21.1 | 296 | 1,884,444 | 661 |
| 1835 | shadows | 424 | 10.2 / 18.2 / 22.0 | 306 | 1,902,600 | 663 |
| 1835 | combined | 424 | 10.2 / 16.9 / 21.9 | 306 | 1,902,600 | 663 |
| 1871 | original | 496 | 24.7 / 26.7 / 31.7 | 1,176 | 4,682,726 | 1,134 |
| 1871 | shadows | 496 | 26.6 / 28.0 / 33.8 | 1,324 | 5,282,767 | 1,136 |
| 1871 | combined | 496 | 26.6 / 28.4 / 34.5 | 1,324 | 5,282,767 | 1,136 |
| 1893_downtown | original | 496 | 8.3 / 8.4 / 9.5 | 248 | 2,928,213 | 323 |
| 1893_downtown | shadows | 496 | 8.3 / 8.4 / 10.3 | 350 | 4,199,414 | 325 |
| 1893_downtown | combined | 496 | 8.3 / 8.4 / 8.5 | 350 | 4,199,414 | 325 |
| 1893 | original | 658 | 8.4 / 8.9 / 9.4 | 507 | 5,016,168 | 315 |
| 1893 | shadows | 658 | 8.9 / 9.5 / 10.0 | 623 | 6,812,102 | 317 |
| 1893 | combined | 658 | 8.8 / 9.5 / 10.0 | 645 | 6,812,102 | 317 |
| 1933 | original | 560 | 10.1 / 11.3 / 12.1 | 350 | 2,312,444 | 273 |
| 1933 | shadows | 560 | 10.9 / 11.7 / 12.3 | 418 | 2,677,660 | 275 |
| 1933 | combined | 560 | 10.6 / 11.6 / 12.2 | 418 | 2,677,660 | 275 |
| 1904 | original | 342 | 14.2 / 15.3 / 17.2 | 630 | 3,614,985 | 2,539 |
| 1904 | shadows | 342 | 16.5 / 17.7 / 19.5 | 804 | 4,066,366 | 2,541 |
| 1904 | combined | 342 | 16.4 / 17.7 / 19.6 | 804 | 4,066,366 | 2,541 |

Frame times include browser pacing. Calls and triangles are medians from Three's render counter, which counts a multi-draw as one call. Textures are end-of-pass counts. The Ultra targets reported 43,008,000 bytes throughout. The extra 2048² depth and color attachments add an estimated 20 MiB alongside the 6144² district map. Texture counts are not a physical VRAM measurement. There was no WebGL error or lost context in the measured walks.

The governor uses 18.3 ms and 33.5 ms p80 targets to adjust live pacing. A fixed-size harness step bypasses adaptive pacing. Of the tested walks, 1871 stayed in the 30 fps band and 1812 exceeded 33.5 ms even with the original lighting. The others stayed inside 18.3 ms on the last combined pass. The ordinary Full triangle reference is 3.63 million, 5.615 million in 1871 and 4.7 million in 1904. Ultra adds work to Full. The fort and the 1893 fair were already above that reference before close shadows. The 1893 downtown walk crossed it with the additional pass. The two 1893 walks still took under 10 ms per frame at p80 on this device. No lower tier or budget was raised. I accepted these costs for the requested opt-in desktop rollout on this GPU. Check slower hardware separately.

Compare the scene with `&prairieLight=0`, `&prairieLight=shadows` or neither parameter. To roll back one scene, set its entry to false in prairie-light.js or add `&prairieLightOff=<scene id>` to a test URL. Regenerate the original, shadow-only and combined PNGs and per-frame data with `node tools/ultra_walk.mjs <local-walk-url> <out> <scene id>` from chicago/4d with Playwright and Chrome installed. The matched views, raw passes and review page were saved on the owner's Mac in Chicago-4D/Ultra-all-years.

The selector treats all seven scene IDs independently. The 1893 city and fair keep separate controls. Unknown scene IDs retain the original lighting. Unit tests covered the XR exclusion. A physical headset and phone were unavailable.

I reviewed the matched stills and sampled the videos. The local Review.html contains 43 original, shadow-only and combined comparisons plus seven recorded walks. The visible leaf clusters can change at distance. The two shadow passes now use the same tree shape through those changes. I saw no repeat of the large shadow jumps on these routes. All seven desktop entries and individual rollbacks passed, as did the phone emulation and lower detail checks. The 1904 walk initially showed changing texture counts during asset loading. In a separate 12-cycle test after loading, both extra textures were released each time. A rapid detail change at the 1893 fair can still trigger a WebGL warning on the previous dev build and this branch. See T-4538.

After these measurements, 8e3bf5336 updated the test tool to respect PW_EXECUTABLE. The renderer is unchanged. All seven entry checks also passed locally with the camera changes from #3183.
