---
id: T-4815
title: 1933 Logbook on iPhone shows no places after Go To at Bendix Lama Temple and inspecting Hall of Science
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3511
claimed_by: steward 12/30/2026, 3:12:26 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-31T00:47:40Z
claimed_run: null
claimed_at: 2026-12-30T21:12:26.966Z
decision: null
decision_answer: null
group: T-4814,T-4825,T-4815
---

## User observations

Chicago 4D on iPhone, build `dev@ce410a191`, **1933**. The tester checked the 1933 **Logbook → Places** after each action.

1. **Go To → Bendix Lama Temple** moved the scene to the temple and opened its inspector. Immediately afterward, Places read “No places yet. Use Go to, or walk up to a building's door.”
2. The **Hall of Science** quick destination moved the scene. Places still reported no places.
3. From that destination, the tester walked forward across the lawn toward the hall. **Interact → Nearby → Hall of Science** opened its inspector and historic image. The 1933 Logbook still said “No places yet” afterward.

The tester did not establish that they reached a doorway. The observations concern what appeared on screen. They do not establish what was stored, whether an entry appeared later or what caused the discrepancy.

## Additional 1933 inspection after the Northerly Island exit

The tester selected **Electrical Group, Radio and Communications** from **Nearby**. The scene reoriented and the inspector opened. **Photos & Illustrations** showed two images. The viewer’s **Next** and **Zoom** controls both worked.

Afterward, **1933 Logbook → Places** still read “No places yet. Use Go to, or walk up to a building’s door.” The tester did not establish that they physically reached a doorway. This observation records the visible Logbook result after inspection. It does not establish what was stored or why the list appeared empty.

## 1933 iPhone follow-up — entering Infant Incubators on foot

1. **Before walking in.** The tester used **Go To → Infant Incubators**, closed the inspector and checked **Logbook → 1933 → Places**. It showed “No places yet.”
2. **Approach and entry.** The tester walked toward the awning, briefly contacted wall geometry, backed out and walked through the visible right-hand doorway into an interior with rows of fixtures.
3. **After entry.** The tester paused inside for **more than five seconds** with **Inspect closed**, then opened **Logbook → 1933**. Places still showed “No places yet.”

### Hypothesis to check

A review of `dev@ce410a191` suggests that some 1933 fair buildings may be missing from the footprints used to record “stood there” visits. The [visit tracker](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/main.js#L11841-L11853) uses navigation outlines. The [map code](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/navigation.js#L195-L205) builds those outlines from the structure registry and handles context footprints separately. This possible coverage gap is unconfirmed. The two empty readings do not establish what was recorded internally or why Places remained empty.

### Physical comparison near East 18th and South Prairie

After the separate restart in T-4808, the tester again used Go To for **John J. Glessner House** in 1933. From the grass, the tester used the Map to turn toward the footprint, then walked for about five seconds toward a brick wall with Inspect closed. The view briefly went into wall geometry.

The Map changed from “Found 0 of 3 places” to “Found 1 of 3 places.” The Logbook showed two entries, “A building — stood there, went there” and “A building — went there.” Go on the first moved the scene. Nearby listed South Side streets and Prairie Avenue addresses. This supports an on-foot visit being counted. Neither entry was independently identified as Glessner or a particular neighbor.

Glessner House is listed in the [1933 structure index](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/data/sidecars/1933/index.json#L7-L13).

## Intended behavior in the reported build

The Logbook documents Go To arrivals and building inspections as ways to record a place. Its per-year Places list combines places found, arrived at and inspected. A physical doorway visit is not required for an inspection to count. See [Logbook scope](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/logbook.js#L6-L14) and [how Places is assembled](https://github.com/kevinrhaas/chicago/blob/ce410a1912639483eb50e534f29e92ebf4493c49/chicago/4d/renderers/web/js/logbook.js#L227-L241). T-4118 describes the original feature.

The 1933 Go To catalogue includes **Bendix Lama Temple** (`chinese_lama_temple`) and **Hall of Science** (`hall_of_science_1933`). The scene also has a Hall of Science court start (`jaunt_hall_of_science_court`). The quick destination's exact target was not established. Treat movement alone as a separate observation from opening the hall's inspector.

## Verification

On iPhone, check 1933 Places immediately after each step. Verify that the temple appears after Go To and that opening the hall's inspector records the hall without requiring a doorway visit. Check which destination the shortcut uses and whether it qualifies independently. Confirm that arriving and inspecting the same place produce one entry in 1933.

## Reopened 2026-12-30 after PR #3502

iPhone Mirroring · dev@a0a7a2985 · Dec 30, 2026 1:36 PM CT. System Check Ready / Light Detail on relaunch. Selected 1933 Play Here. Wi-Fi icon visible. Timings are bounds through Mirroring. Network quality, cache state, delivery and cause unknown.

1933, Rocket Car trek. Expanded Logbook at 20:44:06 UTC showed five Places including Osborn R. Keith house, John J. Glessner House, 23rd Street entrance, Bendix Lama Temple and Hall of Science. The latter three had “opened its card”. Go To → Infant Incubators at 20:44:19 rendered an exterior. Interact → Nearby → Infant Incubators at 20:44:46 opened the named inspector. Expanded Logbook at 20:44:56–20:45:06 still showed the same five, straight from Hall of Science to People. Ended trek, Keep exploring, still five at 20:46:25. Opened Infant Incubators again from Nearby at 20:46:36 in free roam, read the overview, still the same five at 20:46:48. Check whether opening this named card records and displays it consistently with other fair places. No physical entry or doorway attempt this run.

## Local candidate checks · December 30, 2026 · awaiting full gate

Staged 1933, touch Chromium 430 × 874. Before the change the 315 ft E Infant Incubators row moved to the stand without recording an arrival. With a prior inspector loaded, the card could add an inspection by itself. Opening the named Nearby card locally did record the sixth row, unlike the mirrored iPhone run. The phone difference remains unexplained.

The candidate records completed fair travel and resolves fair places on Go from the Logbook. Home went from empty to one place. Canceling a flight left no arrival. In Rocket Car the five-place baseline became six. The named record persisted as “went there” and “opened its card” without “stood there”. Using Go from over 50 m away returned within 10 cm of the earlier stand. The second visit and inspection counted twice with six unique rows. No page errors. Repeat on the phone with the app, checking Go To and Nearby independently before walking through a doorway.
