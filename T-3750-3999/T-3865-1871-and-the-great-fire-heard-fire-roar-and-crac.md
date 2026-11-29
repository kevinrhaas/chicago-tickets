---
id: T-3865
title: 1871 and the Great Fire heard: fire roar and crackle by distance on the fire clock, crowd talk and fire-night shouting from the people around you, the Court House bell, and the wagon teams, river and lake as in other years
state: claimed
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-11-29
closed: null
pr: null
claimed_by: run 11/29/2026, 7:41:15 AM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-11-29T13:41:16.376Z
decision: null
decision_answer: null
---

1871 and the Great Fire heard: fire roar and crackle by distance on the fire clock, crowd talk and fire-night shouting from the people around you, the Court House bell, and the wagon teams, river and lake as in other years.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
Kevin, 2026-11-29 (thread "Add 1871 and Great Fire ambient sound"): *"How are we on audio for the great fire and 1871 I would think we would have a lot of distance based ambiance, like the sound of fire lots of background street talk and horses noise, the sounds of the activity, you pulled some free Audio before for the ambiance we should have the same in 1871 pre and during the fire"*

**Found:** 1871 played only its jaunts' narration and music and a faint leaf rustle. No fire, crowd or bell sound; the 13 driven wagons had no harness, wheel or hoof binding (those were only ever bound in 1812, 1835 and 1904); the audio catalogue's water zones had no 1871 entry, so the river and lake were silent.

**What:** reuse the recorded-audio system (docs/AUDIO.md) with free (CC0) recordings, each sound owned by something the scene draws:
- the fire: a roar from the buildings alight round the listener, by heat, size and distance, its top falling away far off; the nearest building's crackle; both on the fire clock (city-fire.js);
- the crowd: talk from the people drawn round the listener, before the fire and on the fire night; shouting and screaming near the front, fading to a hush away from it (docs/RESEARCH/fire-night-scenes-3814 "How the crowds moved and sounded");
- the Court House bell struck from Schaffer's 9:28 alarm until the tower was left at 1:30 (Andreas vol. 2 pp. 711-712, 724-725);
- the 13 wagon teams' harness, wheels and hoofs at 1871's four season dates and the fire night; the river and lake by the 1871 terrain.

**Acceptance:** each sound is heard where and when the rules say and silent otherwise (unit tests); bounded decode and voices; a listening sample for the owner; one review round, then ship.
