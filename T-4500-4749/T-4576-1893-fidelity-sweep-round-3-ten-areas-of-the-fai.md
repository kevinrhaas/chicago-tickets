---
id: T-4576
title: 1893 fidelity sweep, round 3: ten areas of the fair in parallel
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-24
pr: 3242
claimed_by: run 12/24/2026, 2:25:15 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T03:48:02Z
claimed_run: null
claimed_at: 2026-12-24T20:25:17.107Z
decision: null
decision_answer: null
---

Kevin 2026-12-24 ("Keep at it and work 10 streams in parallel"), continuing the 1893 fidelity sweep (T-4450 flat colour, T-4452 faceted round things, T-4570 Columbian Fountain). Ten areas of the fair worked at once, each looking for what is still flat-coloured, faceted where it should be round, or built from plain primitives, and fixing it in the same spirit as T-4570:

1. Peristyle, Quadriga and the Administration Building's sculpture
2. Lion Fountain, Electric Fountains, basin balustrades and lamps
3. Agricultural Building (Diana, roof groups) and Machinery Hall
4. Lagoon halls: Choral, Horticulture, Government, Woman's, Illinois, Fisheries
5. State buildings
6. Foreign pavilions
7. Midway rides: Ferris Wheel, Ice Railway, balloon park, Cairo, Turkish village, Moorish Palace
8. Midway villages and shows: bazaars, Irish villages, Java, Libbey, Hagenbeck
9. Battleship Illinois, Naval Pier, the caravels and the Viking ship
10. South Pond villages and Forestry

**Acceptance:**
- In each area the worst flat, faceted or primitive-built things found are rebuilt round or given their material, on Full, with Light kept cheaper than Full; nothing measured (footprints, heights, counts taken from sources) changes.
- No statue or figure is drawn from bare boxes; nothing is added that a source does not show, and each modelling choice is recorded once in LIBERTIES.md.
- Every 1893 node test passes, with restated budgets explained; the gate and the phone (390x780) stay green.
- One PR, one changelog entry; before/after pictures (desktop + phone) in the PR and here.
- Leftovers are listed once in the completion note; no follow-up tickets.

## Completion (2026-12-24, PR 3242)

Ten areas were worked at once, one worker each, then folded into one branch (one commit per area) and checked together. Left of each pair is before, right is after; the last pair in each area is the phone (390x780).

Kevin asked to keep at the 1893 fidelity sweep with ten streams at once. Each stream took one area, looked for what was still faceted, flat or built from plain primitives, and rebuilt it. Left of each pair is before, right is after; the last pair in each area is the phone (390x780).

### 1. Peristyle, Quadriga, Administration Building
The Quadriga horses, driver and maidens, the Peristyle's 28 roof statues and the Administration groups were sticks and shards; each now wears a closed, round skin over the same pose (`skin()` and `limb()` in peristyle-figures-1893.js). Columns and balusters are round. Peristyle 135,308 triangles on Full, 11,720 on Light.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1qb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1qa.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1rb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1ra.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1gb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1ga.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/1ma.png?raw=true" width=200>

### 2. Lion Fountain, Electric Fountains, basin furniture
The obelisk's lions and eagles are carved bodies with feathered wings; balusters are turned instead of square posts; lamp globes and fountain bowls are round.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/2lb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/2la.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/2bb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/2ba.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/2mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/2ma.png?raw=true" width=200>

### 3. Agricultural Building and Machinery Hall
Diana on the dome is a rounded figure drawing her bow (the bow itself is reconstructed, see the liberty note); pediment and roof figures are draped bodies, not slabs.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/3db.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/3da.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/3fb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/3fa.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/3mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/3ma.png?raw=true" width=200>

### 4. Lagoon halls
Choral, Horticulture, Government, Woman's, Illinois and Fisheries: domes and drums follow a turned profile (new round-profile-1893.js), the Horticulture door groups and the Government eagles are modelled round.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/4hb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/4ha.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/4gb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/4ga.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/4mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/4ma.png?raw=true" width=200>

### 5. State buildings
Domes, columns, urns and carved masses on the state houses are turned (new state-turned-1893.js); New York's lions and entrance, California's entrances, Kansas and the rest keep their measured sizes.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/5nb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/5na.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/5sb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/5sa.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/5mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/5ma.png?raw=true" width=200>

### 6. Foreign pavilions
Germany's onion spire, Brazil's lanterns and the other pavilions' domes follow sprung curves. Guatemala's corner caps keep their eight sides, which the 1893 photograph (Official Views plate 78) shows as hip ridges, with a curved rather than straight profile.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/6tb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/6ta.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/6gb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/6ga.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/6mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/6ma.png?raw=true" width=200>

### 7. Midway rides
The Ice Railway gains its trestle bracing, the balloon park its shed and round platform, Cairo's minaret and the Moorish Palace their turned shafts and arches; the wheel's members are rounder.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/7ib.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/7ia.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/7cb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/7ca.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/7mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/7ma.png?raw=true" width=200>

### 8. Midway villages and shows
The Irish Village tower loses its floating blocks and gets a proper machicolated crown; Java and the bazaars get round pots and posts; Libbey and Hagenbeck get rounder domes.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/8ib.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/8ia.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/8jb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/8ja.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/8mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/8ma.png?raw=true" width=200>

### 9. Ships and the Naval Pier
Battleship Illinois has round turret guns, funnels and ventilators; the caravels and the Viking ship are planked hulls with weathered wood.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/9tb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/9ta.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/9cb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/9ca.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/9mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/9ma.png?raw=true" width=200>

### 10. South Pond villages and Forestry
The house posts are carved wood with painted bands instead of brick-textured prisms; canoes are hollow hulls; wigwams wear hide, not stone courses; Forestry's trunk columns are round.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10cb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10ca.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10gb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10ga.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10kb.png?raw=true" width=420> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10ka.png?raw=true" width=420>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10mb.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a223e8cf9c7b801a2950c811d77828ead6227588/evidence/T-4576/10ma.png?raw=true" width=200>

Cost: about +385k triangles on Full across the fair and +35k on Light; every builder keeps a cheaper Light form. Three new gate steps (test_fair_sculpture_skin_1893, test_round_profile_1893, test_state_turned_1893). One liberty, L-1893-carved-round-4576. No measured footprint, height or count changed. One source correction during the fold: a worker had made Guatemala's corner caps round; Official Views plate 78 shows eight hip ridges, so they went back to eight sides with a curved profile.

Leftovers, listed once (no follow-up tickets filed): statue faces are blank; the Administration group's wing feathers are thick; New York's lions are still soft shapes; Germany's tower statues are simple turned forms; Hagenbeck's roof is 12-sided; Stock Pavilion, Intramural and the fence were not reviewed in this round.
