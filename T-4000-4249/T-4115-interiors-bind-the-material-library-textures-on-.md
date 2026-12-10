---
id: T-4115
title: Interiors: bind the material library textures on the page, with real glass and textile materials
state: done
epic: META
requested_by: owner
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-09
closed: 2026-12-10
pr: 2798
claimed_by: null
blocked_on: worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08), never by the loop
needs_bake: false
closed_at: 2026-12-10T12:45:19Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Interiors: bind the material library textures on the page, with real glass and textile materials.

T-4075's sign-off run (#2793) found the rooms drawn as flat colours on the page: T-4063's interior material library and its CC0 textures exist, but the page does not bind them. Window glass from inside (T-4071) is a placeholder, and the dressing kit (T-4074) wants about 22 materials the library does not have, textiles first.

Worked from the interiors thread as PRs into dev, merged when green (owner, 2026-12-08); never by the loop. Nothing to prod. No existing memory ceiling is raised.

**Acceptance:** (state it before working: the definition of done, never weakened to pass)
- Every interior surface the page draws takes its material from the library, with base colour, normal and roughness at each tier, through the KTX2 path with its image fallback.
- Window glass from inside is a period glass material (slight tint and waviness, reflections from the probe), not a placeholder.
- Every material the dressing kit names exists in the library with a source and licence, or is named as missing with a reason.
- The albedo gate passes, and what the textures add stays inside T-4056's kit allowance.
