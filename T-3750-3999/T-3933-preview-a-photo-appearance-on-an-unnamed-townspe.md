---
id: T-3933
title: Preview a photo appearance on an unnamed townsperson without replacing historical identities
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

Preview a photo appearance on an unnamed townsperson without replacing historical identities.

**Acceptance:** A visitor may locally preview their imported fitted appearance on an exact eligible unnamed townsperson and restore it. Recheck anonymous identity, scene and absence of owner metadata before applying; refuse named historical people, occupied targets and incompatible bodies. Preserve the historical record, clothes, movement, identity and other people. Label the overlay as a preview on this device, not a shared claim. Verify real actor geometry/skin replacement and restore in app, reload binding and refusal paths; shared cross-device ownership remains future work until its separate server rules exist.


## Owner request

2026-11-30, interactive photo-matching thread: improve the reusable process from supplied or historical photos through a six-view template, fitting, mapping and actual-app review, then support the visitor and an unclaimed unnamed person. Prioritize a completed tested vertical slice and merge to dev by about midnight Chicago time. Subsequent eye/skin/head fidelity work follows this foundation.

## Done (2026-12-01, PR 2602, merged into dev as 9b82a1e7b)

Six-view photos become a `.chicagoface.json` file with `tools/photo_template.py --serve` (guide: docs/PHOTO-TEMPLATES.md). In the app it is imported under Settings › You › Edit your person › Face, previewed, applied with Use face and taken off with Remove. Preview face in town puts it on an unnamed adult for this visit only.

Before and after, on a real phone (Light): the stock face before import, the imported Sarah face after **Use face**, and stock again after **Remove**.

![Phone: stock face, imported face after Use, stock after Remove](https://github.com/kevinrhaas/chicago-evidence/blob/b6bc680be4515efab5dfdc2aacfd222c65d30edf/evidence/photo-template-T-3931-T-3933-2026-12-01/actual-app/qa/output-r5-phone-face/phone-contact.jpg?raw=true)

Not done here: profile depth from real side views, eye and lid fit, and hair projection are still approximate.
