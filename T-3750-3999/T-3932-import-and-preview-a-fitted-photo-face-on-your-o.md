---
id: T-3932
title: Import and preview a fitted photo face on your own person across years
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-11-30
closed: 2026-12-01
pr: 2602
claimed_by: interactive-photo-template 11/30/2026, 11:22:27 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-01T14:14:58Z
claimed_run: null
claimed_at: 2026-12-01T05:22:28.298Z
decision: null
decision_answer: null
group: T-3931,T-3932,T-3933
---

Import and preview a fitted photo face on your own person across years.

**Acceptance:** In Settings → character creator → Face, a visitor imports a fitted .chicagoface.json package, previews the real 3D face from front/side/back, applies it to their avatar and restores library appearance. Verify hashes, decoded dimensions, finite morph ranges/body compatibility and capped per-tier memory before persistence/application. Store derived images in a bounded local vault and only the package ID in existing choice storage; disclose re-import on other devices. Invalid imports preserve the current person. All four years retain period outfits and the imported likeness through the shared fitting/skin renderer. Verify phone Light, desktop, tier switching, rebuild/reload, restore and stale texture cleanup. Raw image fitting requires the producer command; do not imply a hosted upload processor.


## Owner request

2026-11-30, interactive photo-matching thread: improve the reusable process from supplied or historical photos through a six-view template, fitting, mapping and actual-app review, then support the visitor and an unclaimed unnamed person. Prioritize a completed tested vertical slice and merge to dev by about midnight Chicago time. Subsequent eye/skin/head fidelity work follows this foundation.

## Done (2026-12-01, PR 2602, merged into dev as 9b82a1e7b)

Six-view photos become a `.chicagoface.json` file with `tools/photo_template.py --serve` (guide: docs/PHOTO-TEMPLATES.md). In the app it is imported under Settings › You › Edit your person › Face, previewed, applied with Use face and taken off with Remove. Preview face in town puts it on an unnamed adult for this visit only.

Before and after, on a real phone (Light): the stock face before import, the imported Sarah face after **Use face**, and stock again after **Remove**.

![Phone: stock face, imported face after Use, stock after Remove](https://github.com/kevinrhaas/chicago-evidence/blob/b6bc680be4515efab5dfdc2aacfd222c65d30edf/evidence/photo-template-T-3931-T-3933-2026-12-01/actual-app/qa/output-r5-phone-face/phone-contact.jpg?raw=true)

Not done here: profile depth from real side views, eye and lid fit, and hair projection are still approximate.
