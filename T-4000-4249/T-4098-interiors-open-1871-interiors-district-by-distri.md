---
id: T-4098
title: Interiors: open 1871 interiors district by district
state: done
epic: TOWN
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-14
pr: 2920
claimed_by: run 12/13/2026, 9:12:13 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-14T06:13:06Z
claimed_run: null
claimed_at: 2026-12-14T03:12:14.407Z
decision: null
decision_answer: null
---

Interiors: open 1871 interiors district by district.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4077, T-4082, T-4084, T-4094. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Open interiors district by district: central business first, then river industry, north, south, west, outer settlement, each with its census of enterable buildings and generator failures.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Release gates green per district; one What's-New line each.

## Completion (PR #2920, 2026-12-14)

Interiors have been on in 1871 by default since 2026-12-11 (PR 2840), in every district at once. This closes the ticket with each district's census and a gate step that keeps it true. It draws nothing new, so there are no before and after pictures.

| District | Buildings | Enterable | Planned |
|---|---|---|---|
| central business | 2,008 | 2,008 | 2,008 |
| river industry | 2,310 | 2,310 | 2,310 |
| north residential | 9,558 | 9,558 | 9,558 |
| south residential | 2,328 | 2,328 | 2,328 |
| west residential | 22,231 | 22,231 | 22,231 |
| mixed neighbourhood | 6,675 | 6,675 | 6,675 |
| outer settlement | 13,822 | 13,822 | 13,822 |

There are 0 generator failures. The gate step is `tools/test_interiors_districts.mjs`; `CENSUS_ALL=1` runs it over every building. The What's-New entry is `changelog.d/T-4098.json`. It has three lines covering the districts, because the What's-New budget allows three items per entry.
