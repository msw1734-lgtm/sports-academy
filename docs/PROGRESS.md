# Sports Academy checkpoint

Updated November 30, 2026 (America/Chicago), during an actual development session. Started from fresh main `58ab98b79c4fe51cf922c3e6c2ed3c493494a0e9`. Root has no AGENTS.md; README hosting/local-save guidance remains applicable. Use existing GitHub Pages hosting, re-fetch current SHAs and merge concurrent work before writes.

## Current state

Basketball, football and baseball are playable. Preserve chosen academy name/mascot, six regions (mountains, oceanside, desert, forest, plains, frozen north), coaches, campus, basketball recruits/tactics, histories and continuing seasons. Storage key remains `sports-academy-1-2-save`; sports keep independent season/RNG/results/recruiting data. Campus funds are shared (50 per completed week, +25 for a win). Recovery Lodge adds football/baseball morale; other basketball perks keep their roles.

Prototype 1.11 adds Trey Lawson, a football Wide Receiver. One optional postgame visit/offer per football week; visits add up to 15 interest from 25, offers need 70, and accepted recruits enroll next season. Trey adds +3 passing in game calculations, capped at 100 before plans/coach bonuses. Passing plans gain the full boost, Balanced averages rushing/passing, Run first remains unchanged. Trained skill values never mutate and perks do not compound across years. The planning screen shows the passing value actually used by the simulator. Additional prospects/facilities remain future development.

Baseball retains Evan Brooks (Center Fielder): separate weekly recruiting decisions and next-season enrollment; +2 batting/+2 fielding in game ratings, capped at 100. Baseball inning lists, hit/walk summaries, saved plans, walk-offs/extras and archives remain intact.

## Latest commits

- Football recruitment, migration and enrollment: `eec3c2c46b0bbf164474456a70193950facd5c90`.
- Regression coverage: `bf0896d4576571bfa60e60f68716131be2a7675d`.
- Effective passing/receiver feedback: `82ad884196fbfd58acd298be35093b01dda7414f`.

## Validation

- **3,461 checks passed:** `node tests/football.test.cjs` (1,566), `node tests/baseball-program.test.cjs` (757), `node tests/baseball-engine.test.cjs` (1,138). Includes 162 football season combinations, 81 baseball season combinations, 900 seeded baseball games, save/import/reload/reset, three-sport isolation, funding and archives. New football cases cover legacy practice/plan/result/completed saves, nine coach/region recruiting paths through three years, weekly guards, offers/enrollment, capped/non-compounding passing, malformed recruits/staff flags and reset scope.
- Additional 27 non-recruiting football seasons matched preceding full state/outcomes exactly after removing the two new default recruiting fields. Old game scores/plans are preserved.
- Normal preview UI: used existing Coastal Otters Academy with Evan enrolled in baseball Year Two week 2. Hired Morgan for football, visited Trey at weeks 1/2/3 (40/55/70), offered at week 4, completed football Year One 5–3, reloaded and began Year Two. Trey enrolled; raw passing stayed 82. Visit status received keyboard focus and weekly-use state survived reload.
- Exported three-sport JSON restored after full reset via the real import handler in the script harness: both Trey/Evan remained enrolled. Effective pass-plan attack was 94.4 before recovery; preview UI after recovery showed passing 85 and attack 94.6, then played a 41–37 game. Football-only UI reset returned to coach hiring and retained baseball/Evan/year/week/campus after reload. Enrolled and planning panels fit 320/430px iframe widths without page overflow.
- Physical iPhone and browser file-picker imports remain unverified. Imports use a FileReader stub with actual exported JSON; do not claim UI file import. Full sport-opening UI seasons/resets were verified in earlier sessions; this session separately verified football recruiting through completion/enrollment/reset.

## Published verification

GitHub Pages run `46521927108` succeeded for `82ad884196fbfd58acd298be35093b01dda7414f`. Verified play URL: https://msw1734-lgtm.github.io/sports-academy/?v=82ad8841 . In the existing Mountains academy, football Year Two week 1 migrated with 25 interest, showed passing 58 before enrollment, played its saved planned game, visited Trey (40) and retained the used weekly decision after reload. Baseball retained Evan’s separate 40 interest/used weekly decision, and basketball retained Year Two week 7, 7–0, Mara Bennett and Malik’s commitment. Live checks covered entry/game/reload/visit/switching; full enrollment/season/reset checks above were preview UI checks.

## Next step / limits

Review shared campus facility descriptions across all sports and clarify which bonuses apply where, then consider focused facility/roster depth. Do not add unsupported future-sport labels to the three working loops. Football uses simplified possessions/overtime; baseball uses fixed hit-distance baserunning with no steals/bunts/substitutions. Tied safety-limit baseball games remain unfinished and resume saved RNG before funding/advancement. No actionable user decision or access blocker.

## References / notification ledger

- Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football playable milestone **already notified November 29**: `7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Baseball playable milestone **already notified November 30**: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`.
- Baseball scorecard polish: `8bd4d097254c4cf9f24ea55287b447575536c352` and `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`.
- Baseball recruitment: `de18c8303af4fd07bfaff6f049eda5cdd80c1a83`, game ratings `6ab82217f63531463cf6eca2434ded342f03ced8`.

Do not repeat sport milestone alerts. Latest work is routine progress for the nightly report. No new sport or actionable problem occurred. Do not create/change schedules or claim uninterrupted work outside actual sessions. Deployment and live verification are recorded above.
