---
id: T-3939
title: Ring the minimap buttons: heading pill under the map, keys on a ring around it, Mute, Settings to choose the ring
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-30
closed: 2026-12-01
pr: 2596
claimed_by: run 11/30/2026, 9:53:12 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-01T09:08:24Z
claimed_run: null
claimed_at: 2026-12-01T03:53:13.060Z
decision: null
decision_answer: null
---

Ring the minimap buttons: heading pill under the map, keys on a ring around it, Mute, Settings to choose the ring.

The owner, 2026-11-30 (9:40 PM CT): *"the map in the upper right with the round buttons below it is starting to get messy, I would like you to put the direction pill at the bottom and all the buttons in a potentially expanding number of buttons around the map circle so when things like window and bugs need to be shown they show as additional slots on the ring around connected to the map circle. This way we can add mute up there as well also"*; *"Make it slick and pick up the theme"*; *"if there are a way to add useful features as options to the buttons for users in settings that would be nice, the volume makes sense to keep there but that ring should be fully customizable by the user"*; *"There may need to be a settings area around that to consolidate how that functions"*.

**Acceptance:**
- The heading pill sits centred at the bottom of the round map, on its rim.
- Every round key (fly, street names, report a bug, Window, Recenter, VR, and the new ones) sits in a slot on a ring hugging the map circle, joined to it by a track; a key that appears (Window, Recenter, VR) takes the next slot and the ring grows.
- A Sound (mute) key is on the ring by default.
- The ring and its keys take the appearance's colours (Control Room, Precision Brass, Retro Future, Deep Space).
- Settings › Show has a Map ring section: switch each key on or off and change its order, with extra optional keys (music, jaunts, people, years, guide, settings…); the Report a bug switch lives there.
- Phone (390×780) and desktop both work; the face stays at the top right; the HUD stays within its 10 % budget.

## Done (PR #2596, merged to dev 2026-12-01)

The heading pill sits on the bottom rim of the map, and every round key sits in a slot on a ring up the map's left side, joined by a track in the appearance's colours. A key that appears (Window, Recenter, VR, Report a bug) takes the next slot; a second ring opens further out when the first runs out of room. A Sound key is on the ring by default. Settings › Display › Map ring (Display, because Show is Expert-only) switches each key on or off, moves it up or down, offers Music, Jaunts, People, Other years, Guide and Settings keys, and lets Window, Recenter and VR be hidden or shown dimmed where they cannot be used. The Report a bug switch lives there. HUD share on the phone went from 8.31 % to 7.99 %.

Before and after, desktop:

<img src="//github.com/kevinrhaas/chicago-evidence/blob/810b4b02b7fdfc51d0d2601b1b7e399dd090e00f/evidence/T-3939/desktop-before-after.jpg?raw=true" width="760">

Before and after, phone (390×780):

<img src="//github.com/kevinrhaas/chicago-evidence/blob/810b4b02b7fdfc51d0d2601b1b7e399dd090e00f/evidence/T-3939/phone-before-after.jpg?raw=true" width="480">

The four appearances:

<img src="//github.com/kevinrhaas/chicago-evidence/blob/810b4b02b7fdfc51d0d2601b1b7e399dd090e00f/evidence/T-3939/phone-appearances.jpg?raw=true" width="900">

Many keys on, second ring:

<img src="//github.com/kevinrhaas/chicago-evidence/blob/810b4b02b7fdfc51d0d2601b1b7e399dd090e00f/evidence/T-3939/phone-many-keys.jpg?raw=true" width="480">

Settings › Display › Map ring:

<img src="//github.com/kevinrhaas/chicago-evidence/blob/810b4b02b7fdfc51d0d2601b1b7e399dd090e00f/evidence/T-3939/settings-map-ring-desktop.jpg?raw=true" width="760">
<img src="//github.com/kevinrhaas/chicago-evidence/blob/810b4b02b7fdfc51d0d2601b1b7e399dd090e00f/evidence/T-3939/settings-map-ring-phone.jpg?raw=true" width="300">
