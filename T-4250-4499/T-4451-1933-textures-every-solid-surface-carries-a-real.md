---
id: T-4451
title: 1933 textures: every solid surface carries a real material texture, no flat colour
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-20
pr: 3093
claimed_by: run 12/19/2026, 8:51:09 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T10:23:27Z
claimed_run: null
claimed_at: 2026-12-20T02:51:10.604Z
decision: null
decision_answer: null
---

1933 textures: every solid surface carries a real material texture, no flat colour.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Owner ask (Kevin, 2026-12-20 01:19Z and 01:21Z)

"Also a sweep of the textures in 1933 things don't seem very real"
"It would seem to me that any solid surface would have a texture"

## Acceptance

An audit lists every 1933 mesh drawn in flat colour without a material texture, ranked by how much of the screen it fills. Each solid surface then carries a fitting texture: stucco, concrete, brick, paving, asphalt, wood, metal, painted panel, fabric, glass. Use procedural textures or the existing shared texture arrays, with no new image files (the site is at its size budget). Before and after pictures on desktop and at 390x780. Phones keep their frame rate.

## Completion (PR 3093)

Every solid surface of 1933 now has a texture, all generated in code with no new image files and no new draw calls. The new ground-materials-1933.js covers asphalt with aggregate, repairs and cracks; concrete with sand grain and broom marks; granite setts on the car tracks; crushed stone on the parking fields; gravel paths, cinder alleys and fence boards. Cars have enamel paint, rubber tyres, nickel and cloth. fair-materials grows from 11 to 16 layers: painted board on booths and sheds, canvas on awnings and tents, brick, board-formed concrete at the base course and on Soldier Field, and porcelain enamel on the Armco-Ferro and General Houses houses, with crisp sheet joints and faint rain streaks. Light keeps the textures. Liberties: L-1933-fair-finishes-4451 and L-1933-ground-surfaces-4451.

**On the phone, 35th Street and the parking field: before | after**

![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4451/p35.jpg?raw=true) ![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4451/ppark.jpg?raw=true)

**Midway booth on the phone: before | after**

![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4451/pbooth.jpg?raw=true)

**Midway games, the parking field and Soldier Field: before | after**

![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4451/games.jpg?raw=true)
![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4451/park.jpg?raw=true)
![x](https://github.com/kevinrhaas/chicago-evidence/blob/8e6bde1671f7614c2b0930b58e783c2539a57c69/evidence/T-4451/sf.jpg?raw=true)
