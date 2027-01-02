---
id: T-4738
title: People H26 follow-up: Matrix4.fromArray error in the brougham passenger shot's log
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-28
closed: 2027-01-01
pr: 3551
claimed_by: run 1/1/2027, 7:24:46 AM CT
blocked_on: null
needs_bake: false
closed_at: 2027-01-02T00:34:23Z
claimed_run: null
claimed_at: 2027-01-01T13:24:46.791Z
decision: null
decision_answer: null
---

People H26 follow-up: Matrix4.fromArray error in the brougham passenger shot's log.

Split out of T-4311 (owner, 2026-12-28: "move leftover faults to new tickets so finished work can close").

Round 13 review (run 52230681633, recheck 52249944322) logged a Matrix4.fromArray error in the passenger shot; frames were still drawn.
Not yet looked at; the round 13 note asks for it.

**Acceptance:** the riders/glessner-brougham-passenger-* shots run with no console errors, and the cause is named.
