---
id: T-4083
title: Interiors: business placer for commercial_2 to commercial_6
state: done
epic: PIPELINE
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-07
closed: 2026-12-14
pr: 2920
claimed_by: run 12/13/2026, 8:19:21 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-14T06:13:06Z
claimed_run: null
claimed_at: 2026-12-14T02:19:21.783Z
decision: null
decision_answer: null
---

Interiors: business placer for commercial_2 to commercial_6.

Requested by the owner on 2026-12-07 (thread "Plan interiors for every 1871 Chicago building"; plan: the "1871 interiors plan" doc). Owner answers the same day: hotel guest floors are walkable; the fire may reach a visitor who stays inside, with no lockout; the room library must serve every year (1812, 1835, 1871, 1904), with 1871 built first.

**After:** T-4079, T-4080. Held off dev: worked in the interiors thread as draft PRs into dev, not merged until the owner says (owner, 2026-12-07: "I don't want you to merge anything to dev yet").

Bay-grid plans with stores below and offices, lofts or rooms above.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Under 1 % failures per kit over every building of that kit.

## Completion (PR #2920, 2026-12-14)

Every enterable 1871 shop (9,088) is furnished for the business its building card names. The card reads the sign's firm first, then the Edwards 1871 listing, then the sign's trade, then the estimate. Over a small shop, the keeper's family lives above. The trades are in `interiors/library/trades-1871.json` (35 trades) and the placer is in `interiors/lib/business.mjs`. The new pieces are a bar, a back bar, a barber's chair, a butcher's block, a meat rail and shoe shelving. Each picture shows before (left) and after (right).

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a08b93d91e4ef73e8d03d9aefbf06d2789a32696/evidence/T-4083/saloon.png?raw=true" width="800">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a08b93d91e4ef73e8d03d9aefbf06d2789a32696/evidence/T-4083/home.png?raw=true" width="800">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a08b93d91e4ef73e8d03d9aefbf06d2789a32696/evidence/T-4083/grocer.png?raw=true" width="800">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a08b93d91e4ef73e8d03d9aefbf06d2789a32696/evidence/T-4083/meat.png?raw=true" width="800">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a08b93d91e4ef73e8d03d9aefbf06d2789a32696/evidence/T-4083/barber.png?raw=true" width="800">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a08b93d91e4ef73e8d03d9aefbf06d2789a32696/evidence/T-4083/druggist.png?raw=true" width="800">
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a08b93d91e4ef73e8d03d9aefbf06d2789a32696/evidence/T-4083/shoes.png?raw=true" width="800">

Leftovers:
- Tall wall pieces never stand in front of windows, so in fronts with windows on every wall some shelving or a back bar goes elsewhere or is left out.
- Small upper back rooms can fall back to a peg rail.
