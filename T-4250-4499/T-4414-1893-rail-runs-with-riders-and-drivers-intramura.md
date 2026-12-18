---
id: T-4414
title: 1893 rail runs with riders and drivers: Intramural, Alley L, Terminal trains, cable cars, Moving Sidewalk
state: claimed
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-18
closed: null
pr: null
claimed_by: run 12/18/2026, 11:06:50 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-18T17:06:51.690Z
decision: null
decision_answer: null
---

1893 rail runs with riders and drivers: Intramural, Alley L, Terminal trains, cable cars, Moving Sidewalk.

Kevin 2026-12-18 17:00Z (thread "Assess what 1893 is still missing"), picking groups from the assessment (https://claude.ai/artifact/3omrQmjGwrDK6FaD2MQ43t): "work on all these", then "you can start some of that in parallel". His standing focus: the fairgrounds and the surrounding area first, downtown last. His rule for every year: "everything you could board or drive you should be able to do both", and where there is a crew, ride with the crew or take the controls (T-3557 machinery: transport-interactions.js, transit-ride.js, boat-pilot.js; launch pattern in launch-circuit-1893.js, T-4407).

His words: "Nothing moves. Terminal Station has 35 tracks and no trains. The Alley L and the Intramural railway both ran that day, but their cars are parked and empty. The cable cars, launches and gondolas sit still too." Kevin earlier (13:27Z): "Looks like a train but not moving"; (13:38Z): "The moving sidewalk is not moving you should be able to board it". The boats (launches, gondolas, Viking, Columbus) stay in T-4407.

**Acceptance**

- Intramural Railway trains run the loop between its stations on the day's timetable (intramural-train-1893.js is static geometry today), carrying riders; board at any station and ride; take the motorman's controls and hand back.
- The South Side Alley L runs into the fair terminal on its structure; IC express and suburban trains arrive and leave Terminal Station's tracks from 3 July (fair-calendar-1893.js), with passengers on the platforms.
- Cable cars on Cottage Grove and the other approach lines run where the 1893 scene draws them.
- The Moving Sidewalk on the long pier moves and can be ridden (ride only: no controls existed).
- Each with a gate test (service runs, riders board and alight, nothing passes through another) and desktop and phone before/after pictures.
