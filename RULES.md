# Lee Shore · First playable rules

This is the phone game (`coast` in the simulator). [The initial proposal](DESIGN.md) remains available for comparison. [Experiments](LAB.md) explain the changes.

## Take your crew to sea

Choose two crews from Keepers, Wreckers, Salvors and Drowned. Each side shuffles 20 pieces, ten per crew, with at most two of each name. Starter sets include all six pieces of each chosen crew and duplicate its first four in the table below. Swap within a crew in **Edit**. Kit takes a random starter set. The set lists, both discards, hand counts, oil and remaining hail and burn actions are public. Draws stay private. No home crew surcharge applies.

Start at zero coins and oil with empty hands. Four drowned are available to either side. All four lanes start empty without fog, lamps or salvage. The human opens odd rounds and Kit opens even ones.

1. At the start of every round launch one unclaimed ship with a 40% chance of a second. Each starts three steps out with an independently uniform lane, 1–3 crew and 1–5 cargo. Ship numbers increase in launch order.
2. Add one fog to one uniform random lane. Each lamp then clears one fog in its lane. Fog, crew, cargo and salvage cannot fall below zero. Lamps persist until removed.
3. Carry forward up to two unused oil. Add the smaller of seven or the round number plus one, giving two new oil in round one. Refresh hail and burn. Each side draws two pieces. Whenever a draw encounters an empty supply, shuffle that side’s discards, skipping any impossible draws. A piece being played reaches the discard pile **after** its own draw effects. There is no hand limit.

## Take one action

- **Hail** once per round for one oil to put your flag on a ship without your flag.
- **Burn** one piece from hand, even a dashed one, once per round for one oil. Discard it without resolving its effect.
- **Play** one piece for its printed oil cost. An ordinary ship target takes your flag immediately. Pilot and Skim leave flags alone. Lane and coast effects change flags only where stated. A launch by Ghost Ship starts with your flag. A piece may affect your own ships.
- **Pass** for free. An action of any other kind reopens play. Two consecutive passes advance every ship one step. Finish the entire arrival group before comparing banks.

Nearest means fewest steps, breaking ties in favor of the earliest launch. From West go right to Reef, Bay, East and back to West. Ship targets must be present. A crew reduction needs at least one crew. Only Press Gang transfers that loss to the drowned. Skim needs cargo, Tow needs local salvage. Siren’s destination must differ from the current lane and have the global maximum fog, ties allowed. Choose among ties. Anchor has no distance ceiling.

Lane pieces may target empty lanes unless another requirement rules it out. Lantern needs fog or a ship. Muster needs a ship. Douse needs a lamp. Grapple needs salvage. Harbour Day needs an arriving ship without your flag. Auction may draw even with no salvage and leaves salvage in place. Tithe and Ferryman each require two drowned. Fractions round down. Choosing a piece and an outlined target commits it. Coast effects use the Play button.

## Land, wreck or lose the flag

A ship at distance zero leaves immediately. With **fog greater than crew**, it wrecks. Its flag holder earns three coins, or four with the Wreckers + Drowned pairing in either order. Add all cargo as shared salvage in that lane and all crew to the common drowned. With equal or lower fog, the flag holder earns the cargo in coins and the ship leaves no salvage or drowned. Unclaimed arrivals pay nobody but still leave wreckage when applicable. Pilot may cause an arrival before the rival can reply.

Check victory after the whole action or tide. If either side reaches 30 coins, or the round 12 tide finishes, higher total wins. Equal totals draw. Ships still at sea at the end pay nothing. The board shows the outcome under current conditions. An unclaimed wreck displays its ordinary value until claimed.

## Pieces

| # | Group | Name | Cost | Rule |
| --- | --- | --- | --- | --- |
| 0 | Keepers | Lantern | 1 | Clear two fog. Claim the nearest ship. |
| 1 | Keepers | Lamp | 2 | Raise a lamp. Claim the nearest ship. |
| 2 | Keepers | Lifeboat | 1 | Add two crew. Take the flag. |
| 3 | Keepers | Pilot | 3 | Advance one step without claiming. Resolve arrivals now. |
| 4 | Keepers | Muster | 2 | Add one crew to every ship here. Draw one. Flags stay. |
| 5 | Keepers | Harbour Day | 3 | Claim all ships one step out. |
| 6 | Wreckers | Murk | 1 | Add two fog. Claim the nearest ship. |
| 7 | Wreckers | False Light | 2 | Move one lane right, wrapping to West. Take the flag. |
| 8 | Wreckers | Douse | 1 | Remove a lamp. Add one fog and draw one. |
| 9 | Wreckers | Press Gang | 1 | Lose one crew to the drowned. Take the flag. |
| 10 | Wreckers | Storm | 2 | Add two fog to every lane. |
| 11 | Wreckers | Mutiny | 2 | Lose up to two crew. Draw one. Take the flag. |
| 12 | Salvors | Grapple | 1 | Take up to four salvage as coins. |
| 13 | Salvors | Overload | 2 | Add two cargo. Lose one crew. Take the flag. |
| 14 | Salvors | Skim | 1 | Take up to two cargo as coins. Leave the flag alone. |
| 15 | Salvors | Tow | 1 | Load all local salvage as cargo. Take the flag. |
| 16 | Salvors | Auction | 2 | Take one coin per lane with salvage. Draw one. |
| 17 | Salvors | Anchor | 1 | Move back one step. Take the flag. |
| 18 | Drowned | Toll | 1 | Add one fog plus one per two drowned, up to four total. |
| 19 | Drowned | Haunt | 1 | Lose one crew plus one per two drowned, up to four total. Take the flag. |
| 20 | Drowned | Tithe | 0 | Spend two drowned. Draw two and gain one oil. |
| 21 | Drowned | Ferryman | 1 | Spend two drowned for three coins. |
| 22 | Drowned | Ghost Ship | 2 | Launch a claimed crewless ship two steps out. Cargo is one plus half the drowned, rounded down. |
| 23 | Drowned | Siren | 1 | Take the flag. Move to another lane tied for most fog. |
