# Wake

The Last Ferry

The game has not been started. What is here is the app around it, the same as in the other games of the set. It installs to the home screen, plays offline and updates itself. Until there is a game, it opens on a page that reports whether each of those is working.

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

## Where things go

- `src/main.ts` is where the game starts, and `src/style.css` holds its styles.
- `src/frame/` is the shared app frame. [Its README](src/frame/README.md) covers what it provides and what it expects of a game. A test fails if it is changed here without being sealed.
- `public/` holds the icons and launch screens. The current ones are placeholders drawn from the mark in the specification.
