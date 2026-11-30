# Sports Academy checkpoint

Updated November 30, 2026 (America/Chicago), during an actual development session. Started from fresh main `2a1e7883a1b1722af4f3acbe47dcff5ad0a3773c`. No root AGENTS.md was present; README hosting/local-save guidance remains applicable. Keep existing GitHub Pages hosting and fetch current file SHAs before writes; merge concurrent changes.

## Current state

Basketball, football and baseball are playable. Preserve academy names/mascots, six themed regions (mountains, oceanside, desert, forest, plains, frozen north), coaches, campus, basketball recruits/tactics, histories and continuing seasons. Storage key remains `sports-academy-1-2-save`; each sport has independent season/RNG/result data. Campus funds are shared (50 per completed week, +25 for wins); Recovery Lodge adds football/baseball morale. Other basketball bonuses retain their roles.

Prototype 1.10 adds baseball recruiting: Evan Brooks, Center Fielder. Three campus visits take interest 25 to 70; an offer needs 70 and commits him for the next season. Visits/offers share one postgame baseball decision per week, optional before advancing. Enrollment adds +2 batting/+2 fielding to game ratings, capped at 100, without permanently modifying skills or compounding each year. No effects while merely committed. Baseball recruiting is independent of basketball/football. Additional prospects and dedicated baseball facility upgrades remain future development; football recruiting remains future development.

## Latest commits

- Recruiting/migration/enrollment: `de18c8303af4fd07bfaff6f049eda5cdd80c1a83`.
- Recruiting regression coverage: `237065dc2200159692d4f8238b240e9f23f0dd0c`; cap/pending-game/staff validation: `290f429458d5ac025feae7fe21b863405d2ec658`.
- Effective baseball game ratings and roster feedback: `6ab82217f63531463cf6eca2434ded342f03ced8`. The planning UI reads the same team ratings used by the simulator, including coach/morale/active roster effects.

## Latest validation

- **3,446 checks passed:** `node tests/baseball-program.test.cjs` (757), `node tests/baseball-engine.test.cjs` (1,138), `node tests/football.test.cjs` (1,551). Existing coverage includes 81 baseball season combinations, 900 engine games, 162 football season combinations, three-sport saves/switching, funding, archives, import/reload/reset and malformed input rejection. New coverage tests old baseball saves at practice/plan/result/completion, nine coach/region recruiting paths through three years, action guards (including pending extra innings), interest caps, offers/enrollment, perk caps/non-compounding and invalid staff/prospect data.
- An additional 27 non-recruiting baseball seasons exactly matched preceding full saved state after removing the two new recruiting fields. Old completed/current scorecards remain intact.
- Normal preview UI: migrated existing Coastal Otters Academy at baseball Year One week 2 result, visited at weeks 2/3/4 (40/55/70 interest), offered at week 5, completed Year One 3–5, reloaded and began Year Two. Evan enrolled with original skills preserved. Visit confirmation received keyboard focus; reload retained the used weekly decision.
- Exported enrolled Year Two save passed script full-reset/import/reload roundtrip. Effective ratings were 66.5 batting/60 fielding with Evan; normal UI then showed 66.8/60 after recovery, 69.8/60 with Bell's contact bonus, and played Year Two's first game. Planning and enrolled panels fit 320/430px iframe widths without page overflow.
- Published UI: an existing Mountains baseball Week 2 save migrated with 25 interest. Played a game, visited Evan (40), reloaded and confirmed the weekly action stayed used. Effective ratings displayed 64.4 batting/58 fielding before enrollment. Football Year Two week 1/Caleb Stone's saved plan remained intact through switching.
- Verified play URL: https://msw1734-lgtm.github.io/sports-academy/?v=6ab82217 . GitHub Pages run `46476121155` succeeded for `290f429458d5ac025feae7fe21b863405d2ec658`, containing the verified game code.

## Limits / next step

Imports were tested through the real handler with a FileReader stub and real exported JSON; browser file-picker imports and a physical iPhone remain unverified. No unperformed UI imports are claimed. New enrollment/reset behavior has script coverage; the full normal-UI reset checks were performed during baseball opening, not repeated this session.

Baseball remains a simplified management game: fixed hit-distance baserunning, other runners hold on double plays, no steals/bunts/substitutions. Tied safety-limit games remain in progress and resume their saved RNG; no winner/funding is invented.

Next: add one football recruiting path using independent weekly decisions, then validate its enrollment/perks and three-sport save compatibility. Keep unfinished prospects/facilities labeled future. No actionable user decision or access blocker currently exists.

## Earlier references and notification ledger

- Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football milestone **already notified November 29**: `7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Baseball milestone **already notified November 30**: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`. Full season, extras, Year Two and resets were UI-tested in preview; live opening/game/reload/funding/switching also passed. Do not repeat either sport milestone.
- Scorecard polish: readable inning lists `8bd4d097254c4cf9f24ea55287b447575536c352`; hits/walks/plans/status summaries `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`. Previously verified current/archive UI, phone widths, exact exported counts and unchanged outcomes.

Latest session adds no new playable sport or actionable problem; no milestone alert. Routine progress belongs in the nightly report. Do not create/change schedules or claim uninterrupted background work.
