# Lee Shore · What survived the first tests

Test the final claim and watch the clock. The flag rule rewards anticipating replies. In long matches, repeated passes and depleted hands compete with the decisions worth playing for.

[Live rules](RULES.md) · [Protocol](RESEARCH.md) · [Raw holdout summary](lab/blind.json) · [Run all 50 batches](lab/reproduce.sh)

21,000 simulated matches across 50 batches. Each row represents 420 matches unless marked otherwise. These include repeated deals across variants. The match counts do not represent independent samples of players.

## How the comparison works

All six pairs face one another and themselves. Each of the 21 matchups has ten seeds and two seats per seed. When seats swap the same set and its shuffle follow their player. Seat A opens odd rounds. Bot assignment alternates across seeds so neither bot always gets the earlier listed pair. Costs, targets and win conditions are identical for both bots. Publicly visible information and a hidden-hand sample drive search. No new hearing or tide is revealed during a search.

The lab uses all six names of each crew and duplicates a random four. Starter sets duplicate the first four. A bot reshuffles unseen opposing cards and the order of its own remaining draws before evaluating. It does not infer hand preferences from prior choices.

Block 10 was used to revise the game. Block 41 was reserved for the chosen version and difficulty comparisons. Piece removals reused 41 as an exploratory comparison. Block 76 checked the leading removal finding independently. The match-point share gives one point per win and half per draw. W / D / L lists wins, draws and losses, in that order. The ± range is an approximate 95% margin from variation across 210 mirrored deal means. This describes these bot policies on this schedule. It does not correct for testing multiple ideas.

## Does a better reply matter?

| Block 41 | W / D / L for first policy | Match points | Approx. margin |
| --- | ---: | ---: | ---: |
| Greedy vs uniform legal moves | 418 / 0 / 2 | 99.5% | ±0.7 pp |
| Tactical vs greedy | 302 / 5 / 113 | 72.5% | ±4.7 pp |
| Deep vs Tactical | 253 / 8 / 159 | 61.2% | ±5 pp |
| Tactical with habit vs Tactical without | 208 / 5 / 207 | 50.1% | ±5.1 pp |
| Tactical vs Tactical, no habit | 214 / 9 / 197 | 52% | ±4.9 pp |

Greedy compares current bank plus flagged payouts weighted by distance (100%, 43%, then 19%). Tactical samples one hidden world, checks every reply and gives a small weight to immediate gain and resources. Deep averages two worlds. It expands up to four leading actions and pass, then four leading replies and pass, before checking every follow-up. Other root actions still get the two-ply check. All searches stop at a close. Kit gets a preference of 0.65 for targeting a ship with the highest cargo. The phone rival uses this preference. The other comparisons omit it.

## When can play coast to the end?

The first Tactical bot switches to uniformly random legal moves from the indicated opening through the end. The other remains Tactical. All previous choices match the control. Games that finished before the switch inflate late results. The live columns exclude those games. A retained win means the switching player won both in control and after switching. Each switch uses one continuation per match. No row establishes a mathematically forced result.

| Random from | All W / D / L | All points | Live W / D / L | Live points | Control wins retained while live |
| --- | ---: | ---: | ---: | ---: | ---: |
| Round 7 | 23 / 5 / 392 | 6.1% | 22 / 5 / 390 | 5.9% | 21 / 213 |
| Round 9 | 74 / 7 / 339 | 18.5% | 51 / 7 / 315 | 14.6% | 50 / 191 |
| Round 11 | 163 / 4 / 253 | 39.3% | 69 / 4 / 160 | 30.5% | 63 / 120 |
| Round 12 | 187 / 9 / 224 | 45.6% | 44 / 7 / 100 | 31.5% | 43 / 71 |

Only 151 of 420 matches reach round 12. The apparent 45.6% at that switch drops to 31.5% among live matches. Of 71 live control wins, 43 survive random play. That leaves room to shorten late rounds.

## What the initial rule changes did

| Block 10 variant | Change from baseline unless stated | Pair range | First seat W / D / L | Late empty hand |
| --- | --- | ---: | ---: | ---: |
| base | Ship effects claim, except Skim. Muster claims all in its lane | 20.7–67.5% | 216 / 5 / 199 | 9.6% |
| owned | Alternate permanent owners on arrival, remove hail and flag transfers | 15.0–83.6% | 225 / 16 / 179 | 1.0% |
| mix | First off-crew play each round costs one extra | 19.3–70.7% | 212 / 9 / 199 | 8.9% |
| bridge | Wreckers + Drowned get one extra coin per wreck | 31.1–67.5% | 219 / 3 / 198 | 9.7% |
| bounty | Two extra wreck coins instead | 30.4–66.8% | 218 / 4 / 198 | 10.0% |
| pilot | Pilot leaves flags alone | 20.4–67.5% | 214 / 7 / 199 | 8.8% |
| muster | Muster leaves flags alone | 22.5–70.4% | 211 / 7 / 202 | 7.6% |
| plain | Pilot and Muster leave flags alone | 31.1–61.4% | 206 / 15 / 199 | 7.6% |
| treaty | pilot + bridge | 37.9–65.4% | 218 / 5 / 197 | 9.1% |
| signal | treaty plus Toll claims nearest | 31.4–63.9% | 201 / 4 / 215 | 11.3% |
| coast | **Phone** · plain + bridge | 42.5–59.3% | 211 / 10 / 199 | 7.9% |
| haze | coast plus Toll claims nearest | 34.3–57.1% | 200 / 11 / 209 | 9.7% |
| rescue | plain + bounty | 41.8–55.7% | 208 / 14 / 198 | 8.1% |

With the original claim rule Tactical earned 65.8% against greedy, versus 56.7% with permanent owners. The ownership test also disables Harbour Day and hail, so the difference cannot isolate a single cause. The extra charge for mixing further depressed a weak pairing. Preserving flags on both Pilot and Muster narrowed the spread. One extra wreck coin helped Wreckers + Drowned. The two-coin version also tested well, but the smaller subsidy was sufficient on the development deals.

## Pair strength, including the independent check

| Pair | Baseline 10 | Selected 10 | Selected 41 W / D / L | Selected 41 | Selected 76 | 76 without Douse |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Keepers + Wreckers | 65.4% | 42.5% | 51 / 6 / 83 | 38.6% | 45.0% | 43.9% |
| Keepers + Salvors | 67.5% | 59.3% | 85 / 2 / 53 | 61.4% | 60.0% | 55.7% |
| Keepers + Drowned | 66.4% | 53.2% | 71 / 2 / 67 | 51.4% | 46.4% | 43.6% |
| Wreckers + Salvors | 38.2% | 52.9% | 68 / 5 / 67 | 50.4% | 56.4% | 58.9% |
| Wreckers + Drowned | 20.7% | 43.2% | 69 / 2 / 69 | 50.0% | 46.8% | 57.9% |
| Salvors + Drowned | 41.8% | 48.9% | 67 / 1 / 72 | 48.2% | 45.4% | 40.0% |

Each pair appears 140 times, including both positions in self-matches. The 40–60% band is an investigation threshold. Keepers + Salvors led on both blocks. Douse was burned 406 of 613 uses on 41 and 365 of 564 on 76. The second block does not show a consistent improvement in balance when Douse is removed. Ask whether players keep it for a lamp or burn it without thinking.

## What happened on the table

On block 41, the average match lasted 10.49 rounds and 90.1 actions across both sides. Of these, 81.98 per game had two or more legal options outside releases. That count includes passes and low-value actions. On 9,238 of 34,433 such turns (26.8%), Tactical gave up immediate value. This measures disagreement with a one-step evaluator, not whether each trade was clever.

The first seat recorded 208 / 9 / 203 (50.6%). The lead changed sides 1.88 times per match, skipping ties. The trailer at the middle completed round, rounded up from half of actual length, came back to win 132 of 390 games with a leader (33.8%). Late empty-hand observations were 1,429 of 17,259 actions from round 7 onward, excluding releases.

**Read the [baseline](lab/base.txt) and [holdout](lab/blind.txt) side by side.** In deal 4100000 both players pass immediately in round one. Ship 2 changes hands repeatedly. In round 12, A is behind 9–19, secures ship 12 and uses Pilot to collect three coins. B already has the other arriving ship. A burns Muster with no other piece left. That burn and the extra passes change nothing. B wins 22–12. A legal choice can still be empty.

## Every piece, including removal tests

Offers count turns with a legal printed play. Plays and burns count actual uses. Unused counts appearances in a starting list whose owner never played that name, even if it never reached their hand. A returned copy with that name counts as a play. Set and winner percentages are inclusion rates in all 840 lists and in decisive winning lists. Each removal substitutes within the same faction up to the two-copy limit and replays block 41. The last column gives the new range across all six pairs. A change may come from the replacement.

| Piece | Offers | Plays | Unused / included | Burn share | Most common use | All sets | Winners | Range without |
| --- | ---: | ---: | ---: | ---: | --- | ---: | ---: | ---: |
| Lantern | 1847 | 908 | 4 / 420 | 1.0% | **traffic 99.0%** | 50.0% | 50.4% | 45.0–58.9% |
| Lamp | 2116 | 856 | 4 / 420 | 2.6% | **traffic 97.4%** | 50.0% | 50.4% | 40.4–60.0% |
| Lifeboat | 1517 | 905 | 3 / 420 | 1.1% | rival near 39.1% | 50.0% | 50.4% | 43.6–64.6% |
| Pilot | 3299 | 697 | 27 / 420 | 18.6% | own near 45.2% | 50.0% | 50.4% | 39.3–67.5% |
| Muster | 6894 | 450 | 114 / 420 | 39.2% | traffic 60.8% | 50.0% | 50.4% | 42.1–64.3% |
| Harbour Day | 2123 | 676 | 35 / 420 | 17.2% | **coast 82.8%** | 50.0% | 50.4% | 35.4–60.0% |
| Murk | 1580 | 867 | 4 / 420 | 1.4% | **traffic 98.4%** | 50.0% | 45.7% | 38.6–59.6% |
| False Light | 1819 | 891 | 4 / 420 | 2.1% | rival near 43.6% | 50.0% | 45.7% | 40.7–58.6% |
| Douse | 3261 | 207 | 262 / 420 | **66.2%** | burn 66.2% | 50.0% | 45.7% | 40.0–56.4% |
| Press Gang | 1854 | 858 | 3 / 420 | 2.2% | neutral far 33.0% | 50.0% | 45.7% | 40.4–63.2% |
| Storm | 7072 | 373 | 151 / 420 | 40.7% | coast 59.3% | 50.0% | 45.7% | 43.2–61.8% |
| Mutiny | 1408 | 852 | 3 / 420 | 0.9% | neutral far 38.0% | 50.0% | 45.7% | 35.4–68.9% |
| Grapple | 1028 | 636 | 52 / 420 | 21.0% | traffic 52.5% | 50.0% | 53.5% | 44.6–53.6% |
| Overload | 2127 | 825 | 7 / 420 | 4.7% | neutral far 32.9% | 50.0% | 53.5% | 38.9–61.8% |
| Skim | 1389 | 822 | 3 / 420 | 0.0% | neutral far 37.3% | 50.0% | 53.5% | 43.9–62.1% |
| Tow | 1341 | 486 | 101 / 420 | 29.5% | burn 29.5% | 50.0% | 53.5% | 35.7–67.5% |
| Auction | 4593 | 566 | 64 / 420 | 19.1% | **coast 80.9%** | 50.0% | 53.5% | 41.4–57.5% |
| Anchor | 1589 | 841 | 2 / 420 | 0.9% | rival near 46.8% | 50.0% | 53.5% | 38.9–57.1% |
| Toll | 6374 | 471 | 94 / 420 | 32.1% | traffic 58.4% | 50.0% | 50.4% | 36.4–57.9% |
| Haunt | 1668 | 808 | 6 / 420 | 1.2% | neutral far 30.6% | 50.0% | 50.4% | 41.8–62.5% |
| Tithe | 2014 | 546 | 75 / 420 | 21.6% | coast 78.4% | 50.0% | 50.4% | 39.6–63.2% |
| Ferryman | 951 | 655 | 34 / 420 | 12.9% | **coast 87.1%** | 50.0% | 50.4% | 41.1–62.9% |
| Ghost Ship | 2724 | 832 | 6 / 420 | 4.4% | traffic 69.1% | 50.0% | 50.4% | 37.1–65.4% |
| Siren | 1744 | 832 | 2 / 420 | 1.7% | rival near 31.8% | 50.0% | 50.4% | 43.2–66.1% |

Bold marks an observed category over 80% or fuel at least 60%. Near means one step from shore. Traffic means the lane contains a ship. Coast denotes a global effect. Because every deck in a crew contains all its names, winning inclusion measures the crew as a whole. The coarse categories cannot distinguish multiple motives for a global effect.

## Repeat the work

Run from the repository root with Node 22.18 or newer. The simulator imports the same rules and policies as the phone app.

~~~sh
npm ci
npm test
npm run build
node lab/run.mjs blind coast 22 41 10 0 -1
sh lab/reproduce.sh
~~~

The arguments after the script are output tag, variant, levels for the two policies (0 uniform, 1 greedy, 2 Tactical, 3 Deep), block, seeds per matchup, switch round or 0, and omitted piece index or −1. The habit tag enables the preference on the first policy. Every run writes a JSON summary, one NDJSON row per game and a text transcript of the first game. The blind tag also produces per-turn NDJSON with the initial files, private hand for audit, legal triples, choice, best immediate alternative and gap in the greedy evaluator. A positive gap favors the alternative. No alternative is recorded for forced moves or releases.

Each triple stores piece index, target and auxiliary index, with −1 for absent fields. The first field is −1 for pass, −2 for hail and −3 for burn. The target is the lane index, current ship array index or burned piece index. Siren adds a destination as the third field. The game summaries identify which policy occupied the first seat and whether the seats were swapped.

## Phone test

Automated touch checks covered Chromium and WebKit at 320×568, 390×664, 412×839 and 390×844 CSS pixels. Complete scripted matches ran at 390×844. The checks included set editing, selection, save and resume, log, final download and replay. Chromium also reloaded the production app offline. The script shortens artificial reply pauses. No physical-device performance or human enjoyment has been measured.

For a first human session, start on Tactical and give no hints. Let the player change a single piece and replay the deal. Record the first hesitation, any missing fact, the turn they thought was decisive and when they wanted to stop. Ask which reply they thought Kit had left when they made their final claim, and whether they remember why they burned Douse.
