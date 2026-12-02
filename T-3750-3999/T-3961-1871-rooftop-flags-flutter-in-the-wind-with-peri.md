---
id: T-3961
title: 1871 rooftop flags flutter in the wind with period-correct 37-star colours
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-02
closed: null
closed_at: null
pr: null
claimed_by: run 12/2/2026, 9:48:07 AM CT
claimed_run: null
blocked_on: null
claimed_at: 2026-12-02T15:48:07.993Z
needs_bake: false
---

Kevin reports the flags above 1871 buildings appear rigid (Madison Street between State and Wabash in his screenshot). Reuse Fort Dearborn's existing flag animation, preserving the flag appropriate to each scene date. Owner explicitly requests filing, claiming and working this through the ticket system.

**Acceptance:**
- All 1871 rooftop flag instances use the existing animated cloth path, including flags authored by the landmark generator; remove any overlapping rigid cloth.
- U.S. flags in the 1871 scene have 37 stars and 13 stripes; retain the distinct 1812 and 1835 patterns. The 37-star period is 4 July 1867–3 July 1877 (Smithsonian: https://www.si.edu/spotlight/flag-day/flag-facts).
- Observe moving cloth at a representative rooftop in desktop and 390×780 published views; holding animation freezes the cloth and resuming advances it.
- Use shader animation with no per-frame geometry uploads; pass the complete project gate and applicable smoke, and merge a focused PR into dev.

Existing flag work: T-2124 / PR #459 (fort flutter), T-2333 / PR #672 (cloth and halyards). These are done; no open flag-specific ticket or open flag PR was found.

Operational note: the Cloud runtime tools are not attached to this chat, and the local shell cannot resolve GitHub. Ticket writes use the connected GitHub API with an expected-head lease, keeping the same separate-repository, atomic-main-commit claim semantics.
