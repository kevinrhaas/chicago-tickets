---
id: T-4050
title: Jaunt start flies up and around during the opening; hosts waiting in view at every stop; numbers voiced as said; Charles's stable lines
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-07
pr: 2733
claimed_by: run 12/7/2026, 9:56:18 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-07T18:21:28Z
claimed_run: null
claimed_at: 2026-12-07T15:56:19.605Z
decision: null
decision_answer: null
---

Jaunt start flies up and around during the opening; hosts waiting in view at every stop; numbers voiced as said; Charles's stable lines.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Done (2026-12-07)

Merged to dev in PR 2733. PR 2743 then fixed the voicer, which had been failing on dev since #2708.
- **Opening flight.** The jaunt always rises to the overlook and circles in over the town while the opening is read, even when you start next to stop 1. The flight is lengthened to fit the narration, landing about a second before it ends.
- **Hosts.** The hosts of the next three stops set out early, so they are already in view when you land. A stop waits at most 3 s for a host who is still walking up; Kevin's upper bound was Mary's 5 s.
- **Numbers.** The voice now says numbers as people did: "eighteen hundred Prairie Avenue", "December first, eighteen eighty-seven" (`tools/speak_numbers.mjs`).
- **Charles.** He mentions his years as coachman once, in all five tellings and in Spanish. "Who holds the reins now" and the other lines about him leaving in 1902 are gone.
- **Ouilmette.** It is said the French way ("Wilmette") through `data/narration/say.json`.

**Re-voiced on dev (run 47906433057).** Charles's lines, the misread addresses and dates in both Glessner jaunts (all tellings), and the Ouilmette lines in the stories. The run did 109 clips and 65,392 characters, shared with T-4051's retold jaunts, and used up the ElevenLabs balance. Still waiting for credits:
- 5 Ouilmette clips in notable-women-1835, about 2.5k characters;
- the rest of the misread tier (Kevin chose it), next batches in docs/AUDIO.md.

Before (left) and after (right): the eye's height from Start to landing at stop 1.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/1d0a4f2dd6918ae20462ab54ee7acb5659b24cba/evidence/T-4050/opening-flight.png?raw=true" width="900">
