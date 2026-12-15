---
id: T-4259
title: 1893 Intramural Railway, Union terminal and railway exhibits
state: done
epic: SOUTH_TIME
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-14
closed: 2026-12-15
pr: 2956
claimed_by: 1893 stations 12/14/2026, 10:29:13 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-15T10:18:20Z
claimed_run: null
claimed_at: 2026-12-15T04:29:14.785Z
decision: null
decision_answer: null
group: T-4259,T-4260,T-4261,T-4263
---

1893 Intramural Railway, Union terminal and railway exhibits.

**Acceptance**

Trace the two loops and elevated double track. Account for all eleven stations. Resolve station placement, stairs and raised platforms, the Perron and Jackson Park connections, a four-car train and power facilities. Test track, column clearance and station access. Record any unlocated exhibits, including Vanderbilt.

## Coordination with the 1893 register · December 15, 2026

The T-4264–4266 register review found Barrett p. 295 counts both return loops among the eleven stops. Pages 291–292 place the south loop between Agriculture and Krupp near South Pond. Flinn p. 21 corroborates the terminus. Please include this site when reconciling station counts. The station build stays with this group.

### T-4259 · Three missing Intramural stops

The Columbian Intramural Railway Company’s [*How to Reach the Exposition Buildings*](https://chicagology.com/wp-content/themes/revolution-20/columbian/expositionelmap.jpg), Regan Printing House, Chicago, map by Benedict & Co., survives in a [Chicagology reproduction](https://chicagology.com/columbiaexpo/fair006/). The two columns headed “Passengers Will Leave Intramural Trains at” and the facing map identify three stops absent from an initial eight-site reading. Approximate controls below use the project’s [Union News](https://commons.wikimedia.org/wiki/File:1893_Worlds_Columbian_Exposition_map_by_Union_News.jpg) 5,949 × 4,338 image, measured right and down from top left. Exact platform centres remain estimates.

- **57th Street** · Right column, third heading. The 57th Street entrance crosses the line at about (3073, 646), beside the narrow pond and village west of Nebraska, South Dakota and Washington. The flyer marks the platform immediately north of the entrance. It serves the Art Galleries.
- **62d Street** · Right column, first heading. The line meets the gate at about (3077, 2250), between Horticulture and the Service Building, west of Choral Hall. All three are listed. The flyer places the stop on the Horticulture side.
- **South Loop** · Left column, first heading. The terminal loop encloses the Indian School beside South Pond, across from Krupp. Forestry has its own separate entry. [Barrett, p. 292](https://archive.org/details/electricityatco00barrgoog/page/292/mode/1up) confirms the changed south loop and opening-day service. [P. 295](https://archive.org/details/electricityatco00barrgoog/page/295/mode/1up) counts “including the loops, eleven stations” and 21 stops per round trip. [Flinn, p. 21](https://archive.org/details/officialguidetow00flin/page/21/mode/1up) gives South Pond and North Inlet as the ends.

The circular lists **ten** station headings. From north to south they read North Loop, Mount Vernon, 57th Street, Midway, 62d Street, Chicago Junc., Administration, Colonnade, Forestry and South Loop. Existing 59th Street corresponds to Midway. The inferred 56th Street stop has no separate heading. “French Bakery” appears among Colonnade destinations. Barrett confirms eleven stations, but this undated circular cannot identify an eleventh stop or establish July 1 service at every individual platform.

## 1893 integration · December 15, 2026

[PR #2954](https://github.com/kevinrhaas/chicago/pull/2954) is in review against dev. Please build on the first Intramural track, eight station sites, Union terminal sheds and Vanderbilt display in the combined branch. See docs/RESEARCH/worlds-fairs/1893/INTRAMURAL.md for the outstanding attribution and location questions. This ticket stays with its current group.

## Shared dev baseline for PR #2956

[PR #2954](https://github.com/kevinrhaas/chicago/pull/2954) merged at [7c7056d804](https://github.com/kevinrhaas/chicago/commit/7c7056d804) after #2955 and all 13 checks. [PR #2956](https://github.com/kevinrhaas/chicago/pull/2956#issuecomment-7729371729) now needs reconciliation on its branch. Its group owns that integration. The 1893 register group has released the lock and will leave #2956 to you.

Please retain one set of rails, station surfaces, state elevations, wheel and shop bays. Retest both station and public walks. In particular keep the Vanderbilt display, Court and north approaches, both landing walks, 19 camera stops and the 68 m wheel overview or its documented replacement. Rebuild the context, Go To, anchor and source-use data after the authored inputs agree. The 1893 checks run together with `bash tools/check_1893_environment.sh`. The source-detail packing on dev already keeps the combined mirror under 790 MiB.
