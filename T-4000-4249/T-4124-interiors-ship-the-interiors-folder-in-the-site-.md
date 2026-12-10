---
id: T-4124
title: Interiors: ship the interiors folder in the site build so 1871 doors open on dev
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-10
closed: 2026-12-10
pr: 2804
claimed_by: null
blocked_on: worked from the interiors thread as a PR into dev, merged when green (owner, 2026-12-10), never by the loop
needs_bake: false
closed_at: 2026-12-10T14:58:20Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: ship the interiors folder in the site build so 1871 doors open on dev.

Asked in the interiors thread whether the site build should carry the interiors folder so 1871 doors open on /4d/dev/, the owner answered on 2026-12-10: "Add it". All the interiors code is on dev behind ?interiors=1, but tools/publish.sh never copied chicago/4d/interiors/, so the published page's loadInteriorLibs fails and no door opens.

Worked from the interiors thread as a PR into dev, merged when green; never by the loop. Reaches prod only when the owner promotes.

**Acceptance:** (state it before working: the definition of done, never weakened to pass)
- publish.sh ships what interior-entry.js loads (the interiors modules, room library, lamps, furniture kits) where the published page looks for them, and the materials library's textures under data/textures/.
- check_published.mjs maps the new copy, and the published tree stays inside the site budget.
- With ?interiors=1 on the published 1871 page, the Lake Street slice building's door opens and its rooms draw.
