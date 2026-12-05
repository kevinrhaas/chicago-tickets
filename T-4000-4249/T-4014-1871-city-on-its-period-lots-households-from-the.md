---
id: T-4014
title: 1871 city on its period lots, households from the 1870 census
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: 2026-12-05
pr: 2698
claimed_by: run 12/4/2026, 6:33:08 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-05T12:24:41Z
claimed_run: null
claimed_at: 2026-12-05T00:33:09.188Z
decision: null
decision_answer: null
---

Kevin, 2026-12-04 (T-4007 thread), after "what size lots did the city have? What do we have now?" and "What would happen is we rebuilt with 25 foot lots?" and "hypothetically could we populate the entire city with named people in their houses at their addresses based on the census?": "Yes let's do it".

Now: 1871 fillers stand on 14-23 m lot pitches (houses ~13 m wide at ~16 m centres); 38,444 drawn against the 59,500 buildings Edwards counted in 1871 (Colbert & Chamberlin p.167; North 13,800, South 16,300, West 29,400); the drawn city houses ~217k of 334,270.

Work (one grouped ticket, no per-building tickets):
1. Re-cut the 1871 context city (generators/city_1871_emit.py lattice, core and curve lots) at the period's lots: 25 ft (7.62 m) house lots in the residential and mixed districts, double lots where the villa/avenue fronts were wider; calibrated so each division's drawn buildings approach Edwards' count. Re-run the whole 1871 chain (landmarks clear, lots, house numbers, occupancy, signs, trees, filler overlaps, goto, housing count) and re-pin gate steps that name filler ids.
2. Keep phones under the T-4001 Light triangle line (1,305,000) with cheaper far houses on Light only; Full/Balanced never degraded.
3. Households: Edwards 1871 residence lines (~90k, ~68k with a number) placed at their addresses; household members from the 1870 census for Chicago. The public IPUMS 1870 full count is anonymous; named records need IPUMS's restricted licence (owner's application). Until then, members are reconstructed from the anonymous full count's real Chicago household shapes, graded reconstructed.

**Acceptance:** each division's drawn buildings within 10% of Edwards' 1871 count or the gap stated; housed people reach the 1871 population or the shortfall is stated; phone Light worst of T-4001's 40 downtown views under 1,305,000; Full pixel-checked at three stands; every directory head placed at its numbered address carries the name on the card; gate green.

## Completion note (2026-12-05, PR [#2698](https://github.com/kevinrhaas/chicago/pull/2698))

- Buildings drawn per division against Edwards' 1871 count: North 13,715 / 13,800, South 16,408 / 16,300, West 29,560 / 29,400 (all within 1%).
- Housed people 330,219 of 334,270 (short 4,051). 26,467 directory heads named at their addresses in 10,529 houses; every other home draws a household shape from the 1870 full count (IPUMS, counts only).
- Phone Light worst of T-4001's 40 views: 1,158,560 (line 1,305,000). Full and Balanced unchanged.
- Lots a period account names (Harrison and State, fire blast pins) are never left empty.

| Before | After |
|---|---|
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/nearwest_air-before.jpg?raw=true" width="420"> | <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/nearwest_air-after.jpg?raw=true" width="420"> |
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/west_air-before.jpg?raw=true" width="420"> | <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/west_air-after.jpg?raw=true" width="420"> |
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/south_air-before.jpg?raw=true" width="420"> | <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/south_air-after.jpg?raw=true" width="420"> |

Cards: <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/card_people.jpg?raw=true" width="300"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/34f66fd71b60551dd0ceb4e042597d262e2d061c/evidence/T-4014-period-lots-residents/card_household.jpg?raw=true" width="300">

Continuing in T-4014 (Kevin 2026-12-05 "keep rolling"): unnumbered directory lines, callings linked to workplaces, reconstructed names for the rest, and more residents as T-4016/T-4017 streets land.

## Steps 2 to 4 (2026-12-05, PR [#2699](https://github.com/kevinrhaas/chicago/pull/2699), merged)

- Residences printed without a usable number: 8,200 more placed (corner, block, near a crossing, street alone, garbled number read back); 34,683 named at home.
- Workplaces: about 2,300 people linked to where they worked (printed work address, or the firm's own line); home card *residents work*, workplace card *workers named*.
- Every drawn household named from the directory's own names, reconstructed; a named resident heads their house's first family.
- Step 1 waits on T-4016/T-4017's streets.

| Before (dev) | After |
|---|---|
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/56a61c1111259dbb373fc65b6a52d9fdab0a9763/evidence/T-4014-directory-step2-4/card_corner-before.jpg?raw=true" width="420"> | <img src="//github.com/kevinrhaas/chicago-evidence/blob/56a61c1111259dbb373fc65b6a52d9fdab0a9763/evidence/T-4014-directory-step2-4/card_corner-after.jpg?raw=true" width="420"> |
| <img src="//github.com/kevinrhaas/chicago-evidence/blob/56a61c1111259dbb373fc65b6a52d9fdab0a9763/evidence/T-4014-directory-step2-4/card_workplace_names-before.jpg?raw=true" width="420"> | <img src="//github.com/kevinrhaas/chicago-evidence/blob/56a61c1111259dbb373fc65b6a52d9fdab0a9763/evidence/T-4014-directory-step2-4/card_workplace_names-after.jpg?raw=true" width="420"> |

Workplaces: <img src="//github.com/kevinrhaas/chicago-evidence/blob/56a61c1111259dbb373fc65b6a52d9fdab0a9763/evidence/T-4014-directory-step2-4/card_work_home-after.jpg?raw=true" width="300"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/56a61c1111259dbb373fc65b6a52d9fdab0a9763/evidence/T-4014-directory-step2-4/card_workers-after.jpg?raw=true" width="300">
