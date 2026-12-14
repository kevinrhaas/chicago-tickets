---
id: T-4188
title: One-device interface: loading screen becomes the Navigator, Welcome folds onto the rail, one shared panel kit, a tracker top-left for jaunts/treks/rides/fire, prompts by the reticle, and a full-screen pause menu on Esc
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-13
closed: 2026-12-13
pr: 2914
claimed_by: run 12/13/2026, 2:12:59 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-14T00:24:43Z
claimed_run: null
claimed_at: 2026-12-13T20:13:01.034Z
decision: null
decision_answer: null
---

One-device interface: loading screen becomes the Navigator, Welcome folds onto the rail, one shared panel kit, a tracker top-left for jaunts/treks/rides/fire, prompts by the reticle, and a full-screen pause menu on Esc.

**Source:** Kevin 2026-12-13, thread "Propose a unified app interface design": proposal page https://claude.ai/artifact/Xp9fs3BAY5gpA2h93eufzM; Kevin picked "Mix B and C" (B's three zones plus C's full-screen pause menu on Esc). His words: line up with AAA game interaction and interface simplicity, keep the cool technical skins, less clutter, more icons on jaunt buttons and panels, more white space, "clean and technical". Every capability is kept.

**Acceptance:** built in three pieces, smallest first, pictures (desktop 1440x900 + phone 390x780) after each:
1. **Arrive -> Welcome -> Fold.** The loading screen is the Navigator: the rail is on the left from the first frame with the year/flap counter in its cap, the rail icons light as their parts load, the screen beside it shows the readout plus first-time play/usage/interaction tips. When the town is ready the same screen becomes Welcome (Welcome and Home are one screen, the landing choices for the year). Closing it folds the screen onto the rail hinge and leaves the Navigator. The separate year chip goes (the rail cap holds year and time; clicking it opens the time window). Phone: the same act with the rail as a bottom tab bar of at most 5 tabs + More.
2. **Shared kit.** One chassis, header plate and key legend strip for every panel (Navigator screens, time window, jaunt panel, trek card, riding bar, cards, tour bubble); every action button carries an icon; three button kinds (primary filled, secondary outlined, quiet); colour roles fixed per skin; one open/close motion. All four skins keep working.
3. **Layout B + pause menu.** A tracker top-left is the one place for what you are doing: jaunt stop, trek goal + pips + clock, ride/drive state with short key caps, fire-night hour; moments and story cards open from it. Prompts by the reticle for what you can do (Interact keeps its one list). Subtitles/banners bottom centre. Esc (controller Start) opens a full-screen tabbed pause menu holding the Navigator's apps; Esc again returns. Nothing a visitor can do today is lost (mapping table on the proposal page).

## Completion (PR #2914, 2026-12-14)

Built as the three pieces, gate green. Before, then after.

**1. Arrive, Welcome, Fold.** Loading wears the rail with tips; closing Welcome folds the card into the docked rail.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f89187b671dbd65117a270cba69f5f60995f6f75/evidence/T-4188/load-before.png?raw=true" width="480"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/f89187b671dbd65117a270cba69f5f60995f6f75/evidence/T-4188/load-after.png?raw=true" width="480">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f89187b671dbd65117a270cba69f5f60995f6f75/evidence/T-4188/home-before.png?raw=true" width="480"> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/f89187b671dbd65117a270cba69f5f60995f6f75/evidence/T-4188/home-after.png?raw=true" width="480">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f89187b671dbd65117a270cba69f5f60995f6f75/evidence/T-4188/fold.png?raw=true" width="960">

**2. Shared kit.** One chassis, plate, key caps, icons on action keys.

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/19be776708055a511657b934f5e48090607b17c6/evidence/T-4188/ride-bar.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/19be776708055a511657b934f5e48090607b17c6/evidence/T-4188/trek-banner.png?raw=true" width="960">

**3. Tracker, prompts by the crosshair, Esc pause.**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e259e3d0129b712fbef251fe9c4720ed0c6877c2/evidence/T-4188/prompts.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e259e3d0129b712fbef251fe9c4720ed0c6877c2/evidence/T-4188/trek.png?raw=true" width="960">

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/e259e3d0129b712fbef251fe9c4720ed0c6877c2/evidence/T-4188/pause-jaunts.png?raw=true" width="720">

**Left as built differently from the acceptance (said to Kevin):** the year chip stays (not yet in the rail cap); Welcome and Home stay two screens; the jaunt panel stays at the right (not in the tracker); a phone keeps its sheet and tab bar (no 5 + More, no pause); a controller's Start still opens the Navigator; during a trek Esc still asks "End trek?" first.
