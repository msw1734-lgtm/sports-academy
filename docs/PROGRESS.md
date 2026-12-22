# Sports Academy checkpoint

## December 21, 2026 · Academy Times

Game commit `d7601ae3ccb98986207e9e6a7e9c587204f00e30` from `8228393710364530a537994bdc1486f532ef5bb1`. GitHub Pages run 50978382374 succeeded. Live browser opened Year 2 Week 7 and expanded Academy Times with all three sports and Hall of Fame. No new sport release.

- Editions, rivalries, scoring records, campus/recruiting news and Hall of Fame derive from existing saved results and events. No save schema or scoring changes. Basketball dramatizes margin and leader, football uses drive logs and baseball uses inning events. No animated replays or championship playoff system.
- Local Chromium UI ran fresh founding, hiring, lodge, basketball, recruiting, football and baseball through eight games each into year two across tests. Existing test save produced an 80–77 Isaiah buzzer-beater against Crownspire with Conserve Energy in week two. Archive survived reload, export/reset/import. Three-sport re-export matched JSON. Invalid import left progress intact. Checked widths 320, 390, 420 and 1100. No new physical iPhone test. Prior owner confirmation covers Home Screen save transfer only.
- Next check long-running archive navigation and physical iPhone presentation. Keep existing hosting, saves and schedules. Prior notes below are historical.

## Earlier checkpoint


Updated December 1, 2026 (America/Chicago), during an actual development session. Latest campus session started from main `16ae59ec3478d2c8e2fe9b02d9d0a50ab6a66dae`, source blob `15824646c7e8df644d45c729a0c8bf18ab52f97d`. User explicitly prioritized preparing a polished presentation demo after the roster work. No root AGENTS.md; README guidance applies. Re-fetch SHAs before writes, preserve concurrent work and existing GitHub Pages hosting.

## Current state

Basketball, football and baseball retain independent playable eight-game programs, coaches, recruiting, tactics/plans, continuing seasons, histories and roster summaries. Preserve academy names/mascots, six themed regions (mountains, oceanside, desert, forest, plains, frozen north), campus/funds/facilities and existing saves. Storage key/schema unchanged: `sports-academy-1-2-save`. Additional prospects, individual player ratings and substitutions remain future development. No new sport milestone declared.

## Presentation demo pass 2 — campus

- `7510cc4e8b4ba8407dd97cc12eff13b2b557c886`: selected facility controls now precede scenery/map; selecting a map tile focuses those controls. Tiles show sport scope and build/upgrade costs. Affordable purchases preview remaining funds. Football, baseball and basketball practice tiles have distinct field/diamond/court landmarks. Gameplay, costs and save schema unchanged.
- `39b8766e4f5ef8a6c740ed306bb2be0f154cda92`: 94 campus presentation checks for every facility through max level, affordability, exact deductions and non-mutating rendering. Existing campus navigation (12) and sport facilities (154) passed, including coach stacking, caps, weekly guards, sport isolation, reload/import and program resets.
- `aa5fd68617719cfd7fe63eb7ae6be9ead52d5e68`: walkthrough now rehearses campus selection, purchase, remaining funds and insufficient funds. Removed unmeasured five-minute label.
- Fresh preview UI: founded Coastal Demo Academy/Climbers in Oceanside with Mara Bennett. Built Recovery Lodge for 100; confirmed 100 remaining, disabled 150 upgrade and 50 shortage. Reload retained purchase. Built Football Practice Field with remaining 100, confirmed zero balance and shortage. Opened both sport programs through campus plots and verified return-to-football/baseball paths. No live save reset or purchase performed.
- Phone-width preview: selected detail received focus and scrolled above the map; controls/text fit 320 and 430 iframe widths (client/scroll 305/305 and 415/415). Screenshots inspected costs, sport landmarks and focused detail. These are browser previews, not physical iPhone tests.
- Additional regression: founding (9), roster summaries (17), football (1,566) and baseball program (757) passed this session. Total 2,609 checks across seven suites. Import in those suites uses a FileReader stub; browser picker import remains unverified. No new full-season UI playthrough this session.
- Pages run `46789036686` for `aa5fd68617719cfd7fe63eb7ae6be9ead52d5e68` completed build/deploy/report jobs successfully. Verified public URL https://msw1734-lgtm.github.io/sports-academy/?v=7510cc4e . Live UI showed new selected-details-first layout and 1550 balance preview from 1700 funds, selected Baseball Training Center, then returned to unchanged basketball Year Two week 7 Academy Times. Existing live QA save preserved.

## Presentation demo pass 1

- `e61cafac8b2ea1723ae1ca7896599d8fe4b00758`: refreshed opening with summit/sapling illustration, academy-growth goal, three playable sport labels and founding path. Replaced obsolete football-specific page title/prototype header with Sports Academy branding. Added optional How to play guide available from intro, founding and existing game screens, explaining weekly decisions, funding, sport switching, recruitment timing, continuing seasons and browser saves.
- `b24eb5a0f464dc7091d9f1bf1627eef1d322a04c`: founding Back navigation preserves typed identity before leaving the naming step; selected homeland/coach/philosophy remain. Guarded founding Next/Back against calls outside the four-step setup so stale controls cannot reopen/reset a started season.
- `821ae342ebbc0981d61443bec58dacee07e89634`: nine founding navigation/edit/escaping/reload/guard checks.
- `e61ecdd38cf261f65907f2f797b2744310fcf2d8`: docs/DEMO.md presentation route, backup guidance and remaining readiness checks. This is the first demo-polish pass, not a commercial-release declaration or a fully tested presentation package.

## Validation and limits

- `c90c080b836b09c724e38f93631a206c23018ccf`: follow-up phone inspection tightened illustration height using its natural aspect ratio (231×69px at 320px frame), bringing the founding action closer.
- This session: 2,349 script checks passed (football 1,566; baseball program 757; roster summary 17; founding flow 9). Covers full sport seasons, legacy saves, switching/import/reload/reset plus new identity preservation, escaped input, coach carryover, boundary guards and guide non-mutation. Remaining existing suites were not repeated for these opening-only changes.
- Preview UI: existing three-sport Coastal Otters academy opened unchanged with the guide. Exported its actual JSON before resetting agent-owned QA progress. Fresh opening illustration and Found Your Academy entry verified. Chose Mountains; entered Demo Climbers Academy/Owls; Back to homeland and forward retained typed details. Selected Mara Bennett; Back from philosophy retained coach. Chose Team Culture, opened campus, continued basketball and played first game (73–59 win). Reload retained academy identity, coach, region and result. This reset was confined to preview QA storage, not Michael’s phone/live academy.
- Actual pre-reset exported academy restored byte-equivalent state through the real import handler in the script harness (FileReader stub). Browser file-picker import remains unverified.
- Optional guide opened from existing and fresh game screens; expanded guide fit 320/430px iframe widths without horizontal overflow (305/415 client/scroll). Desktop screenshot checked summit/sapling opening. Also exported the new demo academy, reset preview QA again and checked the fresh opening at 320/430px; its text/illustration fit without overflow. Physical iPhone and home-screen behavior remain unverified. Do not call a physical device tested from iframe evidence.

## Published verification

Core opening/guide/founding changes: Pages run `46768117650` succeeded for `e61ecdd38cf261f65907f2f797b2744310fcf2d8`. Verified live URL: https://msw1734-lgtm.github.io/sports-academy/?v=b24eb5a0 . Live UI opened How to play, switched to football, reloaded and returned to unchanged basketball YearTwo week7. Source DOM also confirmed foundingBack is served. Fresh founding and reset checks were preview UI checks; live QA academy was preserved. Final spacing deployment: Pages run `46768459699` completed build/deploy/report jobs successfully for `c90c080b836b09c724e38f93631a206c23018ccf`; live refresh confirmed natural-aspect illustration code is served..

## Next step / blockers

Continue presentation priority: rehearse the complete docs/DEMO.md route from fresh and saved academies, then obtain physical iPhone export/import/home-screen validation before calling the demo presentation-ready. Campus navigation pass is complete; do not treat this as demo-ready notification. User-facing estimate was 3–5 focused sessions, not a delivery promise; opening/guide/setup and campus presentation passes are complete. No actionable access blocker. Michael explicitly requested a notification when the polished presentation demo is ready. Existing development task prompt was updated to prioritize the presentation and notify once readiness is verified; its schedule was unchanged, and no extra task was created. Demo-ready notification remains pending. Keep nightly reporting in place.

## References / notification ledger

- Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football playable milestone **already notified November 29**: `7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Baseball playable milestone **already notified November 30**: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`.
- Baseball scorecard polish: `8bd4d097254c4cf9f24ea55287b447575536c352` and `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`.
- Baseball recruitment: `de18c8303af4fd07bfaff6f049eda5cdd80c1a83`, game ratings `6ab82217f63531463cf6eca2434ded342f03ced8`.

Do not repeat sport milestone alerts. Latest work is routine progress for the nightly report. No new sport or actionable problem occurred. Do not create/change schedules or claim uninterrupted work outside actual sessions. Deployment and live verification are recorded above.
