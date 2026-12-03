---
id: T-3974
title: Wine Store clickable object catalog with concise descriptions
state: done
epic: META
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-03
closed: 2026-12-03
pr: 2643
claimed_by: codex 12/3/2026, 1:55:31 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-03T20:53:59Z
claimed_run: null
claimed_at: 2026-12-03T19:55:31.000Z
decision: null
decision_answer: null
---

Wine Store clickable object catalog with concise descriptions.

**Acceptance:** Add a package-owned object catalog for the Wine Store with stable identifiers, names, locations or bounds, and careful descriptions of roughly 50 words for the objects that can be identified from the scan. A visitor can select a cataloged object with mouse or touch and open its description without confusing nearby scan geometry; the same inspection path is reachable by keyboard and controller. The card clearly identifies the object, closes without moving the visitor, and makes no unsupported product, vintage or ownership claims. The catalog schema is part of the MatterPak import pipeline and uses the cleanup stage’s stable object identifiers; imports can seed candidates and descriptions, package overrides record reviewed corrections, and validation keeps geometry, interaction bounds and descriptions synchronized across regeneration. Published desktop and phone checks exercise at least the computer/register area, one chair, one table and the sign/easel, and package validation rejects missing identifiers, unusable bounds and empty descriptions.
