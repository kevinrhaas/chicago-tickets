---
id: T-4027
title: 1893 Columbian Exposition: register historic maps and build a terrain-only Jackson Park and Midway preview
state: done
epic: GROUND
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-06
closed: 2026-12-07
pr: 2728
claimed_by: Codex 12/6/2026, 5:31:49 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T12:11:26Z
claimed_run: null
claimed_at: 2026-12-07T06:53:13.657Z
decision: null
decision_answer: null
---

1893 Columbian Exposition: register historic maps and build a terrain-only Jackson Park and Midway preview.

## Acceptance

- Register the [1893 Union News/Rand McNally map](https://commons.wikimedia.org/wiki/File:1893_Worlds_Columbian_Exposition_map_by_Union_News.jpg) in the project datum, record controls, independent checkpoints and distortion. Compare shoreline and water features with [Park District Drawing 489](https://www.chipublib.org/blogs/post/happy-birthday-frederick-law-olmsted/), not a modern basemap.
- Produce a dated Jackson Park / Midway land-water mask covering the lakefront, Court of Honor / Grand Basin, lagoons, Wooded Island and the dry Midway. Keep bridges and piers separate from ground and do not use 1904's Prairie Avenue coastline.
- Generate a terrain-only dev preview with evidence grades, explicit vertical datum/height assumptions, checked dry spawn and correct land/water topology. Keep the first terrain free of unverified pavilion geometry. Verify 1904 and the other existing scenes still resolve to their original terrain.

## Verified first trace

The Union News map starter contains three open lake-edge segments, four water bodies, and Wooded Island as a lagoon exclusion; all eight geometries checked valid. Nine reused registration points fit at 6.49 m RMS; maximum leave-one-out residual 13.21 m. Those are internal consistency values, not independent accuracy. The Midway and elevations are not traced.

## Incremental delivery and city context · owner direction 2026-12-06

1. Ship reusable source, alignment and trace inputs as the first focused dev PR, with validation and no launcher change. Keep draft until normal gates permit.
2. Land the Jackson Park and Midway terrain-only preview separately, preserving this ticket's existing acceptance. Then deliver a 1904-scale walkable context ring: first 1–3 blocks along the fair edges and the Midway, especially Stony Island, the Hyde Park edge, and station approaches. Use period street/block and rail geometry. Give background buildings simple, clearly reconstructed masses; no invented named occupants.
3. Deliver a second walkable district downtown in its own PR. Starter bounds (modern labels for orientation only): Chicago River south bank to Congress, Dearborn to the historical lake edge, including Michigan Avenue, State Street and fair-season transport access. Validate limits against period evidence instead of using present Grant Park or the later elevated Loop. On the overview, connect both districts with a sourced rail corridor or a labeled jump; no obligation to model every intervening block. Add a continuous ride or more blocks only after route evidence and budget checks.

Sources: [UChicago's dated city and fair maps](https://www.lib.uchicago.edu/e/collections/maps/chi1890/home.html): Raymond & Whitcomb 1893 fair and vicinity for the neighborhood, Chicago Tribune's c.1893 souvenir map for downtown, and 1892 Rand McNally street sheets cross-checked for fair-year changes. [C.D. Arnold, vol. XI plates 1–2](https://www.chipublib.org/fa-c-d-arnold-photographic-collection/) for fair rail and streetcar approaches. Use the 1894 insurance atlas only as adjacent-year corroboration, with no automatic backdating.

## Launcher direction · owner, 2026-12-06

Add the 1893 walkthrough to the dev launcher as In development when the terrain lands. Mark 1812, 1835, 1871 and 1904 Ready. Verify the destination on desktop and touch.
