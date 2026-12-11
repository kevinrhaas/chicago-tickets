---
id: T-4153
title: Keep trek walkers on the street over the LaSalle tunnel and make the trek card say the goal
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-11
closed: null
pr: null
claimed_by: run 12/11/2026, 2:18:57 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-11T20:18:58.390Z
decision: null
decision_answer: null
---

Keep trek walkers on the street over the LaSalle tunnel and make the trek card say the goal.

Kevin, 2026-12-11, playing Under the River on dev: "on this first trek, i was able to walk along lasalle towards the river on the surface and i mysterously dropped into the tunnel, i think you should be able to see the current goal you are on like what you are trying to do like Find the Tunnel Entrance". Then: a collapsible list of the goals done so far on the card; a quiet goal-reached moment on the card (short animation, soft sound, "dont get to shouty"), then the next goal shown clearly; the goal title by the number was there but not clear, so make it clearer without a second copy.

Cause found: at the foot of LaSalle Street the ground runs down the river's bank over the covered way; once the walker's ground was 1.5 m under the street there, the tunnel took them as already inside it and dropped them to its floor.

**Acceptance:**
- Walking on the surface anywhere over a covered way (LaSalle, Washington, its foot passage, the Lake Tunnel), the bank and the water included, never puts the visitor on a tunnel floor; the ramp (or a cage) is the only way down. Node test in tools/test_tunnels_1871.mjs.
- Every trek goal carries a `task`, an instruction ("Find the LaSalle Street tunnel's mouth"); the trek card shows it as the goal line, once, with the goal count; the start leg says "Get to the start".
- The card's goal count opens a list of the goals done, each with its time, the current goal marked.
- Reaching a goal plays a short check-mark moment on the card and a soft bell (effects bus, off with sound), then shows the next goal, marked new.
- Desktop and phone (390x780) before/after pictures; gate green.
