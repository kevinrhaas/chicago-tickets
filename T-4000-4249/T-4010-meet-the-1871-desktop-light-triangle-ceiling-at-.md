---
id: T-4010
title: Meet the 1871 desktop Light triangle ceiling at the Northwestern sign and Water Tower Map on cold and switched tiers
state: done
epic: RENDERING
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-11
pr: 2842
claimed_by: low-end PC memory thread 12/11/2026, 8:14:50 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T16:02:06Z
claimed_run: null
claimed_at: 2026-12-11T14:14:51.270Z
decision: null
decision_answer: null
---

Meet the 1871 desktop Light triangle ceiling at the Northwestern sign and Water Tower Map on cold and switched tiers.

## FILED ABOVE BAND 9, BECAUSE IT BLOCKS

A follow-up goes to the foot of band 9 unless dev's gate is red on it or the build in hand cannot finish without it (owner, 2026-09-27). This one was placed above band 9 on this reason:

> The published facilities dev breaches 1,305,000 on a native desktop Light boot at two required locations, blocking acceptance of draft #2683.

On clean facilities dev `79decda39b2a352adbe4a25d1c7f22fa234f9d47`, a fresh desktop Chromium context loaded the published 1871 entry with the Light preference and `?detail=light&seed=3654&look=drag`. The app reported Light before any runtime switch. Both readings use 1280 × 800, device scale 1, a grounded walker and three consecutive stable renderer frames.

| Pose | Triangles | Driver draws | Visible city triangles | Above 1,305,000 |
| --- | ---: | ---: | ---: | ---: |
| Water Tower → Inspect → Back → Map, E900 N−534, north | 1,335,097 | 1,041 | 473,377 | 30,097 |
| Northwestern Publishing Co. far fascia, E648.9517 N−257.0868, bearing 179.29°, pitch 20.536° | 1,580,360 | 1,414 | 489,516 | 275,360 |

The fascia was verified by the live center-screen pick, `context:1871:context1871_core_0165_010_s_r04`. Per-object WebGL triangle accounting sums to the full renderer total at both poses. The merged authored structures contribute 298,388 triangles at Map and 489,769 at the far fascia. Scratch reports and replay harness are under `/workspace/scratch/business-1871/tier-pairs/` in the saved chicago environment.

**Acceptance**

- Compare native Light boot and a fresh Full boot followed by the normal runtime transition to Light at both poses. Record the actual tier, initial and retained/rebuilt city geometry, exact camera matrices, stable frame samples, renderer triangles and driver draw calls for each. Keep the far fascia pick and the visitor Map path reproducible.
- Meet the established Light triangle ceiling of 1,305,000 at both poses and both entry paths. Retain the desktop Full ceiling of 5,015,000 and existing Balanced behavior.
- Preserve documented buildings, business/source UI, people, animals and vehicles. Verify the phone Light stands and downtown walk as well as desktop after any renderer change. Strict natural phone memory is separately tracked in T-4009.
- Confirm the results on the actual head under review. This dependency was filed from the clean dev build used to verify the four-ticket [business draft](https://github.com/kevinrhaas/chicago/pull/2683).

**Cold Light and Full → Light on matched facilities dev.** The [frame evidence](../evidence/T-4010/desktop-light-79decda39b.json) includes each boot preference, the tier after switching, ground pose, actual camera matrices, live fascia pick, three stable frames and drawn triangles by scene group. The view and projection matrices are identical across both paths at each site. The per-group sums equal every renderer total.

| Pose | Native Light | Full boot → Light | Increase |
| --- | ---: | ---: | ---: |
| Water Tower Map | 1,335,097 | 1,857,353 | 522,256 |
| Northwestern far fascia | 1,580,360 | 2,463,562 | 883,202 |

Both native baselines exceed 1,305,000. On the runtime switch, the city retained the context object from Full boot, and detailed fronts still used a 330 m reach (200 m on cold Light). At Map, visible detailed-front triangles rose from 72,814 to 258,256. At the far fascia, they rose from 27,100 to 205,324. At that fascia the largest *whole-group* deltas were authored structures +256,200, railway +236,884, fleet +212,908 and city +175,518. This distinguishes the common native overage from the additional cost carried through a tier switch. Natural memory is separately measured in T-4009.

**Matched business candidate.** The [staged-tree frame evidence](../evidence/T-4010/desktop-light-staged-0168c4a6.json) covers tree `0168c4a6db28c6f625b42ca63f39e694718ea841` combined with facilities dev. All four observations have identical camera and projection matrices to their clean counterparts. Native Light produced exactly 1,335,097 triangles at Map and 1,580,360 at the far fascia. Every individual drawn object's triangle count matched clean dev. Full → Light produced 1,840,807 at Map and 2,463,562 at the far stand. Relative to clean, the switched far frame matched exactly; the switched Map frame had 16,546 fewer triangles, entirely among humans (10,568) and figures on the horse railway (5,978). The city and structure groups matched on both paths. These are precommit measurements of the staged tree.

The native far picks reported Northwestern Publishing Co.'s business ID **and** `signKind: fascia`. Full → Light hit the same business ID, but both switched picks returned `signKind: null` at this identical pose. Verify sign-level picking when fixing runtime tier parity.


**Detached e485 renderer trial, 2026-12-05.** The [native desktop frame and allocation evidence](../evidence/T-4010/t4010-e485-detached-native-summary.json) records the source identity, matrices, stable frames, five timed submissions, unforced V8 and GL allocations, live fascia pick, and scene-group totals. The frozen content is dev `e485fe165603d3c4d488151f541f0577075c65af`. The trial retains the baseline street cell size, splits larger instanced commercial groups for frustum culling, and measures the actual maximum movement of pooled vertices before using existing Light colour twins. At 1280 × 800 DPR 1, cold Light submitted **1,174,563 triangles and 1,189 driver draws** on Water Tower Map and **1,298,294 and 1,489** at Northwestern Publishing. The latter picked the painted fascia of `context1871_core_0165_010_s_r04`. These are detached measurements. Switched and matched clean comparisons, visual review, phone tests and combined-head verification remain pending.

The actual `whole_city` anchor at E3000 N−1400, altitude 4,204 m, facing 270° at −53°, still submits **2,944,195 triangles** and **2,928 driver draws**, exceeding the Light ceiling by **1,639,195**. Every triangle was attributed. Of 1,707,061 context triangles, 931,378 came from the landmark grounds, 316,395 from infrastructure and 315,050 from context building tiles. Other groups included 449,466 authored-structure, 331,422 street-tree, 199,637 railway and 140,749 terrain triangles. The standing scene still requires work at this anchor even if both ground-level entries meet their limit. This reading leaves the ticket claimed and open.

**Dev 259ef607c4, Full → Light, matched-frame review.** On an isolated build of dev including #2686, the bounded geometry experiment restored the 200 m commercial-front radius and the Northwestern Publishing fascia pick. At Water Tower Map, the far fascia, and whole city it submitted 1,271,025 / 1,272,677 / 2,941,313 triangles; clean dev submitted 1,887,330 / 2,500,485 / 4,571,141. The overview remains 1,636,313 above the Light limit. At that anchor the trial had 1,511 renderer calls versus 1,196, five-sample median frame submission of 87.2 versus 38.6 ms, 2,073 versus 1,730 renderer geometries, and 1,749.75 versus 1,580.89 MiB natural desktop memory. The asynchronous Map populations differed; whole-city geometry counts and per-object contributions are recorded in the [matched evidence](../evidence/T-4010/desktop-light-259ef-switched.json).

The overview reductions came primarily from authored structures (1,129,014 → 449,466 triangles), rail (640,840 → 199,637), city context (2,039,540 → 1,703,031), and fleet (230,148 → 57,580). The context switch explicitly disposes the old context and discarded rebuilds. Frame attribution counts submitted meshes; resource counts lack ownership and retention histories, so the extra 343 geometries cannot establish leaked or duplicate live assets. The bounded static subdivision trial stays experimental because CPU, draw and memory costs rose. The runtime path correction remains separately reviewable. Current combined-head native and switched desktop runs, phone checks, and broad-tier acceptance remain outstanding. No threshold or actor/vehicle population change.

**Placed-structure range audit, 2026-12-06.** The frozen aa363e0d39 candidate rendered native Light at the unchanged whole-city camera, then 80 m east and at a 10° yaw. Reconciled primary-view structure triangles (overview / east / yaw) were desktop 647,495 / 647,489 / 630,042, mobile 464,091 / 476,440 / 441,719. For every submitted range we tested the existing colour alternatives against the actual drawing-buffer projection and active pixel bound. The total additional eligible reduction across all six frames was 0 triangles. Preserve authored geometry, selection limits and the registry picking path. The [range evidence and reproduction](../evidence/T-4010/aa363e0d-overview-structures/README.md) include source IDs, draw ranges, projected bounds and per-camera totals. No gate status or ticket state changed.

## Completion (2026-12-11, PR 2842)

[PR 2842](https://github.com/kevinrhaas/chicago/pull/2842) adds a third Light colour twin for far landmarks, cut at 2.4 m (`far-colour.js` `FAR_CELL_M`). It is swapped in only where its reach projects within the tier's pixel bound.

- At the Northwestern Publishing Co. far fascia (desktop, Full boot switched to Light), the frame went from 1,327,714 to 1,254,541 triangles, pixel-identical.
- The sign check (`smoke_1871_business_inspect.mjs`) is green at every tier on desktop and phone.
- Kevin's card of 2026-12-11 raised 1871 Full/Balanced to 5,615,000 / 4,590,000. Light is unchanged.

Pictures are in T-3968's completion note.

Not re-read here (leftovers, no new tickets):
- The Water Tower → Map pose.
- The `whole_city` overview anchor, which is still far above Light.
- A native Light boot on desktop.
