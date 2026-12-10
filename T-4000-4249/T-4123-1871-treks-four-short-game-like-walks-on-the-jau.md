---
id: T-4123
title: 1871 treks: four short game-like walks on the jaunt framework
state: done
epic: TOWN
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-09
closed: 2026-12-10
pr: 2806
claimed_by: run 12/9/2026, 10:25:07 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-10T14:13:15Z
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

**Completion (2026-12-10, PR #2806, merged into dev as 40c2e15aa):**

- **What shipped:** four 5-minute 1871 treks, listed at the top of Navigator › Jaunts with their stars and best times:
  - Under the River
  - Up Michigan Avenue
  - A State Street Errand
  - Over the State Street Bridge
- **Starting:** the start card offers two ways to reach the first goal. The visitor can walk there, taking the State Street horse cars, or jump straight there.
- **While a trek runs:**
  - A banner names the goal and gives one direction in 1871 street names, with an arrow and the distance left.
  - A goal light marks the goal and can be turned off. An edge arrow points to it when it is off screen.
  - A clock runs.
- **Ending early:** End or Esc asks "End trek?", then shows Trek ended.
- **Finishing:** the Trek complete screen shows the time and stars, and the trek's keepsake goes into the Daybook under Wayfinding.
- **Where the treks live:** in `data/treks/1871.json`, not in the jaunt files, because compile_jaunts refuses unknown files there.
- **Season and time:** treks keep the visitor's own season and time of day.
- **Booksellers' Row:** it replaces the sign hunt in trek 3.
- **Liberty and tests:** the liberty is L-1871-treks-4123. `tools/test_treks.mjs` runs in the gate with 262 checks.

Before: the 1871 Jaunts list had no treks.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/desktop-0-before-navigator.jpg?raw=true" width="600">

After: the treks list and the start card.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/desktop-1-navigator-treks.jpg?raw=true" width="600">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/desktop-2-start-card.jpg?raw=true" width="600">

After: under way in the tunnel, and the End trek? confirm.

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/desktop-8-in-the-tunnel.jpg?raw=true" width="600">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/desktop-4-end-confirm.jpg?raw=true" width="600">

After: Trek complete on desktop, and the trek on a phone (390×780).

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/desktop-11-trek-complete.jpg?raw=true" width="600">

<img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/phone-3-banner-goal-1.jpg?raw=true" width="260"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/fdedd2003ee10328ab2e85c2ef4f52e027a8f012/evidence/T-4123-treks-2026-12-10/phone-11-trek-complete.jpg?raw=true" width="260">
