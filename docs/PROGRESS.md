# Sports Academy checkpoint

Updated November 29, 2026 (America/Chicago). Work below happened during this development session, not continuously between sessions.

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

Finish a small football polish pass, then build baseball as an independent sport-specific season loop using the established save isolation. Keep baseball labeled future until its switching, complete season, save/export/import/reload/reset and UI checks pass. No actionable user decision or access blocker is currently needed. Keep using existing GitHub Pages hosting. Freshly fetch each file SHA before any write; do not overwrite concurrent changes.

## Milestone notification ledger

Football playable milestone notification recorded for this session: initial sport commit `7c2cd5505ec06a51778714a241d1a58c212cffbe`, final game-code commit `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`. Verified play link: https://msw1734-lgtm.github.io/sports-academy/?v=bf99737a . The completion response for this session notifies Michael of football, its validation and limits. Do not notify football again merely because later routine runs still find it playable. Do not send ordinary development-step notifications. Notify a newly verified sport once only, with commit, validation limits and play link; preserve this ledger in later runs. Do not create or change development schedules.
