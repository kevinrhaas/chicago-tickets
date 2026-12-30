---
id: T-4822
title: iPhone — expanded Details for your teacher remained unreadable on the stalled 1835 arrival
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3500
claimed_by: run 12/29/2026, 9:42:07 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T08:17:45Z
claimed_run: null
claimed_at: 2026-12-30T03:42:18.132Z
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

## Local browser comparison — iPhone verification still needed

In Chrome for Testing with a 430 × 874 touch viewport, a local test deliberately prevented WebGL context creation to exercise the 1835 failure screen. This generated a known example error. The error on the tester’s phone was never read. This setup says nothing about why the arrivals in T-4821 stalled.

- On unchanged `c7f27bfcc`, tapping **Details for your teacher** expanded the diagnostic to approximately y=865–935 in an 874 px viewport. The centre of the message was outside the visible area.
- With the local layout change, the 1835 message occupied approximately y=615–685. **Try again** and **Back to the Observatory** remained accessible. A short simulated diagnostic also fit in the 1812, 1871, 1904 and 1933 examples at tested phone sizes down to 320 × 568.
- With a long synthetic 1835 error at 430 × 874 and 320 × 568, Tab reached the summary and Enter expanded it. Page Down reached the end of the text. After returning to the top, simulated touch swipes independently reached the end. Neither width overflowed horizontally.

The browser check supports a layout change. Phone layout, focus, gesture delivery and the role of Mirroring remain unverified. Retest on iPhone with both short and long diagnostics before treating this as resolved.

## Text recovered outside the app

On the 1835 stall on dev@c7f27bfcc the tester selected the page and pasted locally into an unsaved TextEdit document. The shader precision diagnostic is recorded in T-4821. This recovered the text without establishing why it was unreadable on screen. Verify that expanded Details can be read directly on iPhone and that the retry and return actions remain accessible.
