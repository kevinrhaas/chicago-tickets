---
id: T-4292
title: People H06 — Keep multiple nearby faces sharp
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
claimed_by: run 12/19/2026, 7:51:39 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-20T01:51:40.118Z
decision: null
decision_answer: null
---

## H06 · Keep multiple nearby faces sharp

P0 · Rendering · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4287, T-4291. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — One shared detail page within 6 m. Typically 16 face tiles of 256 px on a 1024 px page. Multiple pages compete. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/renderers/web/js/photo-face-pages.js#L7-L41). Recheck current dev. Reuse [T-3767](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3767-enable-the-256-generic-photo-faces-by-default-in.md).

**Work** — Replace single-page turnover on capable devices with a byte-capped cache. Prioritize speakers, reserve transition space, prefetch, blend mip changes and deduplicate requests across libraries. A 1024² page commonly holds 16 tiles. Count resident, pending and transition bytes together. Keep existing single-page fallback tests.

**Start in** [photo-face-pages.js](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/renderers/web/js/photo-face-pages.js).

**Acceptance**

- [ ] Hold four identities from four pages at 1–5 m. After warmup all stay sharp through 20 nearest-person swaps with zero repeat uploads or blank frames. Test eviction, load failure, low-memory fallback and context restore.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

**Released 2026-12-15** (claim of run 12/15/2026, 9:54:21 AM CT): Apple M5 Max, Chromium 153, Metal on dev 6b51c2c1a9 with the local face patch. Four identities stayed sharp across 41 samples through 20 nearest-person swaps with zero blank bindings. Repeat uploads fell from 20 to zero. Four pages used 20,971,522 of 28,000,000 bytes. All four returned after context restoration and the fallback returned to one page. Evidence in People-Mac/faces/swaps.json and gallery.html. The images sample individual instants. Full-scene validation, review and integration remain open.

## H06 review · 2026-12-16

The earlier four-page prototype avoided repeat uploads across 20 nearest-person swaps. Merged photo-face-pages.js still sets residentPages to 1 and pageBytes to 5,600,000.

**Remaining work**

Integrate behind the independent H05 budget. Repeat the four-person scene, speaker priority, eviction, failure and context restoration checks. Keep one page on limited devices.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h06--t-4292) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)
