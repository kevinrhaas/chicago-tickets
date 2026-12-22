---
id: T-4538
title: Ultra lighting for the 1893 and 1933 fairs — exhibition halls, water and night lighting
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

Ultra lighting for the 1893 and 1933 fairs — exhibition halls, water and night lighting.

**Acceptance:** After T-4507 and T-4532, qualify `1893` and `1933` independently using the matched views, motion, device budgets, fallback and rollback checks in T-4532. This ticket does not enable `1893_downtown`.

## 1893 exposition

Compare the Grand Basin west bank and the Midway at Woodlawn. Check white ornament in sunlight and under cornices, water beside the buildings and distant façades while walking the basin edge. Preserve whites without clipping the relief. Check the evening lamps and the return to downtown.

## 1933 exposition

Use the Avenue of Flags, mainland lagoon bank and Northerly Island. Include moving flags or vehicles, a glazed pavilion and a night view with colored illumination. Check that glass does not reflect the wrong side of a silhouette, water keeps its own reflections and moving lights leave no trails. Reuse documented viewpoints from T-4454 where applicable.

Compare the busiest view in each fair with its baseline on an Ultra GPU. Verify both fair entrances on phones with the extra pass absent. Record separate results and exercise each scene's off switch before enabling it.

## Mac qualification · December 22, 2026

[Grouped PR #3185](https://github.com/kevinrhaas/chicago/pull/3185) covers T-4532, T-4536, T-4537 and T-4538. All six changed renderer modules matched the published copy of 7b4f8ffbd byte for byte. The comparison used Chrome 159 on an Apple M5 Max through ANGLE Metal, AC power, 1280 × 800, Full detail with Ultra. Each route passed the same positions and orientations in both directions, turning toward the sun. I held scene time and exposure constant across the three treatments. The six passes ran in original, shadows, combined, combined, shadows, original order. The table uses the last pass of each treatment to reduce startup bias. The fort was run again after allowing character assembly to settle.

| Scene | Lighting | Poses | Median / p80 / p95 (ms) | Renderer calls | Triangles | Textures |
|---|---|---:|---|---:|---:|---:|
| 1893 | original | 658 | 8.4 / 8.9 / 9.4 | 507 | 5,016,168 | 315 |
| 1893 | shadows | 658 | 8.9 / 9.5 / 10.0 | 623 | 6,812,102 | 317 |
| 1893 | combined | 658 | 8.8 / 9.5 / 10.0 | 645 | 6,812,102 | 317 |
| 1933 | original | 560 | 10.1 / 11.3 / 12.1 | 350 | 2,312,444 | 273 |
| 1933 | shadows | 560 | 10.9 / 11.7 / 12.3 | 418 | 2,677,660 | 275 |
| 1933 | combined | 560 | 10.6 / 11.6 / 12.2 | 418 | 2,677,660 | 275 |

Frame times include browser pacing. Calls and triangles are medians from Three's render counter, which counts a multi-draw as one call. Textures are end-of-pass counts. The Ultra targets reported 43,008,000 bytes throughout. The extra 2048² depth and color attachments add an estimated 20 MiB alongside the 6144² district map. Texture counts are not a physical VRAM measurement. There was no WebGL error or lost context in the measured walks.

The governor uses 18.3 ms and 33.5 ms p80 targets to adjust live pacing. A fixed-size harness step bypasses adaptive pacing. Of the tested walks, 1871 stayed in the 30 fps band and 1812 exceeded 33.5 ms even with the original lighting. The others stayed inside 18.3 ms on the last combined pass. The ordinary Full triangle reference is 3.63 million, 5.615 million in 1871 and 4.7 million in 1904. Ultra adds work to Full. The fort and the 1893 fair were already above that reference before close shadows. The 1893 downtown walk crossed it with the additional pass. The two 1893 walks still took under 10 ms per frame at p80 on this device. No lower tier or budget was raised. I accepted these costs for the requested opt-in desktop rollout on this GPU. Check slower hardware separately.

Compare the scene with `&prairieLight=0`, `&prairieLight=shadows` or neither parameter. To roll back one scene, set its entry to false in prairie-light.js or add `&prairieLightOff=<scene id>` to a test URL. Regenerate the original, shadow-only and combined PNGs and per-frame data with `node tools/ultra_walk.mjs <local-walk-url> <out> <scene id>` from chicago/4d with Playwright and Chrome installed. The matched views, raw passes and review page were saved on the owner's Mac in Chicago-4D/Ultra-all-years.

I checked the Grand Basin, Midway, French Pavilion, Avenue of Flags, lagoon, Northerly Island and exhibition district, including night illumination. Painted atlas windows and transparent showrooms keep their original treatment. The added shadow pass was most expensive in triangle count at the 1893 fair, with a 0.4 ms increase in the warmed median.

Both fairgrounds passed entry, individual rollback and phone emulation. There was no additional map in the phone tests. I saw no abrupt light band in the matched views. Rapidly toggling Ultra and changing detail at the 1893 fair intermittently gave GL_INVALID_VALUE from glGetProgramiv. I reproduced this twice with the unmodified dev renderer. The repeated checks passed with the same assertions and the timed routes were clear. This remains a separate issue.

After these measurements, 8e3bf5336 updated the test tool to respect PW_EXECUTABLE. The renderer is unchanged. All seven entry checks also passed locally with the camera changes from #3183.
