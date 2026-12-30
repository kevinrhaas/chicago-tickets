---
id: T-4819
title: 1933 Settings on iPhone — Proofread / Rewrite menu stayed over the scene after a Navigator header drag
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: S
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3503
claimed_by: run 12/29/2026, 11:42:19 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T09:06:45Z
claimed_run: null
claimed_at: 2026-12-30T05:42:20.614Z
decision: null
decision_answer: null
group: T-4808,T-4818,T-4819,T-4820
---

## User observation

One sample in **1933 → Settings** on iPhone via **iPhone Mirroring**. Times are approximate and in UTC.

1. Around **23:38:00**, the tester dragged upward from the Navigator header near the date to expand the sheet.
2. The sheet expanded. Some header text appeared selected, and a floating iOS-style **“Proofread / Rewrite”** menu appeared over the scene.
3. The tester tapped blank sky, switched to **Light** and back to **Dark**, opened **Show**, closed and reopened the rail, then tapped grass. The menu remained over the scene throughout those actions.
4. The menu was still visible around **23:38:26**, about **26 seconds after the drag**.

## Limits

The exact selection target was not verified. This single mirrored observation does not establish whether the app, iOS or iPhone Mirroring was responsible. The time of eventual dismissal is unknown.

## Expected behavior and verification

Dragging the Navigator header to expand the sheet should leave the scene and controls clear of unintended text-selection menus. Repeat the sequence on iPhone, comparing the phone display directly with the mirrored view. Check what, if anything, becomes selected near the date and whether the menu remains after tapping outside the sheet or reopening the rail.

## 1933 Three Towers — Proofread / Rewrite persisted after closing an inspector

Later in the same **Goal 3** sequence, after the blue tint had cleared (see [T-4816](T-4816-1933-confidence-on-iphone-by-grade-stayed-visibl.md)), the tester tapped the scene and an inspector opened. The tester attempted to drag across the inspector header. Text appeared selected and the **Proofread / Rewrite** menu appeared. The menu remained visible after the tester closed the inspector and pressed **Escape**.

This observation involved the inspector header, separate from the earlier Navigator header in Settings. Exact timing, selection and hit targets, input delivery and rendering remain uncertain through iPhone Mirroring. The cause of the persistent menu is unknown.
