---
id: T-4537
title: Ultra lighting for 1871 and 1893 downtown — masonry, shop windows and elevated streets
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
claimed_at: 2026-12-22T21:42:42.243Z
decision: null
decision_answer: null
group: T-4532,T-4536,T-4537,T-4538
---

Ultra lighting for 1871 and 1893 downtown — masonry, shop windows and elevated streets.

**Acceptance:** After T-4507 and T-4532, qualify `1871` and `1893_downtown` independently with the matched views, motion, device budgets, fallback and rollback checks in T-4532. Keep the fairgrounds selector separate.

## 1871

Reuse the T-4534 street views where possible. Walk a Lake Street storefront block and the river crossing, then check a residential street. Compare carved trim, projecting signs, awnings and glass at eye level. Ensure details remain readable in shade, the existing October sun and exposure are preserved, and shadow transitions hold in a long view. Check window glow after dark and verify that inspection and confidence colors still work.

## 1893 downtown

Compare the Palmer House frontage and the approach beneath the Congress terminal. Check shadow continuity on stairs and below the tracks, storefront panes at glancing angles, and a long street view outside the close map. Test a transition between downtown and the exposition with just one enabled. Save evidence and enable or roll back each scene separately.

**1893 downtown comparisons · December 22, 2026**

- Use the Palmer House State Street frontage for masonry relief and shop-window reflections. At the [Congress terminal](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/worlds-fairs/1893/downtown/CONGRESS-TERMINAL.md), check the shadow below the end girder, visibility of the west windows and canopy silhouette. Keep the later Loop out of the scene.
- Compare Ultra on and off at the same position, hour and exposure using T-4532. Save both frames and the frame-time change. Track missing façades and building depths separately under [1893 photo priorities, item 8](../1893-PHOTO-REVIEW.md). These checks cover the 1893 part only.

## Mac qualification · December 22, 2026

[Grouped PR #3185](https://github.com/kevinrhaas/chicago/pull/3185) covers T-4532, T-4536, T-4537 and T-4538. All six changed renderer modules matched the published copy of 7b4f8ffbd byte for byte. The comparison used Chrome 159 on an Apple M5 Max through ANGLE Metal, AC power, 1280 × 800, Full detail with Ultra. Each route passed the same positions and orientations in both directions, turning toward the sun. I held scene time and exposure constant across the three treatments. The six passes ran in original, shadows, combined, combined, shadows, original order. The table uses the last pass of each treatment to reduce startup bias. The fort was run again after allowing character assembly to settle.

| Scene | Lighting | Poses | Median / p80 / p95 (ms) | Renderer calls | Triangles | Textures |
|---|---|---:|---|---:|---:|---:|
| 1871 | original | 496 | 24.7 / 26.7 / 31.7 | 1,176 | 4,682,726 | 1,134 |
| 1871 | shadows | 496 | 26.6 / 28.0 / 33.8 | 1,324 | 5,282,767 | 1,136 |
| 1871 | combined | 496 | 26.6 / 28.4 / 34.5 | 1,324 | 5,282,767 | 1,136 |
| 1893_downtown | original | 496 | 8.3 / 8.4 / 9.5 | 248 | 2,928,213 | 323 |
| 1893_downtown | shadows | 496 | 8.3 / 8.4 / 10.3 | 350 | 4,199,414 | 325 |
| 1893_downtown | combined | 496 | 8.3 / 8.4 / 8.5 | 350 | 4,199,414 | 325 |

Frame times include browser pacing. Calls and triangles are medians from Three's render counter, which counts a multi-draw as one call. Textures are end-of-pass counts. The Ultra targets reported 43,008,000 bytes throughout. The extra 2048² depth and color attachments add an estimated 20 MiB alongside the 6144² district map. Texture counts are not a physical VRAM measurement. There was no WebGL error or lost context in the measured walks.

The governor uses 18.3 ms and 33.5 ms p80 targets to adjust live pacing. A fixed-size harness step bypasses adaptive pacing. Of the tested walks, 1871 stayed in the 30 fps band and 1812 exceeded 33.5 ms even with the original lighting. The others stayed inside 18.3 ms on the last combined pass. The ordinary Full triangle reference is 3.63 million, 5.615 million in 1871 and 4.7 million in 1904. Ultra adds work to Full. The fort and the 1893 fair were already above that reference before close shadows. The 1893 downtown walk crossed it with the additional pass. The two 1893 walks still took under 10 ms per frame at p80 on this device. No lower tier or budget was raised. I accepted these costs for the requested opt-in desktop rollout on this GPU. Check slower hardware separately.

Compare the scene with `&prairieLight=0`, `&prairieLight=shadows` or neither parameter. To roll back one scene, set its entry to false in prairie-light.js or add `&prairieLightOff=<scene id>` to a test URL. Regenerate the original, shadow-only and combined PNGs and per-frame data with `node tools/ultra_walk.mjs <local-walk-url> <out> <scene id>` from chicago/4d with Playwright and Chrome installed. The matched views, raw passes and review page were saved on the owner's Mac in Chicago-4D/Ultra-all-years.

On Lake Street I compared signs, shaded windows and evening glow. The residential view retains dappled shade. Only the detailed pane mask gets new reflections. The 1871 walk also completed with confidence colors. Downtown 1893 uses the Palmer frontage and Congress approach. Painted window areas remain part of their facade material.

Both downtown scenes passed desktop entry, individual rollback and the emulated phone check. The existing 1871 warning about a household with no nearby walk was unchanged. I saw no abrupt light band or doubled shadow in the matched views. Reflections on the 1893 walk remain subtle.

After these measurements, 8e3bf5336 updated the test tool to respect PW_EXECUTABLE. The renderer is unchanged. All seven entry checks also passed locally with the camera changes from #3183.
