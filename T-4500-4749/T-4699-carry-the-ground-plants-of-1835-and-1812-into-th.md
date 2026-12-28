---
id: T-4699
title: Carry the ground plants of 1835 and 1812 into the whole Unreal years
state: done
epic: RENDERING
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: 2026-12-28
pr: 3446
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-28T19:39:06Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

The successor of T-1474, which carried reeds, grasses and flowers for one 200 m tile of the 1835 river bank. The whole years of 1835 and 1812 have none, so their banks and prairie are bare where the web's are thick with plants (seen side by side on 2026-12-27). Part of the owner's direction that Unreal should look as good as or better than the web.

**Acceptance**
- In every tile the number of plants of each kind equals the web's, or the difference has a named reason.
- Plants load and unload with their tiles, and light comes through their leaves.
- Median, slowest 5% and memory are measured with and without plants on one 800 m walk along the river, and the price is written here before the plants are kept.
- A second import changes nothing.
- Pictures of the river bank and of the 1812 prairie, web beside Unreal, are in this ticket.

**Not included:** wind, other seasons, other years.

## Note, 2026-12-27: how many plants 1835 and 1812 have, and how a year will hold them

Counted from the web's own deal over all 326 tiles of 1835; 316 of them have plants. In 1812 all 315 planted tiles were counted the same way.

**1835**

| Kind | In the year | Densest tile |
|---|---|---|
| Grasses, sedges and reeds (33 species) | 46,194,263 | 292,220 (e2_n-19) |
| Flowers | at least 2,073,233 | 13,837 (e1_n4) |
| Rosettes | at least 471,651 | 9,558 (e2_n-12) |
| Shrubs | at least 296,112 | 13,781 (e1_n4) |
| Flower and seed heads on the flowers and on distant grass | at least 16,728,217 | 80,884 of one kind (e2_n3) |
| **All** | **at least 65,763,476** | **415,058** (e2_n-17) |

- The median tile has 196,721 plants. The tile of T-1474, in town, has 36,374.
- Flowers, rosettes, shrubs and heads are lower limits, for two reasons. In the densest places the web fills its own lists and drops the rest. And the count was read from a standing eye, round which the web leaves out the plants that would touch the visitor; on three tiles read again from above, that was 149 plants beside the 185,031 counted. The packed files will give the exact numbers. The heads on nearby grasses, about 2.8 million by an estimate from one 10 m square in eight, are not in the table.

| Grasses within | Most round one eye | Mean on planted ground |
|---|---|---|
| 8 m | 1,622 | 1,023 |
| 31 m | 21,938 | 13,676 |
| 62 m | 88,478 | 54,125 |
| 100 m | 229,958 | 138,050 |

**1812:** at least 81,816,518 plants, with 415,058 in the densest tile (e2_n-17) and 239,406 in the median one.

| Kind | In the year | Densest tile |
|---|---|---|
| Grasses, sedges and reeds | 57,338,484 | 292,224 (e2_n-5) |
| Flowers | at least 2,539,124 | 13,839 (e1_n3) |
| Rosettes | at least 570,223 | 9,453 (e2_n-12) |
| Shrubs | at least 423,711 | 13,781 (e1_n4) |
| Heads on the flowers and on distant grass | at least 20,944,976 | 81,289 of one kind (e2_n2) |

**Decided in the Unreal work, 2026-12-27: packed lists and a small C++ component.** Each tile gets a packed file of its plants, and the component stands up only those near the visitor. Listing every plant in the level, as T-1474 does, would come to about 19 GB for 1835 (extrapolated from 5,199 plants). Packed at 13 bytes each, the estimate is about 0.9 GB for 1835 and 1.1 GB for 1812; above 1.5 GB the choice is looked at again. Porting the web's deal to C++ was not taken: it would have to follow every later change of the web's.

What the component must keep:
- Plants per kind and tile in the packed files are added up against the web's deal, and a test in the engine compares what stands round one eye with the list.
- A packaged app reads the packed files from its own package, proven on one small area before 1835 whole.
- No hitches: reading and building off the game thread, cells of about 16 to 32 m, a limit per frame. The worst frame of a walk at running speed is reported.
- No collision, and no plants in buildings or on roads beyond what the web has.
- A project without plant files works as before.

**First, with listed plants:** the 800 m walk and a standing view in the densest tile, each timed with grasses drawn to 62, 45 and 31 m. The densest tile decides the distance.

The next whole import of the four years goes ahead without plants.

## Completion note (PR 3446)

The whole years of 1835 and 1812 now have the web's grasses, reeds, flowers and shrubs in Unreal. They came with PR 3444; PR 3446 gave them the light through their blades.

**Before and after.** The same spot in 1835's prairie (tile e2_n-6), without the plants and with them:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/362886634a701a94d6a8c0bcac63cc81f244bf06/evidence/unreal-2026-12-26/plants-2026-12-28/1835-prairie-before-after.jpg?raw=true" width="900" alt="1835 prairie in Unreal: bare ground before, tall grass and flowers after">

**Web on the left, Unreal on the right.** 1812's prairie, 1812's grass under trees, 1835's river bank:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a69f2be100a6b9bf98fff14c503d403776c5675b/evidence/unreal-2026-12-26/years-last-2026-12-28/plants-web-unreal.jpg?raw=true" width="900" alt="Ground plants of 1812 and 1835: web on the left, Unreal on the right">

| Asked | Result |
|---|---|
| As many plants of each kind as the web, in every tile | Counted again from the packed files on 2026-12-28: no tile of either year differs from the web's deal. 1835 has 68,773,457 plants in 316 tiles (903 MB), 1812 has 85,537,935 in 315 tiles (1,123 MB). |
| They load and unload with their tiles | A small C++ component stands up the plants within 62 m of the visitor and takes them down behind. The packaged 1835 app was walked 829 m on Lake Street and along the river without a stop. |
| Light comes through the leaves | Yes, with the web's own numbers, at 0.55 of its strength. The full amount glared in Unreal. |
| The price on one walk along the river | In the table below. |
| A second import changes nothing | 0 imported, 0 retired, in both years. |

**The price**, 1835, walking south along the river from n -160 at 5 m a second (M5 Max, 1920x1080, editor binary, 2026-12-27):

| | Median | Slowest 5% | Worst frame | Peak memory |
|---|---|---|---|---|
| Without plants | 15.2 ms | 16.3 ms | 55.2 ms | 11.6 GB |
| With plants to 62 m | 17.2 ms | 19.4 ms | 62.6 ms | 12.6 GB |

The recording without plants stopped after 141 of the walk's 160 seconds, because it holds a fixed number of frames. Drawing the grasses only to 45 or 31 m saved 0.1 ms, standing in dense prairie, so 62 m was kept.

In 1812, on a 520 m walk through the prairie, the plants cost 7 ms (15.7 ms without, 22.7 ms with them). A sky that is drawn once brings the walk with plants to 13.2 ms; that change is not on dev yet and belongs to T-3910.

**Still different from the web**
- The grass under 1812's trees is about twice as bright as on the web, and 1835's river bank 1.8 times.
- Two things of the web's light are left out: the brighter rim of a wild petal, and a small bounce of the sky between blades.
- In the densest places the web fills its own lists of flowers and shrubs and drops the rest. Unreal has what the web shows.
