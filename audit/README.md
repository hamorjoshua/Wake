# Wake · Crosscurrents

**Spoilers.** This directory is for development. It is excluded from the browser build.

Both a pilot opening and a pilot-free opening must work. All solutions require a skiff seat and, within the first four crossings, a choice that brings fewer still-needed passengers than another legal pair. At most 18 complete plans succeed.

| Set | Cases | Immediate | Two moves | Tactical | First legal | Median handoff | Random finish |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Chapter II | 12 | 0 | 0 | 0 | 0 | 4.5 | 4.5% |
| Initial independent sample | 24 | 4 | 11 | 10 | 1 | 4 | 3.3% |
| Independent sample | 24 | 0 | 4 | 0 | 0 | 4 | 4.4% |

The four policy columns count complete wins. The immediate bot boards the largest legal headcount. The two-move bot adds the best next value, gives terminal outcomes priority and replans each turn. The tactical bot counts only people still needed, plus a small bonus for towing a skiff. The last policy always takes the first legal action. Unless stated otherwise ties follow menu order.

Handoff is the smallest number of optimal opening moves before the immediate bot can finish a win. Breadth-first search combines states with identical futures at each depth. A small cutoff can depend on an unusually good opening. Random finish is the win rate over 100 random legal continuations per case, starting three commands before the end of the saved solution. In variable-length games a continuation may last longer.

The chapter is curated against bots. The independent sample takes the first 24 qualifying, solvable scenarios without filtering on any bot score or cutoff. It took 2,007 draws. These are challenge-specific distributions. Results cannot estimate human completion rates or the difficulty of arbitrary random boards.

The initial sample used seed 4191557792. After studying those failures we required every winning route to sacrifice immediate staffing at least once during the first four crossings. The policies stayed fixed. A separate second seed was drawn after freezing the revision. The new sample excludes the original and revised chapters, both earlier samples of generated boards, the original game cases and training. The two rounds use different scenario distributions. Compare them as a design check, not a controlled estimate of player difficulty.

The earlier files in `first/` are an archival snapshot. To rerun that snapshot in a separate checkout, put its script at `audit/run.mjs`, use the original chapter scenarios in `first/build.json` as cases 25–36 and run with the initial seed.

## Reproduce

Use Node 24 from the repository root. The two commands regenerate their respective JSON files. The checksum file records the rules and generator before drawing the independent sample.

```sh
sha256sum --check audit/frozen.sha256
node audit/run.mjs 172902 build
node audit/run.mjs 1006271331 blind
npm test
```

`build.json` has the twelve in-game cases. `blind.json` has the independent ones. Each row contains a scenario, one winning path, a cutoff and the policy outcomes. The field `random` counts wins in 100 runs.
