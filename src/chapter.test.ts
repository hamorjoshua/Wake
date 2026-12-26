import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { cases } from './content.ts'
import { initial, legal, apply, type State, type Scenario } from './rules.ts'

const chapter = cases.slice(24)

test('chapter and independent sample stay distinct and solvable', () => {
  const rows = (name: string) =>
    (
      JSON.parse(readFileSync(new URL('../audit/' + name + '.json', import.meta.url), 'utf8')) as {
        rows: { c: Scenario; path: number[] }[]
      }
    ).rows
  const shipped = rows('build')
  const audit = rows('blind')
  assert.deepEqual(
    shipped.map((x) => x.c),
    chapter,
  )
  assert.equal(audit.length, 24)
  const all = cases.concat(audit.map((x) => x.c))
  assert.equal(new Set(all.map((x) => JSON.stringify(x))).size, all.length)
  for (const { c, path } of audit) assert.equal(path.reduce(apply, initial(c)).status, 'won')
})

import { dock, weight } from './rules.ts'
test('both a pilot and a pilot-free opening work, and every win uses a tow', () => {
  for (const c of chapter) {
    const openings = new Set<number>()
    function check(s: State, first: number, used: boolean) {
      if (s.status === 'won') {
        assert.ok(used)
        openings.add(first)
        return
      }
      for (const a of legal(s)) {
        const u = apply(s, a)
        check(u, s.t === 1 ? u.tow : first, used || weight(s, a) > dock(s).capacity)
      }
    }
    check(initial(c), -1, false)
    assert.deepEqual(openings, new Set([0, 1]))
  }
})
