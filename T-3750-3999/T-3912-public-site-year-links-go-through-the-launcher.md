---
id: T-3912
title: Public site year links go through the launcher
state: done
epic: META
requested_by: owner
seen: false
effort: S
legacy_id: null
parent: null
opened: 2026-11-30
closed: 2026-11-30
pr: 2552
claimed_by: run 11/30/2026, 11:33:28 AM CT
blocked_on: null
needs_bake: false
closed_at: 2026-11-30T18:17:46Z
claimed_run: null
claimed_at: 2026-11-30T17:33:29.272Z
decision: null
decision_answer: null
---

Kevin 2026-11-30: "instead of people being able to open directly to a year, i want all those links to flow through the temporal portal and they go to that launch screen, the links to year might work, but i dont want them on the main home page, everyone should go through the launcher".

**Acceptance:**
- No page of the public site (`site/`) links a visitor straight into a year (`4d/1812/` etc.); every year tile, "Go to <year>" button and inline year link goes to the launch page `/4d/` instead.
- The year the visitor picked on the site is kept: `/4d/#1904` opens the launch page with 1904 chosen (hero words, still, its Play here / cloud ways in open), nothing launched; the hash is dropped from the address so a reload opens on no year.
- The year URLs themselves keep working. The Technicians "Links" reference (which documents the URL scheme with Try examples) stays as it is.
- Desktop 1280x800 and phone 390x780 checked; before/after pictures on the PR.
