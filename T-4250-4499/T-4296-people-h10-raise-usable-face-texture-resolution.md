---
id: T-4296
title: People H10 — Raise usable face texture resolution
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: null
pr: null
claimed_by: run 12/24/2026, 12:35:37 PM CT
blocked_on: null
needs_bake: true
closed_at: null
claimed_run: null
claimed_at: 2026-12-24T18:35:39.310Z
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

## H10 review · 2026-12-16

H10 inherits PRs [#2355](https://github.com/kevinrhaas/chicago/pull/2355) and [#2371](https://github.com/kevinrhaas/chicago/pull/2371). All three runtime catalogues still use 256 px tiles with 8 px padding. photo-face-pages.js admits one nearby 1024 px page within 6 m. The Mac settings experiment was separate.

**Remaining work**

After H06 and H08, qualify licensed originals, isolate hair and brows, and measure usable source texels per output pixel at 1.5 m. Require at least 1 across central features or document exceptions. Reverse light and inspect mips, bleed, repeated brows and baked glints.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h10--t-4296) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H10 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

Not run here.

Open: needs the high-resolution face work (code and assets).
