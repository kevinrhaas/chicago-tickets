---
id: T-4014
title: 1871 city on its period lots, households from the 1870 census
state: claimed
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-04
closed: null
pr: null
claimed_by: run 12/4/2026, 6:33:08 PM CT
blocked_on: null
needs_bake: false
closed_at: null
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
