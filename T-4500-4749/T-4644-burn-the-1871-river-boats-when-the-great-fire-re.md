---
id: T-4644
title: Burn the 1871 river boats when the Great Fire reaches the banks
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-12-25
closed: 2026-12-25
pr: 3323
claimed_by: run 12/25/2026, 2:45:01 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-26T01:47:35Z
claimed_run: null
claimed_at: 2026-12-25T20:45:02.516Z
decision: null
decision_answer: null
---

Kevin, 2026-12-25: "in one of the 1871 fire scenes you can see the fire on all the banks north and south but the boats are not burning?"

**Cause:** the code that burns the boats and clears the saved ones was written in T-3877, but the app never handed the boats the fire's clock, so it never ran. Its test supplied a clock of its own and passed.

**Acceptance:** in the running app, on phone and computer, no boat lies untouched at a quay already alight (`tools/fleet_fire_shots_1871.mjs`, which must refuse the old code); the nine vessels Andreas lists as lost burn where they lie and are left as hulks; no vessel he does not list is shown burning.

## Completion note

Built in PR 3323. The nine lost vessels burn with flames, smoke, light and sound, their masts burn away, and they are left as black hulks. The other boats at burnt quays are gone 45 minutes before the fire would take them, as Andreas says others "escaped by being towed up the North Branch". The minute each catches and how long she burns are reconstructed (liberty L-1871-river-fire-4644). Left over: no tug is drawn taking the saved boats.

Each pair is before, then after.

**Main river near State Street, 1:58 am: a bark burning**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-bark-alight-before.jpg?raw=true" width=430> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-bark-alight-after.jpg?raw=true" width=430>

**Main river at LaSalle Street, 1:45 am: a schooner burning**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-schooner-alight-before.jpg?raw=true" width=430> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-schooner-alight-after.jpg?raw=true" width=430>

**River mouth, 2:58 am: a propeller at her dock**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-propeller-alight-before.jpg?raw=true" width=430> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-propeller-alight-after.jpg?raw=true" width=430>

**3:50 am: the fire on both banks**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-river-both-banks-before.jpg?raw=true" width=430> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-river-both-banks-after.jpg?raw=true" width=430>

**From the air, 3:00 am**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-over-the-river-before.jpg?raw=true" width=430> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-over-the-river-after.jpg?raw=true" width=430>

**9:00 am: a hulk left in the river**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-hulks-before.jpg?raw=true" width=430> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/desktop-hulks-after.jpg?raw=true" width=430>

**Phone, 1:58 am**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/mobile-bark-alight-before.jpg?raw=true" width=260> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a8692550d5ea728298b544ba561e4c00741a92ea/evidence/T-4644/mobile-bark-alight-after.jpg?raw=true" width=260>
