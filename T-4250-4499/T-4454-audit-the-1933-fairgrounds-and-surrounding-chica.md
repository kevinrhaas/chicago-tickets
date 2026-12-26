---
id: T-4454
title: Audit the 1933 fairgrounds and surrounding Chicago against period photographs and rank the remaining gaps
state: split
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-26
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-26T13:29:13.135Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Audit the 1933 fairgrounds and surrounding Chicago against period photographs and rank the remaining gaps.

## July 1, 1933 · priorities updated December 22

[December 23 handover and proposed tickets](../HANDOVER-1933.md) · [Surface checks](../evidence/T-4454-1933-surface-checks.csv) · [Transit frontages](../evidence/T-4454-1933-transit-frontages.csv)

**Start at the Midway opposite Streets of Paris.** This is the ranked audit for [the current reconstruction](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d). Use [T-4390](T-4390-animate-1933-fair-ride-attendants-and-lagoon-cre.md) for people and crews. The rows below are proposed work packages, not separate queue entries.

| Order | Work | How to check it |
| --- | --- | --- |
| 1 | **Missing and partial exhibits.** Trace the Morocco and Belgium courts, the Press Club and Blue Ribbon waterfront, then the south Poultry Council and Domestic Animals sites. | Compare both street returns and rooflines against Sanborn and a dated view. [Record the July evidence](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/worlds-fairs/1933/EXHIBIT-REVIEW.md) before adding planned lots or features seen only in 1934. |
| 2 | **Photographs and façades.** Start with the Shedd crown and portico, Adler steps, the trees across ITALIA and the lamp across BUICK. | Reproduce lens and eye position first. Link original pictures in Inspect, verify a clear on-foot arrival, then compare silhouettes, letters, glazing and foreground against a second view. |
| 3 | **Walking surfaces and gardens.** Recheck Administration, Shedd, Dairy, the picnic shore and model homes. | Check the 33 stretches on 28 walks in the refreshed December 23 survey. Distinguish grass or gravel from missing paving. Check corners, curbs, stairs, planting and deck seams both ways in Full and Light. |
| 4 | **Ride access and vehicle detail.** Trace the [48 m Flying Turns transfer](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/docs/RESEARCH/worlds-fairs/1933/TURNS-SERVICE.md), tower access, Brother Crawford trucks and glazing, Greyhound loading lanes and launch wakes. | Follow an entire trip from queue to exit. Match the machinery and the passenger view. Verify dispatch evidence before changing bus counts. |
| 5 | **People at work and seated.** [T-4390](T-4390-animate-1933-fair-ride-attendants-and-lagoon-cre.md) owns staff actions, shared vehicle figures and the Lido dress defect. | Record motion from the counter, the seat and the platform. Keep this work in one ticket. |
| 6 | **Day and night detail.** Miniature tavern, Sinclair rockwork, Burlington running gear, Time-Fortune art, Havoline and Electrical pool reflections. | Pair day and night captures. Record moving approaches to the rail platforms and Sears tower to isolate disappearing lines and shimmer. Identify the paintings before repainting them. |
| 7 | **Outside the gates.** Check 22nd Street and the rail approach to Central Station first, then Prairie Avenue, Keith and the skyline. | Verify sightlines from moving vehicles and compare the panoramas. Check address changes, construction, alterations and demolition by July 1 before reusing earlier buildings. |

**Photo coverage.** [Site register with the next check for each entry](../evidence/T-4454-1933-photo-coverage.csv) covers 138 records in the same district sample as the original audit, including the new Infant Incubators entry. Of these, 38 have a linked photo, 25 have a scene viewpoint for at least one photo and 61 lack both a picture and a supplementary reference in the app. These counts describe links, not the availability of archival evidence or the accuracy of the models. The register excludes the city and separately indexed bridge and basin records. It joins the district sites through the south exhibition grounds plus the Hall of Science to the generated 1933 picture catalogue and Go to by site ID.

**Already merged.** [Walks and sightlines](https://github.com/kevinrhaas/chicago/pull/3107), [one working Florida Show arena](https://github.com/kevinrhaas/chicago/pull/3109), [Infant Incubators](https://github.com/kevinrhaas/chicago/pull/3110), [direction posts and bins](https://github.com/kevinrhaas/chicago/pull/3119), [fountains, restroom and meal directions](https://github.com/kevinrhaas/chicago/pull/3121) and [Paris café tables and Lido seating](https://github.com/kevinrhaas/chicago/pull/3180). The last walk check passed 294 routes and 129 curved centerlines, including the 59 earlier flags, in both directions in both detail settings. Keep the [route test](https://github.com/kevinrhaas/chicago/blob/b68fbe2409b043c7d307ed1148d776cec7489dbc/chicago/4d/tools/test_fair_routes_1933.mjs) as a regression check. The separate Hall of Science test still assumes the old scene spawn. Test that viewpoint independently of the North Entrance start.

**Acceptance.** Publish the ranked photo comparisons with source dates, camera positions, remaining differences and the next check for each site. Mark repaired items and unresolved historical evidence separately. The visual audit can close when the comparisons are linked and the ranking is verified. Construction follows separately.

<details>
<summary>December 20 observations before the repairs. Use the updated list above for scheduling.</summary>

## 1933 session handover

**Review date** 20 December 2026 · [App revision reviewed](https://github.com/kevinrhaas/chicago/tree/235fd0edcbc22212b7b314375990f12fd8a22583/chicago/4d) · [Walk the scene](https://dev.chicago.polecat.live/4d/dev/1933/) · [Photo catalogue](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/docs/RESEARCH/worlds-fairs/1933/PHOTOS.md)

**Start with the Florida Show.** Seen from the stands, a second pool rim crosses the tank. Seen from above, two sets of tiers occupy the same space. Both Full and Light have the same geometry. The two centers are 6.23 m apart, the stands overlap by 73.31 m² and huts occupy another 31.37 m² of the nine walkable rows. A second stand covers 24.40 m² of the 47.53 m² animated tank.

Resolve the overlap between `lincoln_drive_booths` and `seminole_village_1933` against [Sanborn sheet 3](https://www.loc.gov/resource/g4104cm.g017901933/?sp=3) and [guide p. 123](https://archive.org/details/officialguideboo00centu/page/n134/mode/1up). Preserve the high dive. Check one continuous rim, one animation, unobstructed huts and access up and down each row.

## Fairgrounds in priority order

1. **Circulation.** The old 258 m crossing of General Exhibits now goes around the rear. Of the 59 earlier flags, 55 pass every form. A fresh test in each detail setting finished 818 of 844 directional traversals. Both settings stopped at the same 26 positions by direction and line type, on 16 distinct routes. The separate [walk test](https://github.com/kevinrhaas/chicago/blob/235fd0edc/chicago/4d/tools/test_fair_routes_1933.mjs) fails on this baseline.
2. **Concession footprints.** Trace the Morocco and Belgium compounds opposite Streets of Paris. Existing stands represent fragments. Fit the lagoon-facing Press and Publishers Club, Blue Ribbon, Victor Vienna, World a Million Years Ago and Walgreen. Locate the National Poultry Council competition, Domestic Animals hall and service yard. Keep promotional proposals and 1934 alterations separate from July 1 evidence.
3. **Photographs.** The 137 site records comprise 19 north, 84 lagoon, 33 south and the Hall of Science. 38 use shared parts. 37 have photographs linked in the app, ten have multiple photographs and 61 have neither a catalogue image nor a supplementary in-app reference. A separate study may already have the evidence. The live app reports dry, clear destinations for all 36 registered picture positions. The 26 photographic views still need different levels of work.
4. **High-impact sightlines.** At the Italian Pavilion, two foreground trees hide ITALIA and the prow. At Adler the stair axis is offset. At Shedd the raised drum is visible, but the framing cuts off the portico. At GM a lamp overlaps BUICK. Fit the observer’s position and lens before modifying the buildings. [PR 3081](https://github.com/kevinrhaas/chicago/pull/3081) added clear glass and 3D showroom cars after these captures. The cars share a generic body. Establish the specific marques, display arrangement and paint.
5. **Street detail.** Resolve the flat serving front and café furniture at the miniature tavern, the faceted Sinclair dinosaur and rockwork, and the pipes, rods, wheel openings and boarding signs at the Burlington display. Confirm that details in the later picture book were present in July 1933.
6. **People and transport.** The active common people system has 85 task assignments to review. Eleven counter cleaners use sweeping, eleven grounds sweepers lack a task, and 30 guides plus 33 sellers use inspection. Fit the shared bodies to the vehicle seats still occupied by separate shapes. Check the results against [later face changes](https://github.com/kevinrhaas/chicago/pull/3087) and [walking poses](https://github.com/kevinrhaas/chicago/pull/3089). All 156 board, ride and exit cycles passed across both detail settings. Review the 48 m Flying Turns transfer, tower lift access, Sky Ride car ends and trucks, lagoon wakes, and the timetable and loading lanes behind the eight buses in service.
7. **Evening and materials.** The Time and Fortune covers and beams exist. The two small scenes below them read as geometric bands. Identify the paintings from a dated enlargement before painting the wall panels. Check the lit base of Havoline, broad light cones at the Hall of Religion, reflections below the Federal Building and a view down the Electrical pool. Test rail-platform lines and Sears shimmer in motion.

## Walking repairs

| Where | Next check |
| --- | --- |
| Roosevelt Road museum walk and Inner Drive stadium walk | Inspect both sidewalk joins to the viaduct fill. Both directions and both versions fail. |
| Western Midway boundary | The reverse walk catches on stair 19 of the 23rd Street steel walk. |
| Midway washrooms | The approach stops within 34 cm of the scenic railway lot in both directions. |
| 242, lakeside village and rides | Adjust the reverse curve near Oriental Village. |
| Eleven final approaches including 190, 273 and 291 | Move the destination or final segment to preserve the existing 2.5 m facing clearance. Removing it from scratch footprints cleared these and 242. The other four walks still failed at identical positions. |

The surface review identified 34 stretches on 29 routes with no distinct paving or deck under the centerline. Establish whether grass, gravel, boards or paving belonged there. Start at Administration, Shedd, Dairy, the picnic shore and the model homes. Check the continuity of curb and planting edges as well as the arc walked.

## Outside the gates

Check the [guide’s 22nd Street streetcar connection](https://archive.org/details/officialguideboo00centu/page/142/mode/1up) over the viaduct first. The elevated and transfer routes pass within 50 m of 209 and 71 building centers respectively. Thirteen appear in both sets, giving 267 distinct candidates. Confirm visibility from each vehicle before detailing. Compare Central Station, the track throat, wires, embankments and skyline against [Koss](https://www.loc.gov/pictures/item/2007663371/) and [Kaufmann & Fabry](https://www.loc.gov/pictures/item/2007663370/).

At Prairie Avenue, inspect the bare roof patch near the Keith houses and the stairs, property lines and garden edges. Across 4,498 background masses, three heights account for 2,389 entries. Of 577 earlier structure records, 459 still need individual July decisions. Verify address changes, demolition and alterations before carrying over a structure.

## Delivery state

The workspace contains the ranked site register with a next check for each record, 35 dated app captures, 26 photograph comparisons, five CSV files, the priority and paving maps, and the Florida overlap drawing. The captures use standing eye height with animation paused for the architecture pass. They cannot establish crowd density, flicker or ride motion.

The documentation is staged on `steward/1933-photo-audit-4454`. No runtime changes. Local parts 1, 2 and 3 and preflight passed. Part 4 failed on the unrelated T-4072 interior lighting timing assertion in `tools/test_interiors_light.mjs`. Preserve the timing limit and repeat part 4 on a quiet runner before committing. The independent route findings above are outside that gate.

</details>

**Released 2026-12-22** (claim of run 12/19/2026, 10:10:44 PM CT): Prior claim expired. The December 22 review separates merged 1933 work from the remaining checks. See the updated acceptance criteria above.

## Audit complete December 26

T-4654 finished the comparisons and rechecked the ranking: [RANKED-COMPARISONS.md](https://github.com/kevinrhaas/chicago/blob/2349fe20a/chicago/4d/docs/RESEARCH/worlds-fairs/1933/RANKED-COMPARISONS.md), in [PR #3366](https://github.com/kevinrhaas/chicago/pull/3366). It links the photo checks T-4645 through T-4653. The first item is now the two round panorama buildings missing from the Midway.
