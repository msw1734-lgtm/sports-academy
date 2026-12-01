# Sports Academy checkpoint

Updated November 30, 2026 (America/Chicago), during an actual development session. Started from current main `2fb43bc82b6e9756c3f57d8e1cbd79b774df29f1`, not the prototype 1.7 reference. No root AGENTS.md; README guidance applies. Keep existing GitHub Pages hosting and re-fetch current SHAs before writes.

## Current state

Basketball, football and baseball already have playable independent eight-game seasons, coaches, tactics/plans, recruits, continuing seasons and archives. Preserve chosen academy name/mascot, six themed regions (mountains, oceanside, desert, forest, plains, frozen north), campus and existing saves. Storage key/schema unchanged: `sports-academy-1-2-save`. Campus funds are shared: 50 per completed week plus 25 for a win. Football Trey Lawson and baseball Evan Brooks retain independent recruitment/enrollment and game-rating bonuses. Dedicated football/baseball facilities and additional prospects remain future development.

## This session: shared campus clarity and return navigation

- `d66f5b3b3ff876f79550bf75ad1f08c90e4a6c05`: labeled facility scope. Training Court and Recruiting Office affect basketball; Recovery Lodge adds postgame morale to all three sports, capped at 100. Clarified shared weekly funding and current football/baseball visit behavior. No balance or save changes.
- `aa228fdfd60dbbe5a2aa4260803d4e22e88e223a`: fixed the campus bottom return button sending football/baseball visitors into basketball. It now returns to the originating sport with an explicit label; basketball retains its season/review route. Origin is temporary view state, not a new save field.
- `fdeb0f56685940c6eade676706b4310e9d5d3bf1`: added campus navigation regression checks.

## Validation and limits

- **3,473 script checks passed**: football 1,566; baseball program 757; baseball engine 1,138; new campus navigation 12. Existing suites cover full season combinations, game outcomes, funding, legacy saves, import/reload/reset, archives and sport isolation. New checks cover both campus origins, plan preservation, shared purchase/funds, reload/import and basketball return.
- Normal preview UI, existing Coastal Otters academy: inspected all three facility descriptions; selected Make contact in baseball Year Two week 2; visited campus, bought Recovery Lodge level 1 for 100 (1250 to 1150 funds), returned to baseball and retained plan. Football coach-hiring entry also returned correctly. Reload retained lodge, funds, baseball plan and separate programs.
- Campus preview fit 320px and 430px iframe widths without horizontal page overflow (305/415 client and scroll widths). Screenshot checked narrow map/facility layout. Physical iPhone remains untested.
- No new sport is being declared playable this session. Full sport-opening UI seasons/reset/export validation was recorded in earlier checkpoints; this session reran script coverage and focused UI campus checks. Browser file-picker import remains unverified; script imports use a FileReader stub. Campus view/origin itself is not restored on reload, as before; saved sport progress and purchases persist.

## Published verification

GitHub Pages run `46557829954` succeeded for `fdeb0f56685940c6eade676706b4310e9d5d3bf1` (includes both source commits). Verified live URL: https://msw1734-lgtm.github.io/sports-academy/?v=aa228fdf . Normal live UI verified football campus return to saved Year Two week 1 result, baseball return to saved Year One week 2 result (4–2), Recovery Lodge scope and basketball return to Year Two week 7. Reload and switching retained existing identity/programs, recruiting decisions and 1725 funds. No live purchases or reset were needed; those focused purchase checks used preview.

## Next step / blockers

Add focused football/baseball facility depth only with explicit sport scope, affordable build/upgrade feedback and regression coverage for shared funds and independent sport bonuses. Keep existing basketball balance and saves intact. No actionable user question or access blocker. Football uses simplified possessions/overtime; baseball uses fixed hit-distance baserunning without steals/bunts/substitutions. Tied safety-limit baseball games resume saved RNG before funding/advancement.

## References / notification ledger

- Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football playable milestone **already notified November 29**: `7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Baseball playable milestone **already notified November 30**: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`.
- Baseball scorecard polish: `8bd4d097254c4cf9f24ea55287b447575536c352` and `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`.
- Baseball recruitment: `de18c8303af4fd07bfaff6f049eda5cdd80c1a83`, game ratings `6ab82217f63531463cf6eca2434ded342f03ced8`.

Do not repeat sport milestone alerts. Latest work is routine progress for the nightly report. No new sport or actionable problem occurred. Do not create/change schedules or claim uninterrupted work outside actual sessions. Deployment and live verification are recorded above.
