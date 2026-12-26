# Wake · First experiments

[Read the initial brief](DESIGN.md) · [Current rules](RULES.md) · [Results and revision history](LAB.md)

## Vocabulary

These are proposed jobs across the pool, including roles beyond the six samples. A dash marks an open slot. The table distinguishes effects that merely remove something from those that spend it to get something else.

| Noun | Enters | Leaves | While present | Quantity matters | Spent on |
| --- | --- | --- | --- | --- | --- |
| Ship | Arrival | Land or wreck | Holds the flag | Harbour Day | Immediate arrival |
| Distance | Anchor | Pilot | Time to reply | Last-step claim | Wait one round |
| Fog | Weather, Murk | Lamp | Threatens wreck | Siren | — |
| Crew | Lifeboat | Press Gang | Resists fog | Wreck population | Press Gang |
| Cargo | Tow | Skim | Landing value | Rich-ship habit | Skim |
| Lamp | Light a lamp | Douse | Clears fog | — | — |
| Salvage | Wreck | Grapple | Available to both | Auction | Tow |
| Drowned | Wrecked crew | Ferryman | Shared reserve | Haunt | Tithe |
| Oil | Income, burn | Play a piece | Threatens hail | Two carry over | Hail |
| Coins | Landing, wreck | — | Secure lead | Race to 30 | — |

Lamps and coins have the fewest links. Keep coins as the victory measure. Try a lamp-counting effect only after the wreck payoff is isolated.

## Six ways to mix factions

| Pair | Plan to try |
| --- | --- |
| Keepers + Wreckers | Force a wreck on cheap ships, then save rich ones. |
| Keepers + Salvors | Sail a salvaged fortune through a clear lane. |
| Keepers + Drowned | Offer a cheap wreck to pay for later rescues. |
| Wreckers + Salvors | Sink a rich ship beside waiting scavengers. |
| Wreckers + Drowned | Turn drowned crew into a second payout on wrecks. |
| Salvors + Drowned | Strip a hull, sink it and collect from both reserves. |

## Questions before writing the engine

What is the second-arrival rate? How are equally foggy lanes and simultaneous payouts settled? Can the weak pair gain a payoff without giving Wreckers a rescue?

## Test the defining restriction

Assign each ship a permanent owner at arrival, alternating seats. Leave wreck fees, landing values and piece text otherwise intact. Compare the value of waiting with a hail available and the frequency of helping enemy ships.

Rebuild the guide’s version nine before adding the mixing price. Test a wreck payoff for Wreckers plus Drowned separately. Track pair results and empty late hands. The guide’s reported rates are historical evidence only.

## Trial protocol

**First deal** — Write down setup, ties, costs, exhaustion and all legal targets. Start with about twenty simple pieces, drawing from all four factions. Give the human and rival the same legal moves and observation rules. Keep unknown facts out of legal highlights and search inputs.

**Rivals** — Compare random play, immediate gain and two increasing search budgets. Sample hidden information consistent with the public history. Run an equal-budget match with the rival’s habit switched off. Measure latency separately on a phone.

**Matched trials** — For each version, pair all six faction combinations against each other and themselves. Start with ten independent seeds per pairing and swap seats for each seed. That gives 21 pairings × 10 seeds × 2 seats = 420 games per version. Replay identical deals across one-rule changes. Keep a fresh seed block for the final check.

**Decision quality** — Record the options offered, the chosen use, the best immediate alternative, lead changes, repeated actions, time to finish and recoveries from a deficit halfway through. Count each piece’s uses and nonuse. Record fuel use only where fuel exists. Compare longer searches within this game, including uncertainty across deals.

**Failure signals** — Investigate a pair outside 40–60% overall, a single use above 80%, or fuel use at 60% or more. Look for a piece in over half the winning sets, compare its base inclusion rate and rerun without it. Treat these as prompts to inspect matches. Report ties separately.

**Review** — Read at least one whole match and record where the decisions stopped changing. Log one change, reason, before and after, and whether it stayed. Keep failed changes. On a plain phone screen ask the player what was fun, what dragged and which missing fact would have changed a hard choice.

## Design log

| Version | Change | Reason | Evidence | Next |
| --- | --- | --- | --- | --- |
| 0 | Propose the rule “No ship belongs to anyone. The last crew to touch it collects the money.” | Test whether the same piece changes value with the rival’s options. | Desk review only. No game trials yet. | Which reply could still take that four-coin ship away from you? |
| 1 | Implement the first deal and matched tests | Measure the cost of the defining restriction | [Baseline transcript](lab/base.txt) | Revise one rule at a time |
| 2 | Select the phone rules | Test with unseen deals | [Results](LAB.md) and [transcript](lab/blind.txt) | Watch a human play without coaching |
