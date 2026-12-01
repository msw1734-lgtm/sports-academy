# Sports Academy checkpoint

Updated December 1, 2026 (America/Chicago), during an actual development session. Started from fresh main following `8472ede6e7eb77af439bb68f17eb3b5f5632f54b`; verified source blob `f958f1adf2f7e80ccf058064888a10c4a23ce52f` before edits and re-fetched SHAs before every write. No root AGENTS.md; README guidance applies. Keep existing GitHub Pages hosting.

## Current state

Basketball, football and baseball remain playable independent eight-game programs, including coach hiring, recruiting, tactics/plans, continuing years, histories and saved progress. Preserve academy names/mascots, six regions (mountains, oceanside, desert, forest, plains, frozen north), basketball systems and shared campus funds. Storage key/schema unchanged: `sports-academy-1-2-save`. Dedicated sport training facilities were published in `57218b9603f7abd7e4200d6e992536bef099e9d7`; old saves default absent facility keys to zero. Football Trey Lawson and baseball Evan Brooks retain separate enrollment/recruitment bonuses. Additional prospects remain future development.

## This session: practice previews, then accurate history

- `5b98bf3d9f6c4f29fedd0d0720d53bace1ef9590`: football/baseball drill buttons preview current → resulting skill, actual capped development, base/coach/facility breakdown and condition/morale costs. Recovery shows actual capped gains. Preview and execution share the same nominal training calculation; one-focus-per-week guards and balance unchanged.
- `a8eacb51670d8c0fda173684baae9aaa038b278d`: preview/action boundary regression tests.
- `1f7d13fe1c95bebed4e131477aa6df9a1ddcddb3`: followed through with exact practice history gains/costs instead of nominal/up-to amounts. Recovery histories also record actual capped gains. Existing historical entries remain untouched.
- `52dbb5da480aba4a88e626f25506d0c430fc9a67`: extended checks to match history to the preview and resulting state.

## Validation and limits

- **3,951 checks passed**: football 1,566; baseball program 757; engine 1,138; campus navigation 12; sport facilities 154; practice previews/history 324. New coverage spans both sports, all coaches, facility levels 0–3, skills/condition/morale at 0/98/100, weekly guard and preview non-mutation. Existing suites cover complete seasons, legacy saves, import/reload/reset, funding and sport isolation.
- Preview UI in existing Coastal Otters/Oceanside academy: football week 2 Rushing preview 65 → 72 (+7, base4/coach2/field1), click yielded 72 and survived reload. Baseball week 4 Batting preview 71 → 78 (+7), phone button click yielded 78. Later normal game/advance choices verified recovery history +10/+3 and Passing history +5 with condition -2/morale -1.
- Baseball practice buttons fit 320/430px phone iframe widths without page overflow (305/415 client/scroll). Screenshot verified readable text, wrapped cards and visible keyboard focus. Physical iPhone remains untested.
- Full UI season/reset/export-import cycles were not repeated for these feedback-only changes. Existing script suites reran those regressions; browser file-picker import remains unverified (FileReader stub used by harness). No new sport milestone declared or duplicate notification sent.

## Published verification

GitHub Pages run `46624349660` succeeded for `52dbb5da480aba4a88e626f25506d0c430fc9a67`, including both source changes. Verified live URL: https://msw1734-lgtm.github.io/sports-academy/?v=1f7d13fe . Normal live UI in the agent QA Climbers/Mountains academy: completed saved football game/advanced to week 3; defense preview 95 → 100 (+5 capped, nominal7), click yielded 100 after reload and history recorded +5. Baseball saved game/advance to week 4 then batting preview 71 → 78 matched +7 history. Switching back retained basketball Year Two week 7, Mara Bennett, chosen identity and region. New capped previews/history are live UI verified; full UI season/reset/import was not repeated.

## Next step / blockers

Review recruiting decision feedback: show eligibility, next enrollment year and bonus effects consistently across sports, using existing saves and preserving weekly guards. Additional prospects remain future development. No actionable question or access blocker. Football uses simplified possessions/overtime; baseball fixed hit-distance baserunning without steals/bunts/substitutions. Campus view/origin remains temporary across reload; program progress and facilities persist.

## References / notification ledger

- Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football playable milestone **already notified November 29**: `7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Baseball playable milestone **already notified November 30**: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`.
- Baseball scorecard polish: `8bd4d097254c4cf9f24ea55287b447575536c352` and `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`.
- Baseball recruitment: `de18c8303af4fd07bfaff6f049eda5cdd80c1a83`, game ratings `6ab82217f63531463cf6eca2434ded342f03ced8`.

Do not repeat sport milestone alerts. Latest work is routine progress for the nightly report. No new sport or actionable problem occurred. Do not create/change schedules or claim uninterrupted work outside actual sessions. Deployment and live verification are recorded above.
