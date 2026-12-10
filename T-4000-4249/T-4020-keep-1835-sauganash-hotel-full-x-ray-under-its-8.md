---
id: T-4020
title: Keep 1835 Sauganash Hotel Full X-RAY under its 8,900-driver-draw budget
state: done
epic: RENDERING
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-10
pr: 2814
claimed_by: run 12/10/2026, 8:48:47 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-10T16:41:50Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48569501658
claimed_at: 2026-12-10T14:48:48.414Z
decision: null
decision_answer: null
---

Keep 1835 Sauganash Hotel Full X-RAY under its 8,900-driver-draw budget.

**Acceptance**

- Measure both the actual adverse vessel-landing camera reached by the 1835 desktop Full stage 1–2 Sauganash framing sequence and the true hotel stand with normal confidence, BY GRADE, and both X-RAY grades after taking and leaving Hiram’s helm. Record native multidraw support, first/settled frame totals, and driver attribution by object and pass.
- Keep the existing 8,900-driver-draw limit and 3,870,000-triangle Full X-RAY limit. Demonstrate ghost pixels and pass ordering survive, the normal view restores, and no street or structure grades are hidden to meet a count.
- Pass desktop stages 1–2 and 13 on the final published artifact. Record at least one focused attribution at the adverse pose as a direct check. The clean full runner has passed this assertion while the same published clean checkout fails the focused pose.

**Measured evidence**

- Exact c8f0c32ac0 PR #2683 content build, desktop 1280×800, 1835 after the Sauganash Hotel framing call. The single failed assertion measured 11,865 driver draws against 8,900. One ghost pass submitted 63 Three.js renderer calls, with 400 targets, 5,692 opaque skips and 7 ghost skips. The combined driver tally expands multidraw and cannot be reconstructed by subtracting the 63 renderer calls. [Failed content job](https://github.com/kevinrhaas/chicago/actions/runs/47465993355/job/145510672715).
- Exact clean dev 07fa4d346c, canonical checkout publication. The full official stage passed 198 of 198 assertions once. The focused 1835 probe on that same revision measured 6,123 driver draws (393 renderer calls, 3,593,930 triangles) in both normal and BY GRADE. X-RAY first and settled both reached 11,866 driver draws (395 renderer calls, 4,584,506 triangles), 63 ghost renderer calls, and 7 ghost skips. Camera x/y/z 785.2112/5.6800/−59.8732, inferred ghost 0.5, reconstructed ghost 0.25. The narrower local sequence enters the scene, pilots and leaves the schooner, frames the hotel, holds the visual clock, and samples both grades. It does not replay all preceding stage actions. [Passing official clean job](https://github.com/kevinrhaas/chicago/actions/runs/47473787217/job/145528325567).
- At this clean landing pose, the ordinary and ghost color submissions combined for `structures:merged` rose from 3,283 to 6,565 driver draws and `terrain_base__e1834_harbor_cut` from 98 to 3,270. Shadow-material draws fell from 1,296 to 68. Instrumenting renderBufferDirect accounted for all 11,866 driver draws. Check the separate pass tallies and the color materials used when leaving out instances before selecting a renderer change.
- T-2646, T-2863 and T-3655 are closed. The original mechanism, earlier renderer-call calibration and stage-13 triangle regression are distinct. T-2981 established the current driver budget. T-3991 retains its release-gate record. This ticket is open for shared renderer investigation.

**Actual content artifact and targeted replay, 2026-12-05 UTC.** The exact failing baked artifact (Actions artifact 15909378965, build c8f0c32ac, 02:33:59 UTC) reproduced 11,865 driver draws and 4,580,705 triangles on both its first and settled ghost frame. Driver attribution accounts for all draws: 68 shadow, 552 ordinary color and 11,245 ghost color. The merged structures drew 3,279 submissions / 439,108 triangles on each of their back and front passes. The distant terrain drew 3,270 submissions / 55,152 triangles in its single-sided ghost pass. Both normal and BY GRADE were 6,122 draws. The clean 07fa4d346c visitor's matched reading was 11,866. The content candidate and clean dispatch use different publication workflows. All audited c8 local/CI 1835 geometry and renderer JS matched by SHA-256. The counts reproduce the blocker independently of the 1871 business search.

An isolated 1835-only terrain experiment packs the already sorted triangle indices for the distant base. Replayed the actual CI artifact's 7,503 terrain pieces at the exact captured camera and view matrices using the repository’s real sort/cull path. The unmodified, packed, restored sequences have the identical complete ordered-index SHA-256 beb26630c9e3ca80edd407533e7609836ecf13017336c91aeeed8d14a338b2ce. Their submissions were 3,270 → 1 → 3,270, with 55,152 triangles each. Real Three fixture also covers release, a moved instance, 1871 exclusion, and renderer exception restoration. The resulting 8,596 whole-frame driver count is an arithmetic projection pending a browser A/B on the actual content mirror. Triangle headroom at this instrumented pose remains separately unresolved. Evidence is in [the ticket's evidence directory](../evidence/T-4020/).

**Which view failed.** The source calls `frame('sauganash_hotel', 26)` after the Hiram helm sequence. The matching red local camera stands at E 785.211 / N 59.873 with hotel-framing yaw −3.76156 rad, more than 700 m from the documented hotel origin E 101.4 / N −130.6. This is the post-helm landing view. `boat-pilot.leave()` records a pending landing. The next `pilot.hold(walker)` moves the walker there using the current yaw and pitch; it can run after the independent hotel frame call. The focused repro deliberately performs leave and framing before the next visual step. Timing between the official smoke’s separate evaluations can let the landing settle first. Raw camera coordinates were not printed for the failed hosted run; its submitted total matches the focused landing pose exactly. Verify both the actual landing view and the true hotel stand with a second framing after landing, holding the declared limits on the original adverse path. A physical hotel measurement is pending.

**Physical browser A/B, 2026-12-05.** Chromium and SwiftShader rendered the real c8f0c32ac content artifact 15909378965 at 1280×800, DPR 1, Full detail. The compared page loaded the candidate terrain/Confidence modules over that mirror and enabled or disabled the packing operation on the identical live geometry. Both poses held the visual clock.

| Pose (east, north) | Driver draws, original → packed | Terrain ghost submissions | X-RAY triangles | Normal draws |
| --- | ---: | ---: | ---: | ---: |
| Hiram’s shore landing (785.2112126461, 59.8732383789) | 11,865 → 8,596 | 3,270 → 1 | 4,580,705 | 6,122 |
| True Sauganash Hotel stand (122.5, −100) | 4,550 → 2,393 | 2,158 → 1 | 2,689,206 | 2,185 |

In each case first and settled packed frames matched in cost and pixels. Disabling packing reproduced the original count. All 4,096,000 RGBA bytes matched the unmodified X-RAY at each pose, and normal restored byte-for-byte. X-RAY and tint differed on 453,502 channels at the landing and 1,638,855 at the hotel. Both draw measurements meet the unchanged 8,900 limit. The landing’s 4,580,705 triangles still exceed the 3,870,000 triangle ceiling, while the true hotel meets it. This patch combines the sorted submissions into a single indexed draw while keeping every sorted triangle. Runtime and smoke changes await review and exact integration head stage 1–2/13. The ticket remains claimed. [Raw physical comparisons and SHA-256 image hashes](../evidence/T-4020/physical-c8-ab.json).
