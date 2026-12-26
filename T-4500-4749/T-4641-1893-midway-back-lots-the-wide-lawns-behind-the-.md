---
id: T-4641
title: 1893 Midway back lots: the wide lawns behind the board fences, checked lot by lot against the plan
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-25
closed: 2026-12-26
pr: 3347
claimed_by: Codex, Midway back lots 12/26/2026, 7:21:05 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-26T16:41:18Z
claimed_run: null
claimed_at: 2026-12-26T13:21:07.674Z
decision: null
decision_answer: null
---

1893 Midway back lots: the wide lawns behind the board fences, checked lot by lot against the plan.

Left over from the walkthrough audit of 2026-12-24 (finding 93-67, first filed in T-4619, then carried by T-4620). The owner approved a ticket of its own on 2026-12-25 ("Do you want me to file a new ticket for those empty lots? Yes!").

## What is wrong

- **93-67:** wide empty lawns sit behind board fences on both sides of the Midway. Between the concessions the Midway reads as a row of buildings standing in a mown park, where the 1893 strip was let lot by lot.

## Scenes

Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900, 10:30. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north.

### 1. West end of the Midway: lawn to the fence on both sides

Camera: e 2760, n -11105, eye height, bearings 270°, 0°, 180°, 90°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_m15_midway_w.jpg?raw=true" width=840>

### 2. Mid Midway near e 3950

Camera: e 3950, n -11100, eye height, bearings 270°, 0°, 180°, 90°, pitch 4°, 10:30.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1893_m02_midway_3950.jpg?raw=true" width=840>

## Order: PR 3295 lands first

PR 3295 (T-4620, the neighbourhoods round the fair) already put a file of trees inside each boundary fence and a few trees in the open back lots behind the concessions. Its note says: "The lot-by-lot comparison with the official plan was not made, so nothing else was added there." **Start from that version, after 3295 is on dev**, and look at the lots again there before deciding what each one needs. 3295 regenerates `data/context/1893.json`, so work begun before it lands will clash.

## What to do

1. **Compare lot by lot.** For each of the 33 numbered Midway concessions in `data/traces/fairgrounds/1893/midway.json`, and each gap between them, set the plan the Midway is traced from (the Union News plan, `union_news_jackson_park_1893`; `docs/RESEARCH/worlds-fairs/1893/MIDWAY.md` gives its registration, 7.31 m RMS) and the April Raymond and Whitcomb plan beside the scene. Use an official plan of the Plaisance too if one can be found and cited; none is in the sources yet, so do not cite one that is not.
2. **List every lot that is lawn in the scene** and say which of these it is: (a) a concession's own ground that the record draws too small, since "many outlines are concession boundaries" and the model "estimates building frontages inside these plots" (MIDWAY.md); (b) a concession or stand the plan names that the scene lacks; (c) ground the plan itself leaves open.
3. **Fix (a) and (b) from sources only.** The guides and views already held (Flinn's guide, *A Week at the Fair*, Official Views, `MIDWAY-BUILDINGS.md`, `MIDWAY-COURTS.md`, `SHOWS-MIDWAY.md`, `PEOPLES-VILLAGES.md`) say what stood in a concession's yard: courts, sheds, tents, stock pens, back-of-house. Where nothing says, the yard stays reconstructed and goes in `docs/LIBERTIES.md`; never invent a named attraction.
4. **Leave (c) open, but as 1893 ground.** Official Views plate 98, from the Ferris Wheel looking east, shows grass plots and trees beside the walk near the wheel, so some lawn is right. Check the rest of the open ground against the views for what it was: grass, bare trodden earth, cinders or planks.
5. Recompile the scene (`tools/build_fair_context_1893.py`, then the steps 3295's thread lists: `edges_1893.py`, `fair_woods_1893.py`, `compile_liberties.py`, `compile_source_use.py`). The context builders need Python packages the owner's Mac does not have, so this is work for a cloud run.

## Notes for whoever takes it

- The Wild West arena and camp are T-4633 and the Midway buildings were T-4618 (PR 3288, in batch PR 3296): do not redo those.
- Phone cost is a gate: measure triangles at Light, 390×780, before and after, over the Midway gate and from the wheel, as T-4620 did.
- Write the comparison up in `docs/RESEARCH/worlds-fairs/1893/` (a table: lot, what the plan shows, what the scene has, what was done, source).

**Acceptance:** Every Midway lot and gap is listed against the plan with its source, and from the Midway walk at eye height and from the Ferris Wheel no concession's ground reads as empty mown park unless the plan and the views show it open. Nothing is added without a source or a LIBERTIES entry. Phone cost is measured and held. Before and after pictures from both scenes above are embedded in the completion note.

## Comparison after #3295 · [PR #3347](https://github.com/kevinrhaas/chicago/pull/3347)

The [lot register](https://github.com/kevinrhaas/chicago/blob/b6861111f1/chicago/4d/docs/RESEARCH/worlds-fairs/1893/MIDWAY-LOTS.md) covers all 33 concessions and the gaps. It compares the registered Union News and April Raymond and Whitcomb plans with the Heinze detail, guide accounts and period views. No official as-built plan was established. See [L-1893-midway-yards](https://github.com/kevinrhaas/chicago/blob/b6861111f1/chicago/4d/docs/LIBERTIES.md#l-1893-midway-yards--the-ground-behind-the-midway-fronts) for the estimated planting, wear and stalls.

The two nursery plots have planting rows and aisles. Behind the fronts there are worn courts and work yards, with stalls where the views support them. Four small strips of turf protect the service pails at Cairo, Germany, Java and the Irish passage. The railway approaches and the lawns by the wheel retain open ground. The ground comparison found 22,834 m² more worn surface and the other six finishes unchanged. The context, edge, tree, liberties and source-use compilers ran again.

**Matched eye-level views** from 1499f8ea5a on the left and the T-4641 changes in b6861111f1 on the right. Chromium with software rendering, Full, 1600 × 900, July 1 at 10:30, seed 4641. Each pair looks west, north, south and east from top to bottom at +4° pitch. Open each sheet for the larger version.

**West end** · E2760 N−11105

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1a8ffa5e159f9fad1bd3adae60f685f70ced2f82/evidence/T-4641/west.jpg?raw=true" width=840 alt="West end before and after, looking west, north, south and east">

**Railway approach** · E3950 N−11100

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1a8ffa5e159f9fad1bd3adae60f685f70ced2f82/evidence/T-4641/east.jpg?raw=true" width=840 alt="Railway approach before and after, looking west, north, south and east">

**View east from the wheel rim** · E3211 N−11103, 79 m high, bearing 90°, pitch −28°. This extra frame looks past the cars.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/1a8ffa5e159f9fad1bd3adae60f685f70ced2f82/evidence/T-4641/wheel-east.jpg?raw=true" width=840 alt="After, east from the Ferris Wheel">

**Phone geometry cost** · Light, 390 × 780, pixel ratio 1, the same date and seed. Measured from the renderer’s frame statistics in an emulated phone viewport. These counts do not measure device frame rate.

| View | Before | After | Change | Draw calls |
|---|---:|---:|---:|---:|
| [Gate](https://github.com/kevinrhaas/chicago-evidence/blob/1a8ffa5e159f9fad1bd3adae60f685f70ced2f82/evidence/T-4641/phone-gate.jpg) · E4020 N−11105, 50 m, 270°, −27° | 1,493,430 | 1,496,304 | +2,874 (+0.19%) | 315 → 315 |
| [Wheel](https://github.com/kevinrhaas/chicago-evidence/blob/1a8ffa5e159f9fad1bd3adae60f685f70ced2f82/evidence/T-4641/phone-wheel.jpg) · E3202 N−11110, 72 m, 90°, −24° | 2,365,093 | 2,367,939 | +2,846 (+0.12%) | 439 → 439 |
