# Sports Academy checkpoint

Updated November 29, 2026 (America/Chicago), during an actual development session. Existing GitHub Pages hosting is unchanged. No root AGENTS.md was present. Before writing, re-fetch current SHAs and merge concurrent changes.

## Current state

- Basketball and football are playable. Baseball is **Future expansion**, including its campus plot; football recruiting is also future development.
- Basketball founding/coach hiring, six regions (mountains, oceanside, desert, forest, plains, frozen north), names/mascots, campus, recruiting, tactics, histories and continuing seasons are preserved. Storage key remains `sports-academy-1-2-save`.
- Football has three specialist coaches, practice, offense/defense plans, scouting, eight possessions per side, 7-point touchdowns/PATs, field goals, simplified overtime, eight-game seasons and returning years. Its stats/RNG/results/history are separate. Campus funds are shared (50 per completed week, plus 25 for a win); Recovery Lodge adds football morale. Basketball coaches/recruits/court bonuses retain basketball roles.
- Verified play link: https://msw1734-lgtm.github.io/sports-academy/?v=229fb922 . Football polish deployed successfully in Pages run `46361754770`; baseball foundation/tests deployed in successful run `46361984642` without changing the playable UI.

## Commits

- Initial reference / prototype 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football loop: `7c2cd5505ec06a51778714a241d1a58c212cffbe`.
- Football regression suite: `d1a08eeca8e653b85bd944e94160db5e6997eb0f`.
- Archived football schedules: `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`; coverage: `137b48d1cb41c8e9dd8bdafeb29f5c534e0b9605`.
- Previous session checkpoint / this session's starting main: `3b9b19b5d21442f3d143ff8e6df15cad86bfd371`.
- Football coach/plan feedback: `229fb922b0ce57a9636401383cf0bc881abb2049`; tests: `471e868b23c08e8bf37ce8181ad22762b051c612`.
- Baseball scoring foundation: `7a42c5c66d381469a9c8ff6ecbcc28100b45bd44`; tests: `a39da4198ba5a77ccdc11207492667445ee77883`.
- Detailed session checkpoint: `8246f4e385306a67cda1fcaf445b251836b11d04`; this condensed checkpoint supersedes its prose.

## Latest changes and validation

Football coach bonuses now remain visible after hiring. Coach buttons expose pressed selection; planning shows effective attack/defense and condition using the same calculation as the simulator. Practice history uses readable drill names.

`node tests/football.test.cjs`: **1,551 checks passed**, covering 162 football season combinations, weekly reload, scoring/overtime, funding/guards, migration, imports, resets, sport switching, archives and every plan/coach matchup rating. An additional 27 seasons matched preceding simulation/state exactly apart from intended practice-log wording. Earlier comparison of 18 basketball seasons against 1.7 also matched pre-existing state.

Latest normal UI: founded Desert Trail Academy/Roadrunners with Mara Bennett, hired Owen Hale, confirmed +6 rushing, changed ratings from 73.3/64.0 to 64.3/54.0 by changing plans, reloaded the saved choices, played a 38–24 win, advanced/funded the week and returned to intact basketball. No horizontal overflow at 320/430px iframe widths. Published Mountains/Caleb Stone program showed 58.3 attack/97.0 defense and retained the plan through reload.

Earlier full UI validation: completed football seasons in preview and live (both 5–3), began Year Two, reopened all eight archived scores/plans, switched back to preserved basketball years/recruits/history, exported real JSON, and tested football-only and full resets in the disposable preview academy. Live campus funds rose exactly 1,150 to 1,675. Actual exports passed script import/reload with both sports and identity/campus/recruits/history intact.

Limits: imports invoke the real handler with a FileReader stub; browser file-picker import was not exercised because of prior runtime stalls. Phone widths were browser iframe tests, not a physical iPhone. This session did not repeat a full UI season or file import; those prior checks remain separate from the latest targeted UI checks.

## Baseball foundation — not playable

`src/baseball-engine.js` is **not loaded by index.html**. Pure functions implement bases/outs, forced walks, hits, double plays, sacrifice flies, seeded batting/pitching plans, nine-inning scoring, skipped home halves, walk-offs and extras. It does not touch saves, campus funds, DOM or another sport's RNG.

`node tests/baseball-engine.test.cjs`: **1,136 checks passed**, including 900 deterministic games, every base/out/event combination with runner conservation, immutability, score totals, walk-off homers/non-homers, skipped innings, extras, invalid inputs and retained future-expansion labels. This is script-only engine work. Baserunners advance exactly the hit distance; other runners hold on a force double play. A tie at the configured safety limit is incomplete with no winner; integration must continue it before advancing a season or granting funds.

## Next step / blockers

Integrate baseball as an independent saved program: coach/training, game plans, inning scoreboard, eight-game season and returning-year archives. Handle tied safety-limit games without inventing a winner. Keep baseball locked as future expansion until normal sport switching, completion, save/export/import/reload/reset, phone layouts and old-save compatibility pass. No actionable user decision or access blocker currently exists.

## Notification ledger

Football playable milestone **already notified** on November 29: initial `7c2cd5505ec06a51778714a241d1a58c212cffbe`, final initial game code `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`. Do not repeat this milestone alert. Latest session added no playable sport and sent no ordinary-step notification. Notify only a newly verified sport or new actionable problem; routine progress belongs in the nightly report. Do not create/change schedules. Work occurs only during actual sessions.
