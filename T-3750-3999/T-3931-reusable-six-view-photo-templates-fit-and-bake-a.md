---
id: T-3931
title: Reusable six-view photo templates fit and bake a portable face package
state: done
epic: META
requested_by: owner
seen: false
effort: M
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
claimed_at: 2026-12-01T05:22:28.297Z
decision: null
decision_answer: null
group: T-3931,T-3932,T-3933
---

Reusable six-view photo templates fit and bake a portable face package.

**Acceptance:** An operator can supply six original views or a labelled six-view sheet with six explicit crop rectangles, source rights and observed/reconstructed view lineage. One documented command uses the existing landmark fitting and likeness baking engine to produce a hash-verified portable head-shape/skin package with Full/Balanced/Light derivatives, without changing named historical records or the global kit. A dry run validates before writes. Export of an already reviewed named face is labelled as export. Verify real fit/bake and package export, metadata scaling, invalid sources/crops/hashes, and actual app import; do not call frontal-only fitting a profile fit. Raw photos remain local; generated unseen angles remain reconstructed.


## Owner request

2026-11-30, interactive photo-matching thread: improve the reusable process from supplied or historical photos through a six-view template, fitting, mapping and actual-app review, then support the visitor and an unclaimed unnamed person. Prioritize a completed tested vertical slice and merge to dev by about midnight Chicago time. Subsequent eye/skin/head fidelity work follows this foundation.

## Done (2026-12-01, PR 2602, merged into dev as 9b82a1e7b)

Six-view photos become a `.chicagoface.json` file with `tools/photo_template.py --serve` (guide: docs/PHOTO-TEMPLATES.md). In the app it is imported under Settings › You › Edit your person › Face, previewed, applied with Use face and taken off with Remove. Preview face in town puts it on an unnamed adult for this visit only.

Before and after, on a real phone (Light): the stock face before import, the imported Sarah face after **Use face**, and stock again after **Remove**.

![Phone: stock face, imported face after Use, stock after Remove](https://github.com/kevinrhaas/chicago-evidence/blob/b6bc680be4515efab5dfdc2aacfd222c65d30edf/evidence/photo-template-T-3931-T-3933-2026-12-01/actual-app/qa/output-r5-phone-face/phone-contact.jpg?raw=true)

Not done here: profile depth from real side views, eye and lid fit, and hair projection are still approximate.
