---
id: T-4118
title: Navigator menus from Kevin's Dec 9 testing: Jaunts, Go to and Roam on the rail, landing choices in Home, Log book and Pack, Interact faces the pick, flying behind Expert, longer building summaries, drive camera
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-09
closed: 2026-12-10
pr: 2802
claimed_by: run 12/9/2026, 10:22:24 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-10T10:51:04Z
claimed_run: null
claimed_at: 2026-12-10T04:22:25.114Z
decision: null
decision_answer: null
---

Navigator menus from Kevin's Dec 9 testing: Jaunts, Go to and Roam on the rail, landing choices in Home, Log book and Pack, Interact faces the pick, flying behind Expert, longer building summaries, drive camera.

**Source:** Kevin's testing notes "Chicago App Next" (2026-12-09, 1871), the UI/menu items. World, water, people, signs, locomotive, treks and story voices are other threads' tickets.

**Acceptance:**
1. Settings: the narrator choice is hidden (Cultivated Essayist stays the narrator).
2. Jaunts, Go to and Free roam are each their own icon on the Navigator rail beside Home (Home, Jaunts, Go to, Roam).
3. Home carries the landing card's choices for the year (Take a Jaunt, Go to, the free roams the year has) so the visitor can go back to them; Home's current content stays.
4. Picking a thing from the Interact (Nearby) list turns the view to face it.
5. Flying (Move's fly modes) is an Expert mode feature; the Map ring has a key that turns Expert mode on and off.
6. Log book and Pack are main menu (rail) items: the Log book reviews what you have done (jaunts, stops, people met, places visited, treks completed); the Pack holds things you collect in town and lets you use them. First version, scope written in the PR.
7. Business find moves from the Map screen into Go to; Go to lists every transit line's stops (e.g. Chicago City Railway end-of-line stops).
8. A person who cannot be used never shows the use outline; two men standing together are both usable when either is (Lake Street pair).
9. Building Overview summaries are at least a paragraph, built only from what each record holds (no invented history).
10. Anything you drive (boat first) has an alternate overhead camera you can switch to.

## Result (PR 2802, merged to dev 2026-12-10)

Jaunts, Go to, Roam, Log book and Pack are rail icons; Home keeps the year's start choices; 1871's roams are Chapters 1, 2, 3; Go to lists every 1871 stop and the directory businesses; Interact turns to the pick; flying is Expert only with an Expert key on the map ring; narrator choice hidden; V cycles ride views on boats, horses, cars and trains; building Overviews run to a paragraph. Talk reach and the picked-person outline follow PR 2800's answers. Left as is: no horse-car ticket in the Pack (no fare source); Expert rail is full at 12 icons.

**Home**, before / after
<img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/before-desktop-home.jpg?raw=true" width="420"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after-desktop-home.jpg?raw=true" width="420">

**Landing card with Chapters**, before / after
<img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/before-desktop-welcome.jpg?raw=true" width="420"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after-desktop-welcome.jpg?raw=true" width="420">

**Go to**, before (business finder on the Map) / after (Stops, Chicago City Railway)
<img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/before-desktop-map-businesses.jpg?raw=true" width="420"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after-desktop-goto-stops-ccr.jpg?raw=true" width="420">

**First Baptist Overview**, before / after
<img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/before-desktop-inspect-first-baptist.jpg?raw=true" width="420"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after-desktop-inspect-first-baptist.jpg?raw=true" width="420">

**Map ring**, before / after
<img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/before-desktop-ring.jpg?raw=true" width="420"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after-desktop-ring.jpg?raw=true" width="420">

**Log book and Pack** (new)
<img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after-desktop-logbook.jpg?raw=true" width="420"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after-desktop-pack.jpg?raw=true" width="420">

**Saddle horse views (1904)**: behind / above
<img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after2-desktop-ride-chase.jpg?raw=true" width="420"> <img src="//github.com/kevinrhaas/chicago-evidence/blob/85de8b46fde3787a40119bef0ec11d6eeff42e6e/T-4118/after2-desktop-ride-overhead.jpg?raw=true" width="420">
