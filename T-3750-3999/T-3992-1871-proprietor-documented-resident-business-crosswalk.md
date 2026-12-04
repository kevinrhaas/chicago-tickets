---
id: T-3992
title: "1871 link historical business proprietors to documented people"
state: open
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: T-3803
opened: 2026-12-04
closed: null
pr: null
claimed_by: null
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: null
decision: null
decision_answer: null
---

Owner approved 2026-12-04, improvement #6. Own person/business identity research and crosswalk; T-3989 supplies stable firm IDs and T-3991 consumes links.

**Critical baseline audit:** current data/sidecars/1871/people.json reports 4,587 people, 1,144 households, zero documented residents, all identities reconstructed, zero with works_at or lives_at. Do not match real proprietors to generated names. data/residents_1871 is the source of the flattened index. Start from attested business directory individual entries and source-backed biographical/person records; firm surnames or initials alone do not establish personal identity or partnership.

**Acceptance**
- Re-read Edwards 1871 alphabetical and classified listings and corroborate with contemporary census, advertisements, biographies, or other registered primary sources when available. Prioritize a first cohort of 25 clearly documented proprietors from existing firms, including individual merchants and women where evidence supports identity. Ambiguous partners/initials remain unresolved; report researched, accepted and rejected units with evidence IDs and source locators. No quota-based fabrication.
- Create documented person records and source-backed role/firm links using existing residents/business schemas, with role (proprietor, partner, employee only if stated), date interval, confidence and note. Separate home from business address; don't assert scene-date presence, family relationship, employment or residence absent evidence. Do not silently replace reconstructed households or duplicate real persons.
- Render bidirectional business-to-person/person-to-business Inspect links via existing cards and People/Go-to; unknown homes remain unlocated. Expand cohort via reusable extraction/reconciliation scripts and conservative review.
- Validate source resolution, identity uniqueness, roles and dates, preservation of reconstructed population distinction, desktop/phone interactions and memory. Record exact linked counts and remaining gaps.
