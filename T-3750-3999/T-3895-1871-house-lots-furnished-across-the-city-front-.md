---
id: T-3895
title: 1871 house lots furnished across the city: front fences and yards, back fences, privies, sheds, woodpiles, kitchen gardens, alleys and rigs standing in the yards, chosen per lot by neighbourhood, means and household
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-30
pr: 2534
claimed_by: run 11/29/2026, 4:54:57 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T10:27:44Z
claimed_run: null
claimed_at: 2026-11-29T22:54:58.978Z
decision: null
decision_answer: null
---

1871 house lots furnished across the city: front fences and yards, back fences, privies, sheds, woodpiles, kitchen gardens, alleys and rigs standing in the yards, chosen per lot by neighbourhood, means and household.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

The owner, 2026-11-29 (thread "Furnish 1871 lots with yards, fences and alleys"): "in general i was looking around 1871 and i think that things like alleys and front yards and fences and gardens and furniture all over the city is missing, like we did a fair amount of work on 1835 on all that and i think you can make people's places look more accurate and diverse based on your historical awareness and technical craftiness to make lots of things look differernt using parameterized options like fences and gardens and carriages parked and everyting".

Scope (one PR into dev):

- Every context house lot of the 1871 city gets a kit chosen per lot: front fence (none, rough boards, post and rail, picket plain or painted, cast iron on a stone coping), side and back fences, a front walk, flower beds and shrubs where means allow, and behind the house privy, woodshed or coal shed, woodpile, kitchen garden, clothes posts, rain barrel or pump, coop or cow shed, and a wagon, buggy or carriage standing in the yard where the household's trade or means keeps one.
- The choice reads the district, the house form (its means) and the 1,014 households of data/residents_1871 (their community, class and trades) nearby; a lot a household lives on takes its own.
- Alleys down the middle of the residential blocks, as dirt lanes the back fences and privies face.
- Cheap away from the jaunt stops: instanced, by cells, near and far levels, inside the weak-PC and phone budgets.
- The fire: wooden things burn and are gone in the burnt district once the fire has passed; iron fences stand, charred. Seasons: snow on tops and in the gardens, the gardens bare in winter.

**Acceptance:** before/after on desktop and phone at residential stands in the West, North and South divisions and Bridgeport; winter and burnt-district frames; gate green.

## Completion (PR 2534)

Every 1871 house and house-shop (24,315) now stands on a furnished lot: fences, walks, beds, privies, sheds, wood piles, hen houses, cow sheds, pig pens, pumps, barrels, clothes lines, kitchen gardens, rigs and the alley behind, chosen by house form, district and the households about it. Follows the Season and the fire. About 25 draws at a stand; Light (phone) 20-26 draws, 3-16k triangles.

West Side, from the alley, before and after:
![West Side](https://github.com/kevinrhaas/chicago-evidence/blob/27dd9ece70974822ccd505c9c4d5238968596f8f/evidence/T-3895-1871-lots/west-side-back-desktop.jpg?raw=true)

North Side:
![North Side](https://github.com/kevinrhaas/chicago-evidence/blob/27dd9ece70974822ccd505c9c4d5238968596f8f/evidence/T-3895-1871-lots/north-side-back-desktop.jpg?raw=true)

Bridgeport:
![Bridgeport](https://github.com/kevinrhaas/chicago-evidence/blob/27dd9ece70974822ccd505c9c4d5238968596f8f/evidence/T-3895-1871-lots/bridgeport-back-desktop.jpg?raw=true)

Phone:
![Phone](https://github.com/kevinrhaas/chicago-evidence/blob/27dd9ece70974822ccd505c9c4d5238968596f8f/evidence/T-3895-1871-lots/west-side-back-phone.jpg?raw=true)

October and winter:
![Winter](https://github.com/kevinrhaas/chicago-evidence/blob/27dd9ece70974822ccd505c9c4d5238968596f8f/evidence/T-3895-1871-lots/north-side-back-fall-winter.jpg?raw=true)

Before the fire and burnt:
![Fire](https://github.com/kevinrhaas/chicago-evidence/blob/27dd9ece70974822ccd505c9c4d5238968596f8f/evidence/T-3895-1871-lots/north-side-air-before-after-fire.jpg?raw=true)
