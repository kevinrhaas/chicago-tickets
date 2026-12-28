---
id: T-4699
title: Carry the ground plants of 1835 and 1812 into the whole Unreal years
state: open
epic: RENDERING
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-27
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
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

## Note, 2026-12-27: how many plants 1835 has, and how a year will hold them

Counted from the web's own deal over all 326 tiles of 1835; 316 of them have plants. 1812 is being counted.

| Kind | In the year | Densest tile |
|---|---|---|
| Grasses, sedges and reeds (33 species) | 46,194,263 | 292,220 (e2_n-19) |
| Flowers | 2,073,233 | 13,837 (e1_n4) |
| Rosettes | 471,651 | 9,558 (e2_n-12) |
| Shrubs | 296,112 | 13,781 (e1_n4) |
| Flower and seed heads on the flowers and on distant grass | 16,728,217 | 80,884 of one kind (e2_n3) |
| **All** | **65,763,476** | **415,058** (e2_n-17) |

- The median tile has 196,721 plants. The tile of T-1474, in town, has 36,374.
- Head counts are lower limits: in the densest places the web fills its own list of heads and drops the rest. The heads on nearby grasses, about 2.8 million by an estimate from one 10 m square in eight, are not in the table.

| Grasses within | Most round one eye | Mean on planted ground |
|---|---|---|
| 8 m | 1,622 | 1,023 |
| 31 m | 21,938 | 13,676 |
| 62 m | 88,478 | 54,125 |
| 100 m | 229,958 | 138,050 |

**Decided in the Unreal work, 2026-12-27: packed lists and a small C++ component.** Each tile gets a packed file of its plants, and the component stands up only those near the visitor. Listing every plant in the level, as T-1474 does, would come to about 19 GB for 1835 (extrapolated from 5,199 plants). Packed, the estimate is about 0.8 GB; above 1.5 GB the choice is looked at again. Porting the web's deal to C++ was not taken: it would have to follow every later change of the web's.

What the component must keep:
- Plants per kind and tile in the packed files are added up against the web's deal, and a test in the engine compares what stands round one eye with the list.
- A packaged app reads the packed files from its own package, proven on one small area before 1835 whole.
- No hitches: reading and building off the game thread, cells of about 16 to 32 m, a limit per frame. The worst frame of a walk at running speed is reported.
- No collision, and no plants in buildings or on roads beyond what the web has.
- A project without plant files works as before.

**First, with listed plants:** the 800 m walk and a standing view in the densest tile, each timed with grasses drawn to 62, 45 and 31 m. The densest tile decides the distance.

The next whole import of the four years goes ahead without plants.
