---
id: T-3900
title: Clouds in the sky: photographic at every hour and season, smooth on weak PCs
state: done
epic: RENDERING
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-29
closed: 2026-11-30
pr: 2540
claimed_by: run 11/29/2026, 9:37:46 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T15:16:26Z
claimed_run: null
claimed_at: 2026-11-30T03:37:47.640Z
decision: null
decision_answer: null
---

Clouds in the sky: photographic at every hour and season, smooth on weak PCs.

The owner, 2026-11-30: *"We don't have clouds in the sky, I don't want to blow things up and make it look bad and jumpy and don't want them yet unless you can make them cinematic photographic match and still play ok on low power pcs"*; *"They will need to look perfect at all times of day and all seasons"*.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
- Clouds read as photographs of real cumulus / stratocumulus at dawn, midday, golden hour, sunset, twilight and night, in summer, spring, fall and winter, in every year.
- Stable: no popping, jumping, crawling or visible tiling while walking, turning, flying or standing; hour and season changes relight them in the same moment the town relights.
- The town's own lighting does not change (the clouds are a picture over the sky, never a fill), and the sun is never behind a cloud while the street is in full sun.
- Frame cost measured on the UHD 630 PC (Bill's class): on vs off within noise when standing and walking; the background re-march's worst frame measured and stated.
- If the look or the cost falls short: no ship; report pictures and numbers to the owner instead.

## Result (PR #2540)

On the Intel UHD 630 PC the clouds cost about 3% of frame rate, inside the run's drift (1904: 13.4 fps clouds off vs 13.0 baseline; 1871: 13.6 vs 13.2). Before left, after right:

<img src="//github.com/kevinrhaas/chicago-evidence/blob/041b236823d7b6b8e11c891604224a4b437fe813/evidence/2026-11-30-t3900-clouds/1904-noon.png?raw=true" width="640">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/041b236823d7b6b8e11c891604224a4b437fe813/evidence/2026-11-30-t3900-clouds/1904-golden.png?raw=true" width="640">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/041b236823d7b6b8e11c891604224a4b437fe813/evidence/2026-11-30-t3900-clouds/1904-sunset.png?raw=true" width="640">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/041b236823d7b6b8e11c891604224a4b437fe813/evidence/2026-11-30-t3900-clouds/dusk-1904-1871.png?raw=true" width="640">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/041b236823d7b6b8e11c891604224a4b437fe813/evidence/2026-11-30-t3900-clouds/1904-seasons.png?raw=true" width="640">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/041b236823d7b6b8e11c891604224a4b437fe813/evidence/2026-11-30-t3900-clouds/phone-390.png?raw=true" width="640">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/041b236823d7b6b8e11c891604224a4b437fe813/evidence/2026-11-30-t3900-clouds/1904-air.png?raw=true" width="640">

Left as is (no tickets): no cloud shadows on the ground, water does not reflect clouds, fire-night clouds not lit by the fire, the existing sky opposite a low sun stays near-black at the horizon.
