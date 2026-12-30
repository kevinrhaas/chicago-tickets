---
id: T-4813
title: iPhone Depart from 1893 for 1871 shows 1871 arrival but returns to Jackson Park in 1893
state: done
epic: RENDERING
requested_by: owner
seen: true
effort: M
legacy_id: null
parent: null
opened: 2026-12-29
closed: 2026-12-30
pr: 3502
claimed_by: run 12/29/2026, 11:05:51 PM CT
blocked_on: null
needs_bake: false
closed_at: 2026-12-30T09:06:45Z
claimed_run: null
claimed_at: 2026-12-30T05:05:52.242Z
decision: null
decision_answer: null
group: T-4813,T-4815,T-4816
---

## Environment

Chicago 4D on iPhone via iPhone Mirroring, build `dev@ce410a191`. Times are UTC. The tester selected **1871 The Great Fire** from **1893 Columbian Exposition** and ended up back in **1893**.

## Sequence observed

1. In 1893, end **Up the Ferris Wheel**, choose **Keep exploring**, then open **Time → Other years → The Great Fire**. The tester tapped **Depart** at about **22:59:27**.
2. By **22:59:30**, a page-stop banner appeared on the **1871** arrival screen. Loading continued. The tester tapped **Copy details** on the banner during arrival. There was no destination-changing input between Depart and the home panel.
3. Around **23:00:30**, the 1871 arrival was still in progress. By **23:00:37**, the home panel showed **“Jackson Park Fairgrounds · summer 1893”**. The banner remained visible.
4. The tester chose **Free roam**. The HUD and rail both showed **1893**, and the scene was the fairgrounds.

## Banner transcribed from the screen

The clipboard did not transfer through iPhone Mirroring. The tester read the following on screen.

> Page stopped 638.2 s into the visit. Just before: nav app=jaunts level=0 (270.0 s before); nav app=jaunts level=1 (12.5 s before); nav app=jaunts level=0 (11.5 s before); nav app=jump level=1 (0 ms before). Last read: 344 draws, 1.47M triangles, 149 textures (16 MB), 1256 geometries (279 MB), 115 programs, 430×874 at 1x.

The **638.2 s** refers to the previous visit. The banner was visible about **3 seconds after Depart**. The tester saw no separate reset of the 1871 loading screen. Planned navigation or a reload could explain the banner. Neither a crash nor an automatic retry was established. The cause of the wrong-year result and any connection to the banner are unknown.

T-4808 records page-stop banners with observed arrival restarts on other routes. This report tracks the destination mismatch.

## Subsequent attempt

On a separate Depart at about **23:00:58 UTC**, the tester saw the loading screen reset and ultimately reached **1871** by **23:03:45 UTC**. See [T-4808](T-4808-iphone-jump-from-1812-to-1835-river-settlement-s.md) for that attempt and its different banner. The successful repeat does not explain why the first attempt returned to 1893.

## Expected behavior and verification

After Depart for **1871 The Great Fire**, the home panel, Free roam HUD, rail and rendered scene should all agree on 1871. Repeat the same route on iPhone. Record the requested year, arrival screen, final destination and any banner or visible loading reset separately.

## Separate wrong-year arrival — Depart from 1871 for 1904 Prairie Avenue returned to 1871

On `dev@ce410a191` via iPhone Mirroring, the tester selected **Prairie Avenue** from **1871 After the fire** and confirmed **“Depart 1871 for 1904?”** around **23:05:14 UTC**. The tester saw no loading reset.

- By **23:05:16 UTC**, a banner reported **236.9 s** in the preceding visit. See [T-4808](T-4808-iphone-jump-from-1812-to-1835-river-settlement-s.md) for the navigation banner and last event.
- At **23:06:01 UTC**, the countdown had passed 1904 and showed **1902**. The loading screen read **“APPROACHING CHICAGO, 1871.”**
- By about **23:07:00 UTC**, roughly **106 seconds after Depart**, the home panel had loaded and the rail showed **1871**. The banner was still visible. Dismissing it was the tester’s first phone input after Depart.
- After dismissal the home panel read **“The Great Fire: Chicago, summer 1871”** and offered **Before the fire**, **The Great Fire** and **After the fire**.

The requested destination was **1904 Prairie Avenue**. The app returned to **1871**. The cause of the destination mismatch and any connection to the banner are unknown.
