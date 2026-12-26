# Wake · Lee Shore

The flag can change hands until the moment a ship reaches shore. Only the last claim pays.

**First phone playtest** · [Playable rules and complete piece list](RULES.md) · [Bot trials, failed changes and risks](LAB.md)

Choose a pair and start on Tactical. Play a match, review the final log and change one piece. Replay the same deal to see whether the change fixes the decision that hurt most. **Quick** evaluates the current position, **Tactical** looks for a reply and **Deep** also considers some follow-ups. All three give the rival a small personal preference. The bots and the player share the same legal actions.

Progress is stored locally. Starting a new game replaces the current match after confirmation. A finished game can export both hands, the seed, lists, moves and result as JSON. No analytics leave the device.

The [initial proposal](DESIGN.md) and [research plan](RESEARCH.md) are preserved for comparison. Use the playable rules for current costs and exceptions. The prototypes have no finished art. The next test needs people playing on phones.

## What carries forward

The [phone framework](src/frame/README.md) supports installation, safe areas, offline play and updates. The original scaffold comes from [`5a0b18f`](https://github.com/hamorjoshua/Wake/tree/5a0b18fc8ae5924c553bacf638880ec5bafc0be6). The [previous game at the branch point](https://github.com/hamorjoshua/Wake/tree/5a8f98d8a628ece4a8aaee323f9e92259b97abe6) keeps its own rules, artwork, cases, tests and progress format. This version stores its own data under `wake:table:1`. Previous saves stay separate.

Review against `restart/first-brief`. Only changing `main` publishes to the existing game URL.

## Running the prototype

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |
