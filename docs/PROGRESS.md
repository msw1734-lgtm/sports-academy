# Sports Academy checkpoint

Updated December 1, 2026 (America/Chicago), during an actual development session. Started from main `b4e9a50165bc38d328639cc4b43f4f463287c3f4`, source blob `de2380e115761c209c522c6e347bd9fed61bd414`. User explicitly prioritized preparing a polished presentation demo after the roster work. No root AGENTS.md; README guidance applies. Re-fetch SHAs before writes, preserve concurrent work and existing GitHub Pages hosting.

## Current state

Basketball, football and baseball retain independent playable eight-game programs, coaches, recruiting, tactics/plans, continuing seasons, histories and roster summaries. Preserve academy names/mascots, six themed regions (mountains, oceanside, desert, forest, plains, frozen north), campus/funds/facilities and existing saves. Storage key/schema unchanged: `sports-academy-1-2-save`. Additional prospects, individual player ratings and substitutions remain future development. No new sport milestone declared.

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

Continue presentation priority: improve campus navigation/visual polish, rehearse docs/DEMO.md on a phone, and validate physical iPhone export/import/home-screen behavior before calling the demo presentation-ready. User-facing estimate was 3–5 focused sessions, not a delivery promise; this was the first opening/guide/setup pass. No actionable access blocker. Michael explicitly requested a notification when the polished presentation demo is ready. Existing development task prompt was updated to prioritize the presentation and notify once readiness is verified; its schedule was unchanged, and no extra task was created. Demo-ready notification remains pending. Keep nightly reporting in place.

## References / notification ledger

- Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football playable milestone **already notified November 29**: `7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Baseball playable milestone **already notified November 30**: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`.
- Baseball scorecard polish: `8bd4d097254c4cf9f24ea55287b447575536c352` and `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`.
- Baseball recruitment: `de18c8303af4fd07bfaff6f049eda5cdd80c1a83`, game ratings `6ab82217f63531463cf6eca2434ded342f03ced8`.

Do not repeat sport milestone alerts. Latest work is routine progress for the nightly report. No new sport or actionable problem occurred. Do not create/change schedules or claim uninterrupted work outside actual sessions. Deployment and live verification are recorded above.
