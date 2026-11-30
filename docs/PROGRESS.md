# Sports Academy checkpoint

Updated November 30, 2026 (America/Chicago), during an actual development session. Latest session started from fresh main `23dad61cedf4ae424b8b3ac8a032931d584b3cc8`; the preceding baseball-opening session started at `5a03fec993bf2db415994c64c86fb8c35629947c`. No root AGENTS.md was present. Hosting remains GitHub Pages; fetch current SHAs and merge concurrent changes before writes.

## Latest session — baseball scorecard polish

- Readable inning lists: `8bd4d097254c4cf9f24ea55287b447575536c352`. Every inning can be read vertically without sideways scrolling; each row identifies home/away teams and skipped at-bats. The traditional scoreboard remains available.
- Scorecard summaries: `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`. Current and archived scorecards show saved batting/pitching plans, each team's runs/hits/walks, and final/walk-off/skipped-home-at-bat/in-progress labels. Totals come from existing saved inning data. No save schema or game logic changed.
- Validation: existing suites again passed **3,431 checks** (742 baseball program, 1,138 engine, 1,551 football). Additional comparison of 27 baseball coach/plan seasons found identical full saved state before/after polish. Seeded script checks covered pending ties, walk-offs and skipped home halves. A real UI export independently confirmed the 4–3 game had 12 away hits/0 walks, then passed exact import/reload roundtrip.
- Normal preview UI: founded Coastal Otters Academy/Otters, played a 1–2 home game and a 4–3 away game with power/corners plans, reloaded and opened the saved second-game scorecard from the schedule. Read all nine innings as a list; summaries/lists fit 320/430px iframe widths without page overflow. This session did not repeat a full UI season or resets; prior checks below remain separate. Physical phone and browser file-picker imports remain untested.
- Published verification: Pages run `46433696649` succeeded for `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`. Opened the existing live Mountains academy at Week 2, read all nine saved innings, then confirmed its archived 4–7 game displays contact/corners plans and 15 hits/7 walks versus 8 hits/4 walks after reload. Verified play URL: https://msw1734-lgtm.github.io/sports-academy/?v=8f05fda2 .
- Next: sport-specific roster/recruiting depth. No new playable sport or actionable blocker occurred; do not repeat football/baseball milestone alerts.

## Playable programs

Basketball and football retain their separate seasons, coaches, recruits/tactics, results and histories. Existing academy names/mascots, all six themed regions (including mountains, oceanside and desert), campus levels/funds and storage key `sports-academy-1-2-save` are preserved. Old saves migrate with `baseball: null`.

Prototype 1.9 now has a verified playable baseball program: three specialist coaches, weekly practice, batting/pitching plans, home/away games, nine-inning scoreboards, walk-offs/extras, an eight-game season, Year Two and archived inning scores. Its stats, RNG, record and history are independent. Campus funds are shared (50 per completed week, plus 25 for a win); Recovery Lodge adds baseball morale. Basketball/football bonuses retain their roles. Baseball recruiting and dedicated facility upgrades remain future development.

## Baseball-opening commits

- Resumable extras and score validation: `dd84754956c8a509c2520b0e1fb3728516ab17ce`; initial tests `23fa7db19ffec91a78d0c89baf7bc9a05dd3c794`.
- Pitching-plan risk/reward: `c50bd44cd9437c03a1fb2f327a319492265aa868`.
- Shared test harness: `143c46ca351288bfff1f85501cc8c7dbca162593`.
- Baseball playable UI/save integration: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`.
- Football compatibility tests: `98d50796e2bfe225986a9b5c485249ddc5ea8234`; engine tests `ef99d26eef4a7b71496204b6ab122f576d454eb5`; baseball season suite `15de1f58050ce93294c340c1c632c36fdcf85f75`.

## Validation

- `node tests/football.test.cjs`: **1,551 checks**, including 162 season combinations, basketball migration, football state, funding, saves and resets. An additional 27 football seasons matched preceding 1.8 state exactly after omitting the new nullable baseball field.
- `node tests/baseball-engine.test.cjs`: **1,138 checks**, including 900 seeded games, every base/out/event combination, runner conservation, walks/hits/double plays/sacrifice flies, walk-offs, skipped final home halves, extras, resuming ties and rejection of inconsistent scores.
- `node tests/baseball-program.test.cjs`: **742 checks**, including 81 full seasons across three coaches, batting/pitching plans and mountain/oceanside/desert regions. Covered both venues, independent sports, weekly funding/guards, archives, next season, imports/reloads, malformed saves and both reset scopes. Pending tied games cannot award funds/advance/change plans; saved extras resume without changing earlier innings.
- Normal preview UI: existing Desert Trail Academy/Roadrunners retained basketball/Mara Bennett and football/Owen Hale. Hired Jordan Cruz, verified +6 pitching, saved contact/corners plans through reload and sport switching, played all eight baseball games (4–4, including 11- and 10-inning games), completed/reloaded and began Year Two with all eight archived scores. Funds rose exactly 275 to 775. Baseball-only reset preserved the other programs/campus; full reset returned to founding and survived reload.
- Exported completed-season JSON from the UI passed script import after full reset and reload, retaining eight baseball scorecards, football Week 2, basketball identity/history and 775 campus funds.
- Preview 320/430px iframe layouts showed no page overflow; inning tables deliberately scroll within their own labeled region. File-picker imports and a physical iPhone were not tested. Imports use the real handler with a FileReader stub. No unperformed browser import is claimed.

- Published UI: hired Casey Bell in the existing Mountains academy, trained batting (+6), selected contact/corners, played a 4–7 game, reloaded, advanced to Week 2 and verified campus funds 1,675 to 1,725. Reopened baseball through the campus plot, returned to unchanged basketball Year Two week 7 (7–0, Malik committed), and reloaded baseball Week 2. Existing football Year Two week 1 plan also survived migration. The full baseball season/reset tests were performed in preview; live checks covered entry/game/reload/funding/switching.
- GitHub Pages run `46400398496` succeeded for `15de1f58050ce93294c340c1c632c36fdcf85f75`, containing game commit `053059da1e9796dfe4b7c33b9c27cde27a8845fe`. Verified play link: https://msw1734-lgtm.github.io/sports-academy/?v=053059da .

## Model limits / next step

Baseball is a simplified management prototype: fixed hit-distance baserunning, other runners hold on double plays, no steals/bunts/substitutions. Attack the zone trades more strikeouts/fewer walks for home-run risk; corners reduces home runs/doubles but adds walks. At a safety limit a tie remains unfinished; Continue extra innings resumes its saved RNG. Validate saved inning events rather than trusting score summaries.

Next: add sport-specific roster/recruiting depth in focused changes after the completed scorecard polish. Preserve all three save programs. No current user decision or access blocker.

## Earlier references / notification ledger

Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`. Football milestone already notified November 29 (`7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`); do not repeat it. Previous session added planning feedback `229fb922b0ce57a9636401383cf0bc881abb2049` and isolated baseball foundation `7a42c5c66d381469a9c8ff6ecbcc28100b45bd44`.

Baseball playable milestone **already notified on November 30**, game commit `053059da1e9796dfe4b7c33b9c27cde27a8845fe`, verified URL https://msw1734-lgtm.github.io/sports-academy/?v=053059da . Do not repeat this milestone merely because later checks still find baseball playable. Routine progress belongs in the nightly report. Do not create/change schedules or claim work outside actual sessions.
