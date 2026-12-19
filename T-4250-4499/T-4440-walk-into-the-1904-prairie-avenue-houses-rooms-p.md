---
id: T-4440
title: Walk into the 1904 Prairie Avenue houses (rooms planned, furniture collection inside)
state: claimed
epic: SOUTH_TIME
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: null
pr: null
claimed_by: run 12/19/2026, 12:03:59 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-19T18:04:00.054Z
decision: null
decision_answer: null
---


Kevin 2026-12-19 (thread "Assess Tripo and AI 3D for higher fidelity", decision card): open the 1904
Prairie Avenue houses to walk into, so the period-furniture collection made for them shows in the app.

**Today.** The app opens interiors only in 1871 (`renderers/web/js/main.js` `landmarkInteriors =
YEAR === '1871'`). The 1904 houses are already drawn and planned: `interiors/shells/1904.json` (66 K01
houses, from `tools/interiors_shells_1904.py`), planned by `interiors/lib/mansion.mjs` (and
`coach.mjs` for carriage houses) with `interiors/library/rooms-1904.json`, census from
`data/humans/inside_1904.json`, held by `tools/test_interiors_1904.mjs` (T-4100). Glessner House stays
the authored tier's (not_exported) and is out of scope.

**Work.** Wire the 1904 shells and mansion/coach plans through `interior-entry.js` (door
prepare, stoop, leaf, exposure ease, rooms walked, furniture from `interiors/furniture/models.json` incl.
`glb` pieces) for 1904, as 1871 does for its kit buildings; `?interiors=0` turns it off; keep the 1904
memory ceilings (desktop 1800 MiB, phones, 32-bit check) and the no-pop people rule (household members
come and go by their own doors).

**Acceptance:**
- In 1904, every one of the 66 Prairie Avenue K01 houses whose plan passes `test_interiors_1904`
  opens at its front door on Interact and is walked inside, rooms furnished from rooms-1904; houses
  that cannot be planned stay shut and are listed.
- The period-furniture GLB pieces (branch `claude/project-thread-5qn9pr`, generated/1904) draw in
  those rooms when that branch has landed; procedural pieces otherwise.
- Gate green; 1904 memory/32-bit checks unchanged or within ceilings; mobile 390x780 opens a house.
- Completion note with before (street door) and after (rooms) pictures inline.
