---
id: T-4068
title: Interiors: the door transition from street to room
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2785
claimed_by: null
blocked_on: the owner lifting the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T20:56:26Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: the door transition from street to room.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4067. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Prefetch at about 40 m; Interact swings the door on its hinges (house-doors.js pattern); the visitor walks through while exposure and grade ease from street to room over about a second. No fade, no loading screen.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- No frame over the frame-governor limit during the crossing on the phone profile.
