# Sports Academy checkpoint

Updated December 1, 2026 (America/Chicago), during an actual development session. Started from current main `a5cf54780178e5be2a446a2a0e29d6338ed45302`. No root AGENTS.md; README local-save/hosting guidance applies. Keep existing GitHub Pages hosting and fetch fresh SHAs before writes.

## Current state

Basketball, football and baseball retain independent playable eight-game seasons, coach hiring, recruiting, plans/tactics, continuing years and archives. Academy names/mascots, six regions (mountains, oceanside, desert, forest, plains, frozen north), basketball systems and saves remain intact. Football Trey Lawson and baseball Evan Brooks retain independent recruitment and next-year enrollment. Existing storage key remains `sports-academy-1-2-save`.

## This session: dedicated sport training facilities

- `57218b9603f7abd7e4200d6e992536bef099e9d7`: added Football Practice Field and Baseball Training Center to shared campus. Each level adds +1 development to that sport's non-recovery drills, stacking with coach specialty and capped at 100. Three levels cost 100/150/225 shared funds. Other sports, recovery practice and basketball facilities are unaffected. Practice screens show current facility contribution.
- `4ee20e131c730c50c817059b2d31e04e4bda2ed3`: new cost, cap, isolation, legacy-save/import/reload/reset tests.
- `c083ea1f5ee46a9bdcae9b448d06ae38fa1346a4`: continuing-season regression coverage added after initial validation.
- Old saves with absent optional facility keys retain exact existing state and level-zero behavior. Keys are saved only upon purchase; malformed supplied levels are rejected. Full reset creates a fresh campus; sport-only reset keeps shared upgrades.

## Validation and limits

- 3,627 script checks passed: football 1,566; baseball program 757; engine 1,138; campus navigation 12; sport facilities 154. Covers unchanged level-zero seasons, legacy saves, coach/facility stacking, funds/affordability/max guards, caps, import/reload and sport-only resets. New tests complete two upgraded years per sport, preserving other programs and basketball identity/progress.
- Normal preview UI in existing Coastal Otters/Oceanside academy: built both level-one facilities for 100 each (1150 to 950 funds). Finished saved baseball week 2 (7–3), advanced for 75 funding (1025), then batting drills with Casey Bell raised batting 64 to 71. Hired Owen Hale in fresh football program; rushing drills raised 58 to 65. Reload retained purchases, training and separate sport progress.
- Exported actual UI JSON and restored it through the real import handler in the script harness: both facilities level 1, football rushing 65 and baseball batting 71. FileReader is stubbed; browser file-picker import remains unverified. Physical iPhone remains untested. Phone iframe campus upgrade panels fit 320/430px without page overflow (305/415 client and scroll widths); screenshot checked map layout.
- This session did not repeat a complete UI season/reset cycle or declare a new sport milestone; those prior milestones are below. Continuing upgraded years and resets were script-tested.

## Published verification

GitHub Pages run `46590072670` succeeded for `4ee20e131c730c50c817059b2d31e04e4bda2ed3`, including the source change. Verified live play URL: https://msw1734-lgtm.github.io/sports-academy/?v=57218b96 . In the agent QA Climbers/Mountains academy, bought both level-one buildings (1725 to 1525 funds), advanced the saved baseball result for 75 funding, and trained batting 64 to 71; reload retained the purchase and skill. Advanced saved football result, trained defense 88 to 95 with Caleb Stone and the field, then switched back to unchanged basketball Year Two week 7, 7–0, Mara Bennett. Preview UI tested hire/practice and live UI tested purchases, training, weekly funding, reload and switching. Full upgraded seasons/reset were script checks, not live UI checks.

## Next step / blockers

Improve practice choice feedback so each drill previews coach/facility development before committing, while preserving one focus per week. Additional prospects remain future development. No actionable user question or access blocker. Football retains simplified possessions/overtime; baseball retains fixed hit-distance baserunning without steals/bunts/substitutions. Shared campus origin/view remains temporary; saved program state and purchases persist across reload.

## References / notification ledger

- Initial reference 1.7: `99d2fcb95e68a191ed26086fcce26514ffb38791`.
- Football playable milestone **already notified November 29**: `7c2cd5505ec06a51778714a241d1a58c212cffbe`, archives `bf99737a644c58a8c26dcf11e85fe5bdbb6865a1`.
- Baseball playable milestone **already notified November 30**: `053059da1e9796dfe4b7c33b9c27cde27a8845fe`.
- Baseball scorecard polish: `8bd4d097254c4cf9f24ea55287b447575536c352` and `8f05fda290ce078b2120b3e0e03b1cf7f3c83b54`.
- Baseball recruitment: `de18c8303af4fd07bfaff6f049eda5cdd80c1a83`, game ratings `6ab82217f63531463cf6eca2434ded342f03ced8`.

Do not repeat sport milestone alerts. Latest work is routine progress for the nightly report. No new sport or actionable problem occurred. Do not create/change schedules or claim uninterrupted work outside actual sessions. Deployment and live verification are recorded above.
