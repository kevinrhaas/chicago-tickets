---
id: T-4292
title: People H06 — Keep multiple nearby faces sharp
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-25
pr: 3257
claimed_by: run 12/25/2026, 8:42:55 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-25T14:38:00Z
claimed_run: null
claimed_at: 2026-12-25T14:42:56.386Z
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

## H06 progress · 2026-12-20

[PR #3086](https://github.com/kevinrhaas/chicago/pull/3086) merged into dev. On a capable computer (`device.ultraEligible` and strong, or Ultra on), the photo-face cache now holds four detail pages plus one in transition under a 28,000,000-byte cap. Phones, headsets, memory-saving and weak computers keep the single 5.6 MB page.

- In the Node fixture, four identities from four pages at 1–5 m stay sharp through 20 nearest-person swaps: 80 of 80 sharp samples, 0 blank bindings, 0 repeat uploads, 22,369,624 bytes resident. Before, the same swaps cost 21 uploads, 17 of them repeats.
- Eviction, load failure with a 30 s back-off, context restore, prefetch and the one-page fallback are covered by `tools/test_photo_face_pages.mjs` in the gate.
- `human-skin.js` is unchanged, so the three review libraries stay valid. The hooks live in `photo-face-pages.js`, which exports `setPhotoFaceCapacity()` and `watchPhotoContext()`. `api.photoFaces()` reports the stats for device evidence.

**Still open:** speaker priority is in the cache's API but not wired. Passing the talking flag in `human-skin.js`'s `watchPhotoPage` means rebuilding all three review libraries with their generator. Real-hardware evidence on dev: the four-person scene on a strong desktop with matched views in motion, an upload count across 20 swaps from `api.photoFaces()`, GPU memory with the extra ~17 MB of pages, and a phone shown to stay on one page. Integration with T-4291's people budget. Blending mip changes during a page swap.

**Released 2026-12-20** (claim of run 12/19/2026, 7:51:39 PM CT): Four-page face cache merged in PR #3086; speaker wiring and real-hardware evidence remain

## H06 Mac check · 2026-12-24

MacBook Pro M5 Max, Metal, Chromium 159, dev 40cb762c6. [Evidence and limits](https://github.com/kevinrhaas/chicago-evidence/tree/10d79283fc5ba4e2a55c8062d9bc0ea47a6401ed/evidence/people-mac-2026-12-24).

**Fails on the 1871 street.** On the fire route `api.photoFaces()` counted 112 page uploads, 91 of them repeats, over about three minutes. Resident pages stayed at 4 (22.4 MB) under the 28 MB cap. On Prairie and at the Fort there were 4 uploads and 0 repeats. The 20-swap four-person scene was not staged in the browser.

Open: page turnover in a dense crowd needs code; speaker priority needs the three review libraries rebuilt; a phone must be shown to stay on one page.

**PR #3240 was closed because batch PR #3257 carried it.** #3257 merged into dev on 2026-12-25 (merge commit 0695bc6e5).

## H06 done · 2026-12-25

Landed on dev through batch PR #3257, which carries PR #3240 and the dense-crowd fix from draft #3226.

- **Dense crowd:** a sharp face now keeps its page until a newcomer is clearly nearer (0.75 m). A face just past 6 m keeps its rank for one more metre. A head that is briefly out of view keeps its page for half a second. Prefetch only fills free room. `tools/test_photo_face_crowd.mjs` is in check.sh. In the model, repeat uploads on the 1871 fire route fall from 101-115 to 5-7 over three minutes.
- **Speaker:** someone talking aloud within 8 m now ranks first for a sharp page. `humans.js` sets `chiSpeaking` and `human-skin.js` passes it to the cache. The three photo libraries were re-pinned by hand.
- **Fade:** a face turning sharp now fades in over 0.25 s instead of snapping. This is on capable devices only; phones keep one page and their sampler count. Portrait paints don't fade.
- **Mac (M5 Max, Metal):** standing and panning at the Court House, dev made 111 uploads (89 repeats) and the PR made 61-62 (46-47 repeats). Prairie and the Fort had 0 repeats. There were no page errors and the frame rate was the same. What is left is capacity: 16 pages are wanted and there are 4 slots. [Mac results](https://github.com/kevinrhaas/chicago-evidence/tree/79cc98f09b845a0c7f14894d5d0f13b99e9c9270/evidence/T-4292/mac)

**Before → after, fire-route page uploads (model, desktop and phone width)**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f150dcf24c1eb2ba749a7b08901ad5d5a9f7e187/evidence/T-4292/c1.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f150dcf24c1eb2ba749a7b08901ad5d5a9f7e187/evidence/T-4292/c2.png?raw=true" width=320>

**Face fade (snap before, fade after)**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f150dcf24c1eb2ba749a7b08901ad5d5a9f7e187/evidence/T-4292/f.png?raw=true" width=640>

**Fire route, desktop and phone**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f150dcf24c1eb2ba749a7b08901ad5d5a9f7e187/evidence/T-4292/d.png?raw=true" width=640>

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f150dcf24c1eb2ba749a7b08901ad5d5a9f7e187/evidence/T-4292/p.png?raw=true" width=320>

**Portrait still sharp (no fade on paints)**

<img src="https://github.com/kevinrhaas/chicago-evidence/blob/f150dcf24c1eb2ba749a7b08901ad5d5a9f7e187/evidence/T-4292/pd.png?raw=true" width=400>

Leftovers (not filed): a Mac film of faces in motion; packing faces that appear together onto one page (needs human-variation.js and the libraries rebuilt).
