---
id: T-4305
title: People H19 — Audit likeness provenance before rollout
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-15
closed: 2026-12-20
pr: 3098
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: 2026-12-20T19:20:57Z
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

## H19 · Audit likeness provenance before rollout

P1 · Research · 4D Chicago people audit, 2026-12-15. [Programme and handoffs](../PEOPLE-REALISM.md)

**Prerequisites** — T-4288. Check dependencies before taking integration work. Independent fixtures and evidence may proceed early.

**Baseline** — The rollout fixture assigns 50 distinct generic faces to 1,046 generic people from a catalogue of 320. Measure local repetition in scenes. [Audit source](https://github.com/kevinrhaas/chicago/blob/8e370de44b51ba29fb023e813c80a7728e2da08c/chicago/4d/tools/test_photo_face_rollout.mjs#L41-L62). Recheck current dev. Reuse [T-3861](https://github.com/kevinrhaas/chicago-tickets/blob/main/T-3750-3999/T-3861-photographic-people-person-by-year-coverage-and-.md).

**Work** — Link each high-detail face to permitted sources, scene age and provenance. Preserve own portraits, labelled substitutes, fictional variety and visitor choices. Review period and community records with appropriate expertise. Use the current T-3861 person-by-year coverage tooling. Preserve approved historical fits, stand-in labels and visitor overrides.

**Start in** [photo_people.html](https://github.com/kevinrhaas/chicago/blob/dev/chicago/4d/tools/photo_people.html).

**Acceptance**

- [ ] Every upgraded record resolves to approved rights and a label. Zero adult references assigned to children, personal overrides lost or inferred features presented as verified. Check each era and catalogue.
- [ ] Attach reproducible evidence with build, route or fixture, settings, results and limitations. For visual changes include matched before and after views in motion. Keep lower tiers and existing identities intact.

## H19 review · 2026-12-16

H19 reuses PR [#2478](https://github.com/kevinrhaas/chicago/pull/2478)’s year audit and [#2602](https://github.com/kevinrhaas/chicago/pull/2602)’s visitor protections. All 411 catalogue rows have labels and texture-source records marked cleared. The 29 mapped records comprise 20 own portraits, four owner references and five stand-ins. George A. McKinlock and Henry H. Walker lack attested scene ages.

**Remaining work**

After H02, review both age flags and preserve explicit uncertainty. Confirm rights and labelling per upgrade with appropriate period and community review. Retain child exclusions and personal overrides across eras. Metadata checks alone cannot grant clearance.

[Evidence and tests](https://github.com/kevinrhaas/chicago-evidence/blob/c87c0c31f6daeacd92b8a115425b0f486f95d544/evidence/people-8c-2026-12-16/README.md#h19--t-4305) · [Shared checks](../PEOPLE-REALISM.md#shared-checks)

## H19 progress · 2026-12-20

PR [#3098](https://github.com/kevinrhaas/chicago/pull/3098) merged into dev (3c036fc4). `node tools/audit_likeness_provenance.mjs --check` is now gated in check.sh and passes on dev: 411 catalogue faces and 29 mapped people resolve to permitted sources and labels; across 8,705 people in four years no adult face reaches a child; no fitted or skinned face is replaced; protected 1904 people and visitor picks keep their refusals. Open items are declared in `data/humans/variation/likeness_provenance_register.json` and the check fails if they change silently:

- McKinlock and Walker scene ages remain unattested (held for H02, T-4288).
- 25 texture-rights confirmations (20 own portraits, 5 stand-ins) need a person to confirm; source records permit geometry only.
- `clearance_granted` stays false. Period and community review per upgrade is human work.

Acceptance stays open: the gate covers metadata only, and the evidence report is not yet stored in chicago-evidence. Claim released.

**Released 2026-12-20** (claim of run 12/20/2026, 7:08:28 AM CT): H19 provenance gate merged in #3098; rights confirmations, H02 ages and community review remain human work
