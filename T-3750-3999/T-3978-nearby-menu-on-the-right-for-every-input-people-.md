---
id: T-3978
title: Nearby menu on the right for every input: people and buildings first, Around you last, stays open after an interaction
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-03
closed: 2026-12-03
pr: 2652
claimed_by: run 12/3/2026, 4:46:31 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-04T03:13:05Z
claimed_run: null
claimed_at: 2026-12-03T22:46:31.944Z
decision: null
decision_answer: null
---

Nearby menu on the right for every input: people and buildings first, Around you last, stays open after an interaction.

Kevin, 2026-12-03 (project thread): *"One of the things you did which was nice was making the Bluetooth controller more sensible but I don't love how the menus are on the left now, before you could walk near people and a thing you come up for them to interact ... when you came near someone or something then you get the right side option button, you might have several on that list that you could interact with and then you can menu through those on the right side, one of them might be examine and it opens the detail card but every person or building at least has one interaction and they should be the major things, things like trees and street ... could maybe be an additional around you menu category at the end so when there are a bunch of things like that they roll up into one category and you get nested menus down, one of the problems I had was you interact with someone like ask a question and then it landed back at the navigator and you could not do any more interactions so streamline all of that"*. And: *"These I think would be the same menu as not with a controller too"*.

Follows T-3967 (PR 2630), which moved the Nearby choices into the Navigator (left).

**Acceptance:**
- The Nearby menu opens on the right, under the Nearby key, for controller, keyboard, mouse and touch alike; the Navigator is not opened by it.
- Its first level lists people, then buildings, then other things with actions (gates, carriages), then one trailing "Around you" entry; trees, streets, lamps, yards and the like roll up under it, grouped by kind when there are several, with nested levels.
- Every person and every building has at least Examine, which opens its detail card; people also get their actions (Greet, Tell me a story, Ask a question, Go home …); a building gets its door when in reach.
- After an action (Ask a question, Greet, Open door …) the menu stays at the same level with focus on that row; closing a story or question card returns focus to the menu, so the controller keeps interacting. Back (B / Esc) steps up one level and closes from the top.
- Desktop 1280x800 and phone 390x780 screenshots before and after.

**Completion (PR #2652, 2026-12-04):** the Nearby menu is on the right for every input, with people and buildings first (Examine leads each), then Around you. Actions keep the menu on their row, and Esc from Examine's card comes back to it. Story and question cards fold and drag. Kevin's added asks are in the same PR: a moving 1871 train, horse car or omnibus offers Board within 6 m of its side (Interact key, menu, or a click on it), you ride its platform or box, and Get off sets you down beside it. Omnibus wheels turn.

Before (an action dropped you at the Navigator on the left):

<img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/before-desktop-back.png?raw=true" width=640>

After:

<img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/after-desktop-person.png?raw=true" width=640>
<img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/after-desktop-around.png?raw=true" width=640>
<img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/after-desktop-back.png?raw=true" width=640>
<img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/after-phone-person.png?raw=true" width=320> <img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/after-phone-around.png?raw=true" width=320>
<img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/after-desktop-omnibus-menu.png?raw=true" width=640>
<img src="//github.com/kevinrhaas/chicago-evidence/blob/dac7b37623ce66e726d49e0936cd98cedb234752/evidence/T-3978-nearby-menu/after-desktop-train-aboard.png?raw=true" width=640>
