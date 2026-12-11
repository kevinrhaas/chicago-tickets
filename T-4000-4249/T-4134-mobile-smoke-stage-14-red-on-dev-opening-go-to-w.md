---
id: T-4134
title: Mobile smoke stage 14 red on dev: opening Go-to while a card is inspected leaves the Navigator off Jaunts ('neither key fires while typing in Go-to') Found by the T-4018 run (PR #2827) on dev e1c68b8ed7, published mirror, mobile 390x780, SMOKE_STAGE=14: 148 passed, 1 failed. The failing check is tools/smoke_renderer.mjs ~line 20920. Its message: E typed "e" with Go to open and nothing inspected false, nothing inspected after Escape true. So the keystroke typed into #welcome-search, but after openJaunts('goto') either navigator.app was not 'jaunts' or an Inspect was still current (T-3022: Go to takes the Navigator from Inspect). PR #2827 changes no served file, so this is dev's own state. dev-smoke-state's last mobile part-14 reading is a PASS from 2026-11-30, so this regressed after that. Suspects to read first: T-3978 One Interact key (#2740) and T-4046 roam Starting-at pick (#2722). Acceptance: mobile stage 14 green on that check with the typing assertion unchanged.
state: done
epic: META
requested_by: loop
seen: false
effort: M
legacy_id: null
parent: null
opened: 2026-12-10
closed: 2026-12-11
pr: 2832
claimed_by: run 12/10/2026, 5:57:22 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-11T10:29:45Z
claimed_run: https://github.com/kevinrhaas/polecat-platform/actions/runs/48667280616
claimed_at: 2026-12-10T23:57:23.200Z
decision: null
decision_answer: null
---

Mobile smoke stage 14 red on dev: opening Go-to while a card is inspected leaves the Navigator off Jaunts ('neither key fires while typing in Go-to') Found by the T-4018 run (PR #2827) on dev e1c68b8ed7, published mirror, mobile 390x780, SMOKE_STAGE=14: 148 passed, 1 failed. The failing check is tools/smoke_renderer.mjs ~line 20920. Its message: E typed "e" with Go to open and nothing inspected false, nothing inspected after Escape true. So the keystroke typed into #welcome-search, but after openJaunts('goto') either navigator.app was not 'jaunts' or an Inspect was still current (T-3022: Go to takes the Navigator from Inspect). PR #2827 changes no served file, so this is dev's own state. dev-smoke-state's last mobile part-14 reading is a PASS from 2026-11-30, so this regressed after that. Suspects to read first: T-3978 One Interact key (#2740) and T-4046 roam Starting-at pick (#2722). Acceptance: mobile stage 14 green on that check with the typing assertion unchanged..

**Acceptance:** (state it before working — the definition of done, never weakened to pass)
