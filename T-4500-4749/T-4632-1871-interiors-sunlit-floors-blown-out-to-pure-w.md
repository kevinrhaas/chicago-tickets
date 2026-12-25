---
id: T-4632
title: 1871 interiors: sunlit floors blown out to pure white, tilted door leaves and floating objects
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-24
closed: 2026-12-25
pr: 3279
claimed_by: run 12/24/2026, 10:10:02 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T09:30:34Z
claimed_run: null
claimed_at: 2026-12-25T04:10:04.688Z
decision: null
decision_answer: null
---

1871 interiors: sunlit floors blown out to pure white, tilted door leaves and floating objects.

Found on the walkthrough audit of 2026-12-24: 1893, 1933 and 1871 walked for about an hour each, collecting what "is bad or off or need to be addressed to make it fully realistic recreations of each major site". Seen on dev c8e2522 (built locally), desktop, detail full, Apple M5 Max (Metal), 1600×900; the fairs at 10:30, 1871 on Sunday 8 October at 16:00 unless a scene says otherwise. Each picture is four views from one spot. Positions are local metres (e east, n north); bearing 0° is north. Numbers such as 93-20 are the finding numbers in the audit document.

## What is wrong

- **71-60:** in a large hall near Twelfth Street the sunlit floor is blown out to pure white.
- **71-61:** in the Michigan Avenue house the sunlit floor and a table top are pure white, a door leaf hangs tilted in its frame, and a cloak, a row of cups and a window blind float clear of the wall or shelf.
- **Re-checked on the hosted dev site (87d8ca1e3) on 24 December:** the black ceilings and walls I saw on my local copy are gone and the furniture is real (sofa, chairs, stove, dresser), so those two points are dropped. The white floors, the tilted door and the floating objects are still there.
- T-4529 and the furniture tickets (T-4577, T-4578, T-4586, T-4587) are working the furniture itself; this is about exposure and placement.

## Scenes

### 1. Hall near Twelfth Street on hosted dev: the sunlit floor is pure white

Camera: e 300, n -1650, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871h_x_twelfth.jpg?raw=true" width=840>

### 2. Michigan Avenue house on hosted dev: white floor, a tilted door leaf, floating cloak and cups

Camera: e 1090, n -420, eye height, bearings 0°, 90°, 180°, 270°, pitch 5°, 16:00.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/7a4412b54dafaae3e2d643dba957afcc22688911/evidence/walk-audit-2026-12-24/1871h_x_michigan_terrace.jpg?raw=true" width=840>

**Acceptance:** Inside any 1871 building by day, a sunlit floor keeps its boards or carpet and no surface is pure white. Door leaves hang square, and nothing floats clear of its wall, hook or shelf. Checked in these two rooms and three others on the hosted dev site.

The rest of this audit's tickets: T-4611, T-4612, T-4613, T-4614, T-4615, T-4616, T-4617, T-4618, T-4619, T-4620, T-4621, T-4622, T-4623, T-4624, T-4625, T-4626, T-4627, T-4628, T-4629, T-4630, T-4631.

## Completion note (2026-12-25, PR 3279)

Each item was traced in the two rooms the audit photographed, and each reproduced on the build that already held PRs 3260 and 3263, so those did not cover them. Every picture is before on the left and after on the right, at 16:00 on 8 October, from a local build of the pull request's head (the cloud's software renderer). The check on the hosted dev site follows once the pull request is merged.

- **Hall, white floor:** a works' yard ground lay 1.5 cm over the hall's boards, lit by the street. The grounds are now dropped inside a building you are in.
- **House, white "table top":** it was the next-door rowhouse's stone steps, standing 0.4 m through the wall. Every piece of another building that stands inside a room is now dropped, from the floor to the eave. The same rule closed a gap found while checking: the stable behind the house stood a centimetre inside the kitchen, and its painted window showed as sky in the corner.
- **House, white kitchen floor through the doorway:** the house's own floor slab lies level with its boards and won over them a few metres off. It is dropped with the rest of the base.
- **Sunlit floors:** a sun patch is held to three times the room's own light on its face, so it keeps its boards.
- **Blind:** a closed muslin curtain was laid flat over the same window, so the blind seemed to hang in front of nothing. Curtains now hang drawn back, a panel each side.
- **Door leaf:** not a fault. The audit camera stood in a doorway, and the casings lean only in its wide lens. Only street doors have leaves, and each turns about a vertical pin.
- **Left as they are, the furniture's own (T-4529 and the furniture tickets):** the crockery is four 20 cm jars in a row, which read as tall white cups; the coat hangs a centimetre off its wall but shows no peg; the plate rack is an empty frame.

### Hall near Twelfth Street

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/hall1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/hall2.png?raw=true" width=840>

### Michigan Avenue house: sitting room, dining room to kitchen, kitchen

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/house1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/house2.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/kit1.png?raw=true" width=840>

### Three others: a stable, a Lake Street shop (unchanged), a brick house

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/stable1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/shop1.png?raw=true" width=840>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/mansard1.png?raw=true" width=840>

### Phone

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/hall1p.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/b6892aa88cd27195b80c67a4d2e52664306223ea/evidence/T-4632/kit1p.png?raw=true" width=400>

### On the hosted dev site after the merge (2026-12-25, about 11:50 UTC)

PR 3279 merged into dev as aa27a3316. Photographed on dev.chicago.polecat.live at 16:00: the hall (two views), the house's sitting room, its dining room looking to the kitchen, and the kitchen. The floors show their boards, the sun patches keep their grain, no neighbour's piece stands inside, and the kitchen window shows its sash with the curtains drawn back.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/58672d210b1e099404c39b5f082ce4d51242b2c2/evidence/T-4632/hosted-audit-rooms.jpg?raw=true" width=840>

Three others there: the Lake Street shop, the stable, the brick house.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/58672d210b1e099404c39b5f082ce4d51242b2c2/evidence/T-4632/hosted-three-others.jpg?raw=true" width=840>
