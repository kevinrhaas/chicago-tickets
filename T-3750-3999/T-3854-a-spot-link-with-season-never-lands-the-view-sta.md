---
id: T-3854
title: A spot link with season= never lands: the view stays at the start spot
state: done
epic: META
requested_by: steward
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-11-28
closed: 2026-11-29
pr: 2481
claimed_by: run 11/29/2026, 7:52:25 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-29T15:59:37Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/46269082718
claimed_at: 2026-11-29T13:52:25.723Z
decision: null
decision_answer: null
---

A spot link with season= never lands: the view stays at the start spot.

**Acceptance:** (state it before working — the definition of done, never weakened to pass)

## Finding (2026-11-29, found while documenting URL parameters for T-3851)

A shared spot link (`?moment=1&…`) that carries `season=` never completes `restoreMoment` (main.js
~8022): `api.season.current` becomes the asked season, but `walker.teleport` is never reached,
`api.momentRestored` stays null, and the visitor is left at the year's starting spot with no message.

Reproduced in headless Chromium (SwiftShader), source-tree layout, `balanced` detail:

- `/renderers/web/?moment=1&year=1835&e=89.2&n=-110.4&bearing=135&season=winter` — polled 300 s
  after landing: `momentRestored` null, player at spawn (107, −103), season `winter`.
- Same for 1904 (`e=1406&n=-3154&bearing=121&season=winter&hour=16:40`) and for
  `e=1404.5&n=-3202&…&season=winter&hour=16:40`.
- Control: the same 1904 link WITHOUT `season=` (`hour=16:40` only) lands in ~1 s after landing
  (`momentRestored` set, player at 1406, −3154). 1812 and 1835 links with `hour=` only land too.
- Control: `await __chicago4d.season.set('winter', {transient:true})` on a plain 1835 load (still
  on the welcome) resolves in 17.8 s. So it is the call inside `restoreMoment`, right after
  `welcome.enter('spawn')`, that never settles — not the season change being merely slow.

Not yet confirmed on a real GPU. No smoke step opens a spot link (`momentRestored` is read by no
tool), which is why this was not caught.
