---
id: T-4675
title: A whole year as an Unreal app: package one year's tiles as a Mac app, walk it, and set the method for all seven scenes
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-28
pr: 3461
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-29T04:19:42Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

A whole year as an Unreal app: package one year's tiles as a Mac app, walk it, and set the method for all seven scenes.

Kevin, 2026-12-27: "All years including 1933 and 1893 should also be deployed in unreal also"

So far only 400 m blocks of a year have been packaged (Mac preview 0.2.0 is one). This ticket packages one whole year first.

**Acceptance:**
- One year's whole tile level is packaged as a Mac app from a commit whose checks passed, with a receipt and a checksum.
- The app is built from the whole-year tiles, not from `export_web_slice.mjs`, and includes the stone blocks along the lake that preview 0.2.0 lacks.
- Tiles load and unload on a walk of at least 800 m with no hole in the ground and no stop at a tile edge. Frame time and memory are recorded.
- The app's size is written down, with what it means for a download.
- The written method covers all seven scenes: 1812, 1835, 1871, 1893, downtown 1893, 1904 and 1933. One bounded ticket is filed for the others.
- Nothing goes to testers without Kevin's word for that app.

## Completion note (PR 3461)

1904 is packaged as one whole year, and so are the other six scenes. The app is built by `build_year_app.py` from the whole-year tiles. The code came with PRs 3446, 3452, 3455, 3458 and 3461; the method is in `docs/unreal/TILES.md`, "A year as a Mac app".

**Before and after:** the stone slope by the lake in 1904. Web on the left, Unreal before in the middle (a second, coarser ground lay over the stones), Unreal after on the right.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6617dbb797a20b37900b20b5eb0244d35a1c879e/evidence/unreal-2026-12-26/one-ground-2026-12-28/stones-web-before-after.jpg?raw=true" width="900" alt="1904 lake shore: web, Unreal before with grass over the stones, Unreal after">

**The final 1904 app** (right) beside the web (left), with the weeds green again:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/975ff49147d437a1cef786c2f0f035f7502befcf/evidence/unreal-2026-12-26/app-1904-2026-12-28/stones-1904b.jpg?raw=true" width="900" alt="1904 lake shore: web on the left, the packaged Unreal app on the right">

**Its map**, with 1904's 306 places:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/3e2299ae156642388d3fa60d34599138e6b72529/evidence/unreal-2026-12-26/app-1904-2026-12-28/web-left-app-right.jpg?raw=true" width="900" alt="The map of 1904 on the web and in the packaged Unreal app">

**Six of the seven scenes in Unreal** (1871 from the import project, the others from their packaged apps):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/0e87036e825bea94f07223d085ff60d9a4bfe393/evidence/unreal-2026-12-26/all-years-2026-12-28/all-years-unreal.jpg?raw=true" width="900" alt="Unreal views of 1812, 1835, 1871, 1893, 1904 and 1933">

Walks in the packaged apps, M5 Max, 1600x900:

| Year | Walk | Median | Slowest 5% | Memory peak | App | ZIP to download |
|---|---|---|---|---|---|---|
| 1904 | 833 m | 9.1 ms | 11.1 ms | 9.0 GB | 2.1 GB | 1.5 GB |
| 1835 | 829 m | 8.3 ms | 9.3 ms | 5.7 GB | 2.5 GB | 1.9 GB |
| 1871 | 927 m | 8.7 ms | 10.3 ms | 10.1 GB | 5.2 GB | 4.3 GB |
| 1893 fair | 878 m | 8.3 ms | 9.3 ms | 6.2 GB | 1.4 GB | 0.8 GB |
| 1893 downtown | 1,007 m | 8.2 ms | 9.2 ms | 5.6 GB | 1.7 GB | 1.2 GB |
| 1933 | 883 m | 8.5 ms | 8.9 ms | 6.2 GB | 1.5 GB | 1.0 GB |
| 1812 | 1,173 m | 12.0 ms, not valid | 22.6 ms, not valid | 6.1 GB | 2.5 GB | 1.9 GB |

- 1904's app: built from e6502cb7fda29a, whose checks passed (PR 3461); ZIP sha256 25e43935693c8c21b76b3a0e89a7965ff50d114e2285ba9949df39e785479ee8.
- Every walk passed all its points with no stop at a tile edge. Places where the ground is drawn twice: 0 in every year.
- A download is 0.8 to 1.9 GB, except 1871 with 4.3 GB.
- 1812's times do not count: another program was using about eight processor cores. That walk is timed again.

**Known limits**
- A single frame of 50 to 60 ms was seen on the walks of 1904, 1835 and 1871; the cause is not known yet.
- The 1871, 1933 and both 1893 apps in the table were built before the map fix and find no places on their map. They are built again.
- No further ticket was filed: the other scenes are packaged here too. What Unreal still lacks beside the web belongs to T-4670 (1933's South Side, joints and finishes), T-4676 (1893's stone and brick) and T-3910 (1812's far prairie, 1871's soot and mud). People are missing in every year.
- Nothing went to testers. Kevin has approved 1835 only, once the live page offers one download per year.
