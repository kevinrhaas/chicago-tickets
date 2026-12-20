---
id: T-4450
title: 1893 surfaces: every solid-colour surface gets a material (wood, brick, stone, iron, paint, shingle)
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-20
pr: 3092
claimed_by: run 12/19/2026, 7:35:39 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T09:25:45Z
claimed_run: null
claimed_at: 2026-12-20T01:35:40.867Z
decision: null
decision_answer: null
---

1893 surfaces: every solid-colour surface gets a material (wood, brick, stone, iron, paint, shingle).


Kevin, 2026-12-20 (thread "Make 1893 surfaces look real"): "Do a sweep of the textures in 1893 anything that is solid color those things don't seem very real". And (1933 thread, same day): "It would seem to me that any solid surface would have a texture".

Sweep (in-app inventory of every drawn 1893 mesh, dev 26a628eb8): the White City halls, Peristyle, Administration, Ferris Wheel, viaduct, shops and furnishings already carry the 1893 finish coat. About 40 groups still draw flat vertex colour: the Intramural Railway (structure, stations, trains), the hotels and Woodlawn/Hyde Park houses, yards, Wild West grandstand, Cobb and Divinity halls, island bridges (iron and timber), Grand Basin statues and fountains, the lake pier and Moving Sidewalk, boats and landings, Siam, Eiffel model, captive balloon, Squatter's hut, rolling chairs and stations, cable cars, edges stands/fence/gates/windmills, villages, Battleship Illinois, streets.

**Acceptance:** each of those surfaces carries a period material read from its paint and its kind (boards and clapboard, brick, ashlar, cast staff, painted iron, shingle roofs, macadam), no solid flat colour left on a fair-area structure; before and after pictures, desktop and phone. People and vehicles with their own livery finish are out of scope.

## Completion (2026-12-20, PR #3092)

Every 1893 piece listed above that was still in flat colour now wears a photographed period surface chosen from what it is and from its paint and slope. Frame houses get clapboard laps, brick hotels and rows get brick courses, roofs get shingle, slate or tin seams, and decks, sheds, stations and boats get plank joints. Bridges and abutments get iron and stone courses, and streets and arena floors get worn dirt. The Midway and state halls keep their own staff coat, and their roofs and painted walls now take a surface under it. The balloon envelope has a varnished sheen. People, plants, flags, water and the IC liveries are out of scope. New file `renderers/web/js/fair-photo-1893.js`; liberty L-1893-photo-surfaces-4450.

Before and after (desktop):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/wld.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/htd.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/ibd.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/ead.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/prd.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/wwd.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/bld.png?raw=true" width=640>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/sbd.png?raw=true" width=640>

Before and after (phone, 390×780):

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/wlm.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/htm.png?raw=true" width=400>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/ibm.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/eam.png?raw=true" width=400>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/prm.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/wwm.png?raw=true" width=400>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/blm.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/6c2ca866c80e4669aa14ccad4d0bc54eb387db04/evidence/T-4450/sbm.png?raw=true" width=400>
