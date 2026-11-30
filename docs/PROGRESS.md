# Sports Academy checkpoint

Updated November 29, 2026 (America/Chicago). Work below happened during this development session, not continuously between sessions.

## Latest development session — November 29, late evening

Started from fresh main `3b9b19b5d21442f3d143ff8e6df15cad86bfd371`; repository root still has no AGENTS.md. The prior football notification remains recorded below; this session adds no newly playable sport and needs no user decision.

- Football planning polish: `229fb922b0ce57a9636401383cf0bc881abb2049`. Coach bonuses remain visible after hiring; coach selection has an accessible pressed state; game planning displays the exact effective attack/defense and current condition. The display and simulation share one calculation. Practice history now uses readable drill names.
- Football feedback tests: `471e868b23c08e8bf37ce8181ad22762b051c612`. `node tests/football.test.cjs` passed **1,551 checks**. An additional 27 complete seasons compared against the preceding game code produced identical simulation/state apart from the intended practice-log wording.
- UI validation: founded Desert Trail Academy/Roadrunners with Mara Bennett, hired Owen Hale for football, trained rushing (+6), changed plans and saw attack/defense change from 73.3/64.0 to 64.3/54.0. Reload preserved the plan/ratings. Played a 38–24 win, advanced/funded the next week and switched back to intact basketball. Planning pages had no horizontal overflow at 320/430px iframe widths. Published Mountains/Caleb Stone program displayed 58.3 attack and 97.0 defense after defensive training/box plan and kept it through reload. Physical phone and file-picker import remain untested; prior save/import/reset coverage is retained below.
- Baseball scoring foundation: `7a42c5c66d381469a9c8ff6ecbcc28100b45bd44`, with tests at `a39da4198ba5a77ccdc11207492667445ee77883`. New `src/baseball-engine.js` is a pure, isolated module **not loaded by index.html**. It implements bases/outs, walks, hits, force double plays, sacrifice flies, seeded plate appearances, nine-inning games, skipped final home halves, walk-offs and extra innings. Batting/pitching plans affect probabilities. It never reads/writes academy storage, campus funds or another sport's RNG.
- `node tests/baseball-engine.test.cjs` passed **1,136 checks**, including 900 deterministic games, all occupancy/out/event combinations with runner conservation, input immutability, score totals, walk-off homers/non-homers, skipped innings, extras and invalid input rejection. A tie at the configured inning safety limit is explicitly incomplete with no winner; season integration must handle continuation before advancing or granting funds. Prototype baserunning advances each runner exactly the hit distance; double-play runners other than first hold. This is script-tested engine work, **not UI-tested baseball or a playable season**.
- GitHub Pages successfully deployed football polish (run `46361754770`). Verified play link: https://msw1734-lgtm.github.io/sports-academy/?v=229fb922 . Baseball remains labeled **Future expansion** in navigation and campus. No new sport notification was sent.

## Current scope and commits

- Started from current main / prototype 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`. No repository instructions or previous checkpoint were present. This reference was extended, not overwritten from an old branch.
- Football season loop: `7c2cd5505ec06a51778714a241d1a58c212cffbe`.
- Reproducible regression suite: `d1a08eeca8e653b85bd944e94160db5e6997eb0f`.
- Football archived schedules after rollover: `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Archive regression coverage: `137b48d1cb41c8e9dd8bdafeb29f5c534e0b9605`.

## Playable behavior

Basketball remains playable with its existing founding/coach opening, six regions (including mountains, oceanside and desert), campus construction, recruiting, tactics, results and returning seasons. Existing save fields and storage key remain intact. Basketball-specific coaches, regional gameplay bonuses, facilities and recruits keep their roles.

Football now has a separate coach selection, weekly training, offense/defense plans, scouting, eight games, possession scores (7-point touchdowns/PATs, 3-point field goals, punts/turnovers), simplified overtime, season completion and subsequent seasons. It uses the chosen academy name, mascot and region. Three football coaches specialize in rushing, passing or defense. Football has separate development, condition, morale, RNG, records and history; switching sports preserves both programs. Campus funds are shared, each completed football week grants 50 plus 25 for a win, and Recovery Lodge levels add postgame football morale. Basketball court/recruit/coach bonuses do not silently become football bonuses.

Baseball is still **Future expansion**, not playable. Football recruiting is explicitly future development. Football is a simplified management prototype, not full regulation play-by-play or a roster/recruiting simulation.

## Validation

- `node tests/football.test.cjs`: 1,496 checks passed, including 162 football season combinations (6 regions x 3 coaches x 3 offense plans x 3 defense plans), every-week reload, valid possession totals, six overtime cases in 100 seeded fixtures, repeat-action guards, funding, season rollover, old-save migration, sport switching, invalid-import rejection, both reset scopes and archived schedules.
- Before publication, an additional scratch comparison ran 18 basketball coach/region seasons against prototype 1.7 and found identical pre-existing state after removing the two new sport fields.
- Normal preview UI: hired Tessa Morgan, verified +6 passing practice, saved plans through reload, completed eight football games (5-3), inspected possession scores, advanced to Year Two, switched to the unchanged Year Three basketball academy with recruits/history, and checked shared funding. Football-only reset kept academy/basketball/campus; full reset returned to founding and survived reload.
- Preview phone-width checks at 320 and 430 pixels showed no horizontal overflow on football planning/results; screenshot inspected at 320. This was a browser iframe layout test, not a physical iPhone test.
- Normal published UI: hired Caleb Stone in an existing Mountains academy, played all eight games (5-3), completed/reloaded, began Year Two, and returned to the unchanged basketball Year Two week 7 result and recruit commitment. Shared campus funds rose from 1,150 to 1,675 exactly.
- Actual JSON exports from preview and live completed seasons passed script import and reload with both programs, identity, campus, recruits and histories preserved. The script invokes the real import handler with a FileReader stub; the browser file-picker import path was not exercised (previous runtime stalls). Do not describe it as a verified phone file import.

- Published follow-up UI: after rollover/reload, opened Year One football archive and verified all eight exact scores/plans; entered shared campus, reopened football through Football Grounds and reloaded the same Year Two program. GitHub Pages deployment run `46340689522` published the final code.

## Next step and limits

Next: integrate the baseball engine into an independent saved program with its own coach/training, inning scoreboard, game plans, eight-game season and returning-year archives. Resolve/continue tied safety-limit games without inventing results. Keep the UI locked as future expansion until normal sport switching, season completion, save/export/import/reload/reset, phone layouts and compatibility checks pass. Do not migrate hosting or mix baseball state into basketball/football. No actionable user decision or access blocker is currently needed. Freshly fetch each file SHA before any write; do not overwrite concurrent changes.

## Milestone notification ledger

Football playable milestone notification recorded for this session: initial sport commit `7c2cd5505ec06a51778714a241d1a58c212cffbe`, final game-code commit `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`. Verified play link: https://msw1734-lgtm.github.io/sports-academy/?v=bf99737a . The completion response for this session notifies Michael of football, its validation and limits. Do not notify football again merely because later routine runs still find it playable. Do not send ordinary development-step notifications. Notify a newly verified sport once only, with commit, validation limits and play link; preserve this ledger in later runs. Do not create or change development schedules.
