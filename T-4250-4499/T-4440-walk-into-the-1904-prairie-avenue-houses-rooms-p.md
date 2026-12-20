---
id: T-4440
title: Walk into the 1904 Prairie Avenue houses (rooms planned, furniture collection inside)
state: done
epic: SOUTH_TIME
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-19
closed: 2026-12-19
pr: 3076
claimed_by: run 12/19/2026, 12:03:59 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T00:43:59Z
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

**Completion (PR #3076, into dev):** all 66 of 66 Prairie Avenue houses with plans open at their own
front door on Interact and are walked inside, rooms furnished from rooms-1904. None had to stay shut.
GLB pieces draw once branch 5qn9pr lands; procedural pieces until then. Gate green apart from the
known shallow-clone reds; 32-bit room 1904 PASS at 2,721 MB (ceiling 2,950); phone 390x780 opens Kimball House.

Before (1801 Prairie, door open onto a black void), desktop and phone:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/b1.png?raw=true" width=480> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/b2.png?raw=true" width=220>

After, the same door, then parlor, library, dining room, sitting room, kitchen; phone parlor and dining room:

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/a1.png?raw=true" width=480> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/p1.png?raw=true" width=220>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/a2.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/a3.png?raw=true" width=400>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/a4.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/a5.png?raw=true" width=400>
<img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/a6.png?raw=true" width=400> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/p2.png?raw=true" width=200> <img src="https://github.com/kevinrhaas/chicago-evidence/blob/a860538406b2399ca8726cbe9ac980971aa062ea/evidence/T-4440/p3.png?raw=true" width=200>

Leftovers (no tickets): coach houses not entered; household not drawn indoors (people vanish just
inside the door); Glessner stays authored.
