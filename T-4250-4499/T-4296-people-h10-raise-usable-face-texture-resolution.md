---
id: T-4296
title: People H10 — Raise usable face texture resolution
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H10 · Raise usable face texture resolution

P1 · Technical art · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4292, T-4294. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — One shared detail page within 6 m. Typically 16 face tiles of 256 px on a 1024 px page. Multiple pages compete. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/photo-face-pages.js#L7-L41). Recheck current dev. Reuse [T-3767](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3767-enable-the-256-generic-photo-faces-by-default-in.md).

**Work** — Build a high-resolution tier from licensed originals. Remove captured highlights and shadows, isolate hair and eyebrows, pad UV islands and verify mip colour. Mark insufficient inputs. 

**Start in** [photo_face_runtime.mjs](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/photo_face_runtime.mjs).

**Acceptance**

- [ ] At 1.5 m, eligible heads meet one usable source texel per output face pixel across central features. Document exceptions and compare under reversed light. No baked eye glints, repeated eyebrows or atlas bleed.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.
