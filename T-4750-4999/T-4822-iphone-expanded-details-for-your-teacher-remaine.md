---
id: T-4822
title: iPhone — expanded Details for your teacher remained unreadable on the stalled 1835 arrival
state: claimed
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: null
pr: null
claimed_by: run 12/29/2026, 6:42:00 PM CT
blocked_on: null
needs_bake: false
closed_at: null
claimed_run: null
claimed_at: 2026-12-30T00:42:01.357Z
decision: null
decision_answer: null
group: T-4809,T-4810,T-4814,T-4821,T-4822
---

## User observation

On iPhone via iPhone Mirroring, in the session reported on `dev@c7f27bfcc`, the tester chose **1835 River Settlement** and pressed **Play Here** around **00:32:20.7 UTC**. The destination showed **1835**. By **00:32:22.9 UTC**, the screen showed **“2026 JUMP STALLED”** before a scene rendered.

On that stalled screen, the triangle beside **“Details for your teacher”** indicated that the section was expanded. The tester tried scrolling and pressing **Tab**. The diagnostic text remained unreadable in the mirrored view. The underlying error was not captured.

## Scope and related observation

[T-4821](T-4821-iphone-1933-1812-and-1871-show-2026-jump-stalled.md) tracks the arrival stalls, including this 1835 attempt. It also records a separate 1904 screen where the disclosure appeared expanded and a scroll and margin swipe selected text without revealing the details. Tab was reported for the 1835 sample.

This report concerns access to the diagnostic while the stalled screen is still present. The observation does not establish whether text was present off screen, how the layout behaved, where focus was, or how scrolling and keyboard input were delivered through Mirroring. Neither the reason the text was unreadable nor the cause of the arrival stalls is known.

## Verification

On an iPhone stalled arrival, expand **Details for your teacher** and check whether the full diagnostic can be read without retrying or leaving the screen. Compare the phone display directly with the mirrored view. Check scrolling and keyboard focus separately, including with a long error message.
