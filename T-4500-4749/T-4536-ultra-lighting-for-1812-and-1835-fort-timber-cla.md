---
id: T-4536
title: Ultra lighting for 1812 and 1835 — fort timber, clapboard and riverfront shadows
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
claimed_at: 2026-12-22T21:42:42.242Z
decision: null
decision_answer: null
group: T-4532,T-4536,T-4537,T-4538
---

Ultra lighting for 1812 and 1835 — fort timber, clapboard and riverfront shadows.

**Acceptance:** After T-4507 and T-4532, qualify and enable the new Ultra lighting independently for `1812` and `1835`. Apply the comparison, device budget, fallback and rollback checks in T-4532 to both.

## 1812

Walk through the Fort Dearborn gate and look across the river toward the Kinzie house. Inspect gaps between posts, gate hinges and roof edges in low sun. The palisade should cast distinct shadows without shimmer or light leaks. Check that the river reflection remains separate from window glass.

## 1835

Compare the Sauganash corner, Green Tree Tavern and a view from the forks. Inspect clapboards, porch posts and window ledges at walking distance and along the block. Confirm that moving foliage retains a stable shadow and that early panes do not read as modern mirrors. Repeat the walk with confidence colors enabled.

Save matched daytime and dusk views and a device result for each scene. Preserve the evidence and geometry for both settlements. Leave either scene on its baseline independently if its checks fail.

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

Frame times include browser pacing. Calls and triangles are medians from Three's render counter, which counts a multi-draw as one call. Textures are end-of-pass counts. The Ultra targets reported 43,008,000 bytes throughout. The extra 2048² depth and color attachments add an estimated 20 MiB alongside the 6144² district map. Texture counts are not a physical VRAM measurement. There was no WebGL error or lost context in the measured walks.

The governor uses 18.3 ms and 33.5 ms p80 targets to adjust live pacing. A fixed-size harness step bypasses adaptive pacing. Of the tested walks, 1871 stayed in the 30 fps band and 1812 exceeded 33.5 ms even with the original lighting. The others stayed inside 18.3 ms on the last combined pass. The ordinary Full triangle reference is 3.63 million, 5.615 million in 1871 and 4.7 million in 1904. Ultra adds work to Full. The fort and the 1893 fair were already above that reference before close shadows. The 1893 downtown walk crossed it with the additional pass. The two 1893 walks still took under 10 ms per frame at p80 on this device. No lower tier or budget was raised. I accepted these costs for the requested opt-in desktop rollout on this GPU. Check slower hardware separately.

Compare the scene with `&prairieLight=0`, `&prairieLight=shadows` or neither parameter. To roll back one scene, set its entry to false in prairie-light.js or add `&prairieLightOff=<scene id>` to a test URL. Regenerate the original, shadow-only and combined PNGs and per-frame data with `node tools/ultra_walk.mjs <local-walk-url> <out> <scene id>` from chicago/4d with Playwright and Chrome installed. The matched views, raw passes and review page were saved on the owner's Mac in Chicago-4D/Ultra-all-years.

The fort walk crossed the two open gates. I checked the palisade and distant Kinzie bank, the Sauganash, Green Tree Tavern and the forks. The fort is the limiting case. Its combined median increased by 2.5 ms over the warmed original. Individual leaves can differ from their shared shadow shape. The 1835 route also completed with confidence colors.

Both scenes passed desktop entry, individual rollback and the emulated phone check. The close and near tree variants share a shadow shape in both sun passes so swapping the visible leaves no longer changes the whole shadow. I saw no large tree shadow jump or abrupt light band on the sampled routes.

After these measurements, 8e3bf5336 updated the test tool to respect PW_EXECUTABLE. The renderer is unchanged. All seven entry checks also passed locally with the camera changes from #3183.
