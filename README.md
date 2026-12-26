# Wake

The Last Ferry

Evacuate six islands before the tide turns. Choose two parties at each dock to staff the refuge.

## Playing

### Fill the refuge

Bring at least the required number of medics, builders and pilots to safety by the sixth crossing. Count people, not parties. Extra workers cannot fill another role.

### Leave no party split

Take exactly two of the four parties at each dock. Each person needs one seat. Tap a pair to sail at once. The other two parties stay behind and the ferry never returns.

### Tow a skiff

Any number of pilots aboard adds one seat to the next crossing only. Base capacity depends on the tide. Open Tide log to read all six manifests before committing.

Start with **Guided game** for a complete worked example. **Practice endings** gives you two shorter positions with undo. **Choose a case** opens 36 challenges with separate saves. Challenge moves commit immediately and cannot be undone. Retrying keeps earlier wins.

The game records progress under `wake:edition-v` in the current browser. If storage is blocked, progress lasts for the open tab. **Playtest record** exports up to 100 ended or restarted attempts as Edition V JSON, including any optional ratings. Guided and practice games stay out of the export. Nothing is sent to a server.

## Crosscurrents

Check the next dock below the pairs. It lists the combinations a pilot would unlock by towing a skiff. The voyage journal also lists both parties left ashore at each stop.

The casebook recommends twelve introductory cases, then twelve new challenges numbered 25–36. **More cases** keeps the rest of the original puzzles. Existing challenge numbers, saved moves, ratings and wins carry forward.

[Balance trials and reproduction instructions](audit/README.md) include solutions. To share a first playtest, send only the game.

## Running it

Node 22.18 or newer.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs what the build needs |
| `npm run dev` | Serves the game while it is being worked on, without the offline parts |
| `npm test` | Runs the tests |
| `npm run build` | Checks the types and builds into `dist/` |
| `npm run preview` | Serves that build, offline parts included |

Anything merged into `main` is tested, built and published at <https://hamorjoshua.github.io/Wake/>.

## Checking a build

1. Serve the production build with `npm run preview` and open it on localhost. Service workers also work over HTTPS. Wait for the first installation.
2. Start the guide, reload partway through and complete it. Try undo in practice. A practice win should leave the challenge count unchanged.
