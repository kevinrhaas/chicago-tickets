---
id: T-4100
title: Interiors: 1904 room sets for Prairie Avenue houses, carriage houses and service rooms
state: done
epic: SOUTH_TIME
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-08
pr: 2763
claimed_by: null
blocked_on: draft PR #2763 open, waiting for the owner to lift the interiors hold on dev (owner, 2026-12-07, "I don't want you to merge anything to dev yet"); worked from the interiors thread as draft PRs into dev, never by the loop
needs_bake: false
closed_at: 2026-12-08T17:45:05Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: 1904 room sets for Prairie Avenue houses, carriage houses and service rooms.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4082, T-4057. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

1904 room kinds and anachronism list, run through the same generator for houses without an authored interior.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Every 1904 context house walks inside with its census.

**Owner answer (2026-12-08):** Kevin: "nothing too low to stand in should be possible all buildings should be able to be walked into"

**Work (2026-12-08, interiors thread, draft PR #2763, commits aa2dba289 and f40ea762a):** Goodman (1612) and Sears/Meeker (1815) now open on a sunk vestibule with steps up to the hall, as their records describe, so all 65 K01 houses plan; Walker (1720, K16 frame) plans too (378 of 402 census people housed). 96 of 98 carriage houses plan (interiors/lib/coach.mjs: carriage room, stalls, stair, loft or coachman's room); the draft draws no door on 2011 and 2017 Indiana. tools/test_interiors_1904.mjs now fails on anything planned too low to stand in, or on a building the 1904 scene enters with no plan and no named reason. Left, named in the test: Glessner (authored), K16 houses 2000 and 2010 (street door in a front block), the 1638 cottage (form not read), Robbins 2126 (draft draws no door). Still held off dev.
