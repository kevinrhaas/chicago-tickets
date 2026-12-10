---
id: T-4123
title: 1871 treks: four short game-like walks on the jaunt framework
state: claimed
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-09
closed: null
pr: null
claimed_by: run 12/9/2026, 10:25:07 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-10T04:25:08.359Z
decision: null
decision_answer: null
---

1871 treks: four short game-like walks on the jaunt framework.

**Source:** Kevin's testing notes "Chicago App Next" (2026-12-09), the "missions" item: guided, AAA-game-like treks built on the jaunt framework but tagged as treks. Design approved 2026-12-10 in the thread "Design game-like treks for 1871" (option "The four short walks first"); design doc https://claude.ai/artifact/M5FdeuMk2jKXXjW6WRSLsz.

**Acceptance:**
1. A jaunt file may carry `kind: "trek"`, a `trek` block (length short|medium|long, par time) and a `goal` on each stop; schema, compile and audits accept it. Treks keep one telling (no grade-band or 18+ copies).
2. A trek never carries the visitor between stops: the visitor walks, and each goal completes when they reach it (reach goals) or do its action (board / interact goals).
3. While a trek runs: a banner names the goal (N of M), one direction in 1871 street names ("Head north up Michigan Avenue"), and metres left; the route line is on both maps (Guide me), and an arrow points to the goal when it is off screen.
4. Far from the start, the trek offers walk there with directions, or jump there; near it, it starts where the visitor stands.
5. A clock runs; finishing under par gives stars (three, two, one).
6. End asks "End trek?"; yes shows a Trek ended screen and leaves the visitor in free roam where they stand. Finishing shows Trek complete (time, stars) and adds the trek's keepsake to the Daybook.
7. Four 1871 treks: Under the River (LaSalle Street tunnel to the Wells Street depot), Up Michigan Avenue (Field, Leiter and Co., Lake Park, the ball grounds, the Great Central Depot), The State Street Errand (State Street from Lake to the Palmer House), Over the State Street Bridge (Tremont House, the bridge, North Water Street's switching engine). Every place line cited; the errands and par times are a liberty.
8. Desktop and phone (390x780) pictures of a trek under way and its complete screen.
